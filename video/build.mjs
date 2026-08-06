// ประกอบวิดีโอ: normalize แต่ละ segment -> ต่อด้วย xfade -> ซ้อนการ์ดข้อความ
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { SEGMENTS, CARDS, W, H, FPS, XFADE, TOTAL, timeline } from './scenes.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
mkdirSync(p('./out/seg'), { recursive: true });

const ff = (args, label) => {
  process.stdout.write(`  ${label} ... `);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { stdio: ['ignore', 'inherit', 'inherit'] });
  console.log('ok');
};

// ---------- 1) normalize ทุก segment ให้เป็น 1080x1350 / 30fps / ยาวเป๊ะ ----------
const GRADE = 'eq=contrast=1.06:saturation=1.10:brightness=0.01';
console.log('[1/3] เตรียม segment');

for (const s of SEGMENTS) {
  const out = p(`./out/seg/${s.id}.mp4`);
  const frames = Math.round(s.dur * FPS);
  if (s.kind === 'still') {
    // Ken Burns: ขยายภาพก่อนแล้วค่อย zoom เพื่อไม่ให้ภาพสั่น
    const z = s.zoom === 'out'
      ? `'if(lte(on,1),1.10,max(zoom-${(0.10 / frames).toFixed(6)},1.0))'`
      : `'min(zoom+${(0.10 / frames).toFixed(6)},1.10)'`;
    // prescale แค่ ~1.4 เท่าของเฟรมพอ — ต้นฉบับ 1200x1600 อยู่แล้ว ขยายเกินนี้ไม่ได้รายละเอียดเพิ่ม
    // แต่ช่วยให้ zoom ไม่เห็นขอบพิกเซล (เร็วกว่าเดิม ~5 เท่า)
    const SS = 1.4;
    ff([
      '-loop', '1', '-t', String(s.dur), '-i', p(s.src),
      '-vf', `scale=${Math.round(W * SS)}:${Math.round(H * SS)}:force_original_aspect_ratio=increase:flags=lanczos,` +
             `crop=${Math.round(W * SS)}:${Math.round(H * SS)},` +
             `zoompan=z=${z}:d=${frames}:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=${FPS},` +
             `${GRADE},format=yuv420p`,
      '-r', String(FPS), '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-an', out,
    ], s.id);
  } else {
    ff([
      '-ss', String(s.ss ?? 0), '-t', String(s.dur), '-i', p(s.src),
      '-vf', `scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},${GRADE},fps=${FPS},format=yuv420p`,
      '-r', String(FPS), '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-an', out,
    ], s.id);
  }
}

// ---------- 2) ต่อ segment ด้วย xfade ----------
console.log('[2/3] ต่อ segment ด้วย crossfade');
const inputs = SEGMENTS.flatMap((s) => ['-i', p(`./out/seg/${s.id}.mp4`)]);
let fc = '', prev = '0:v', acc = 0;
SEGMENTS.forEach((s, i) => {
  if (i === 0) { acc = s.dur; return; }
  const off = (acc - XFADE).toFixed(3);
  const lbl = i === SEGMENTS.length - 1 ? 'base' : `x${i}`;
  fc += `[${prev}][${i}:v]xfade=transition=fade:duration=${XFADE}:offset=${off}[${lbl}];`;
  prev = lbl;
  acc = Number(off) + s.dur;
});
ff([...inputs, '-filter_complex', fc.replace(/;$/, ''), '-map', '[base]',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-an', p('./out/base.mp4')], 'xfade');

// ---------- 3) ซ้อนการ์ดข้อความ ----------
console.log('[3/3] ซ้อนข้อความ');
const FADE = 0.35;
const cardIn = CARDS.flatMap((c) => ['-loop', '1', '-t', String(+(c.out - c.in).toFixed(3)), '-i', p(`./out/cards/${c.id}.png`)]);
let fc2 = '', cur = '0:v';
CARDS.forEach((c, i) => {
  const d = +(c.out - c.in).toFixed(3);
  const idx = i + 1;
  fc2 += `[${idx}:v]format=rgba,fps=${FPS},` +
         `fade=t=in:st=0:d=${FADE}:alpha=1,fade=t=out:st=${(d - FADE).toFixed(3)}:d=${FADE}:alpha=1,` +
         `setpts=PTS-STARTPTS+${c.in}/TB[c${idx}];`;
  const out = i === CARDS.length - 1 ? 'vout' : `o${idx}`;
  fc2 += `[${cur}][c${idx}]overlay=0:0:enable='between(t,${c.in},${c.out})'[${out}];`;
  cur = out;
});
ff(['-i', p('./out/base.mp4'), ...cardIn,
    '-filter_complex', fc2.replace(/;$/, ''), '-map', '[vout]',
    '-t', String(TOTAL),
    '-c:v', 'libx264', '-profile:v', 'high', '-crf', '20', '-preset', 'slow',
    '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-r', String(FPS), '-an',
    p('./out/phuket-maid-service-fb-ad.mp4')], 'overlay');

console.log(`\nเสร็จ: video/out/phuket-maid-service-fb-ad.mp4  (${TOTAL}s @ ${W}x${H})`);
console.table(timeline().map((t) => ({ segment: t.id, start: t.start, end: t.end })));
