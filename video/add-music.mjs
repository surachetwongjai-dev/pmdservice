// ต่อเพลงประกอบเข้าวิดีโอ:  node add-music.mjs <ไฟล์เพลง>
// ตัดให้พอดีความยาววิดีโอ + เฟดเข้า/ออก + ลดเสียงกันแสบหู (ไม่เข้ารหัสวิดีโอใหม่)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOTAL } from './scenes.mjs';

const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const music = process.argv[2];

if (!music) {
  console.error('ใช้:  node add-music.mjs <ไฟล์เพลง>\nเช่น  node add-music.mjs music-a.mp3');
  process.exit(1);
}
const musicPath = p(`./${music}`);
if (!existsSync(musicPath)) {
  console.error(`ไม่พบไฟล์เพลง: ${musicPath}`);
  process.exit(1);
}

const video = p('./out/phuket-maid-service-fb-ad.mp4');
if (!existsSync(video)) {
  console.error('ยังไม่มีวิดีโอ — รัน `node build.mjs` ก่อน');
  process.exit(1);
}

const tag = basename(music, extname(music));
const out = p(`./out/phuket-maid-service-fb-ad-${tag}.mp4`);

const FADE_IN = 1.0;
const FADE_OUT = 2.0;
const VOL = 0.85;
const fadeOutAt = (TOTAL - FADE_OUT).toFixed(2);

console.log(`ต่อเพลง "${music}" เข้าวิดีโอ (${TOTAL}s) ...`);
execFileSync('ffmpeg', [
  '-y', '-loglevel', 'error',
  '-i', video,
  '-i', musicPath,
  '-filter_complex',
  `[1:a]atrim=0:${TOTAL},asetpts=PTS-STARTPTS,` +
  `afade=t=in:st=0:d=${FADE_IN},afade=t=out:st=${fadeOutAt}:d=${FADE_OUT},` +
  `volume=${VOL},aformat=sample_rates=48000:channel_layouts=stereo[a]`,
  '-map', '0:v', '-map', '[a]',
  '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
  '-shortest', '-movflags', '+faststart',
  out,
], { stdio: ['ignore', 'inherit', 'inherit'] });

console.log(`เสร็จ: video/out/${basename(out)}`);
