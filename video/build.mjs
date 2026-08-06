// ประกอบวิดีโอ: normalize segment -> xfade -> ซ้อนเลเยอร์ข้อความแบบเลื่อนเข้า (ease-out cubic)
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SEGMENTS, W, H, FPS, XFADE, TOTAL, timeline } from './scenes.mjs';

const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
mkdirSync(p('./out/seg'), { recursive: true });
const cards = JSON.parse(readFileSync(p('./out/cards/manifest.json'), 'utf8'));

const ff = (args, label) => {
  process.stdout.write(`  ${label} ... `);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
  console.log('ok');
};

// ---------- 1) segment ----------
const GRADE = 'eq=contrast=1.06:saturation=1.10:brightness=0.01';
console.log('[1/3] เตรียม segment');
for (const s of SEGMENTS) {
  const out = p(`./out/seg/${s.id}.mp4`);
  const frames = Math.round(s.dur * FPS);
  if (s.kind === 'still') {
    const z = s.zoom === 'out'
      ? `'if(lte(on,1),1.10,max(zoom-${(0.10 / frames).toFixed(6)},1.0))'`
      : `'min(zoom+${(0.10 / frames).toFixed(6)},1.10)'`;
    const SS = 1.4;
    ff(['-loop', '1', '-t', String(s.dur), '-i', p(s.src),
      '-vf', `scale=${Math.round(W * SS)}:${Math.round(H * SS)}:force_original_aspect_ratio=increase:flags=lanczos,` +
             `crop=${Math.round(W * SS)}:${Math.round(H * SS)},` +
             `zoompan=z=${z}:d=${frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=${FPS},${GRADE},format=yuv420p`,
      '-r', String(FPS), '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-an', out], s.id);
  } else {
    ff(['-ss', String(s.ss ?? 0), '-t', String(s.dur), '-i', p(s.src),
      '-vf', `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},${GRADE},fps=${FPS},format=yuv420p`,
      '-r', String(FPS), '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-an', out], s.id);
  }
}

// ---------- 2) xfade ----------
console.log('[2/3] ต่อ segment ด้วย crossfade');
const inputs = SEGMENTS.flatMap((s) => ['-i', p(`./out/seg/${s.id}.mp4`)]);
let fc = '', prev = '0:v', acc = 0;
SEGMENTS.forEach((s, i) => {
  if (i === 0) { acc = s.dur; return; }
  const off = (acc - XFADE).toFixed(3);
  const lbl = i === SEGMENTS.length - 1 ? 'base' : `x${i}`;
  fc += `[${prev}][${i}:v]xfade=transition=fade:duration=${XFADE}:offset=${off}[${lbl}];`;
  prev = lbl; acc = Number(off) + s.dur;
});
ff([...inputs, '-filter_complex', fc.replace(/;$/, ''), '-map', '[base]',
  '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-an', p('./out/base.mp4')], 'xfade');

// ---------- 3) ซ้อนข้อความ (เลื่อนเข้า + จาง) ----------
console.log('[3/3] ซ้อนข้อความแบบเลื่อนเข้า');
const SLIDE = 0.55;   // ระยะเวลาเลื่อน
const DX = 90;        // ระยะที่เลื่อนมาจากซ้าย (px)
const FADE = 0.30;

const ins = [];
const parts = [];
let cur = '0:v';
let n = 0;

for (const c of cards) {
  const dur = +(c.out - c.in).toFixed(3);
  // พื้น: อยู่นิ่ง แค่ fade เข้า-ออก
  ins.push('-loop', '1', '-t', String(dur), '-i', p(`./out/cards/${c.bg}`));
  n++;
  parts.push(
    `[${n}:v]format=rgba,fps=${FPS},fade=t=in:st=0:d=${FADE}:alpha=1,` +
    `fade=t=out:st=${(dur - FADE).toFixed(3)}:d=${FADE}:alpha=1,setpts=PTS-STARTPTS+${c.in}/TB[b${n}];`,
    `[${cur}][b${n}]overlay=0:0:enable='between(t,${c.in},${c.out})'[o${n}];`,
  );
  cur = `o${n}`;

  // ข้อความ: เลื่อนจากซ้ายเข้ามาแบบ ease-out cubic + จางเข้า ไล่ทีละบรรทัด
  for (const e of c.elems) {
    ins.push('-loop', '1', '-t', String(dur), '-i', p(`./out/cards/${e.file}`));
    n++;
    const t0 = +(c.in + e.delay).toFixed(3);
    const xExpr = `${e.x}-${DX}*pow(1-min(1\\,max(0\\,(t-${t0}))/${SLIDE})\\,3)`;
    parts.push(
      `[${n}:v]format=rgba,fps=${FPS},fade=t=in:st=${e.delay.toFixed(2)}:d=${FADE}:alpha=1,` +
      `fade=t=out:st=${(dur - FADE).toFixed(3)}:d=${FADE}:alpha=1,setpts=PTS-STARTPTS+${c.in}/TB[b${n}];`,
      `[${cur}][b${n}]overlay=x='${xExpr}':y=${e.y}:enable='between(t,${t0},${c.out})'[o${n}];`,
    );
    cur = `o${n}`;
  }
}

const graph = parts.join('').replace(new RegExp(`\\[${cur}\\];?$`), '[vout];');
ff(['-i', p('./out/base.mp4'), ...ins,
  '-filter_complex', graph, '-map', '[vout]', '-t', String(TOTAL),
  '-c:v', 'libx264', '-profile:v', 'high', '-crf', '20', '-preset', 'medium',
  '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-r', String(FPS), '-an',
  p('./out/phuket-maid-service-fb-ad.mp4')], `overlay ${n} เลเยอร์`);

console.log(`\nเสร็จ: video/out/phuket-maid-service-fb-ad.mp4  (${TOTAL}s @ ${W}x${H})`);
console.table(timeline().map((t) => ({ segment: t.id, kind: t.kind, start: t.start, end: t.end })));
