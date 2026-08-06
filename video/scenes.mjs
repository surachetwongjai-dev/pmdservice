// Storyboard โฆษณา Facebook — 1080x1350 (4:5) 30fps ~29.5 วินาที
// แต่ละ service = ภาพนิ่ง (slow zoom) สลับกับวิดีโอ ตามที่ลูกค้าขอ
export const W = 1080;
export const H = 1350;
export const FPS = 30;
export const XFADE = 0.5; // วินาที

const IMG = '../site/public/images';
const VID = '../site/public/videos';
const RAW = '../asset';

// segments: เรียงตามเวลา — kind: 'still' ใช้ zoompan, 'video' ตัดช่วงจากคลิป
export const SEGMENTS = [
  { id: 'hook',     kind: 'video', src: `${VID}/maid-service-overview-phuket.mp4`, ss: 0.6,  dur: 3.8 },

  { id: 's1a',      kind: 'still', src: `${IMG}/hourly-maid-cleaning-living-room-phuket.webp`, dur: 2.6, zoom: 'in' },
  { id: 's1b',      kind: 'video', src: `${VID}/maid-service-overview-phuket.mp4`, ss: 6.4,  dur: 3.9 },

  { id: 's2a',      kind: 'still', src: `${IMG}/sofa-steam-cleaning-phuket.webp`, dur: 2.6, zoom: 'out' },
  { id: 's2b',      kind: 'video', src: `${RAW}/AQOJtBjPcm7R3gyRFIVjcbhvZ98TTgBJ4Usw1zetL3GOJrkqXfYAk4G1YFtP5gvl9fQoDwMN_MinkIaD1fYPv3GTgHuOCv6Ofqp0ySOL4w.mp4`, ss: 3.0, dur: 3.9 },

  { id: 's3a',      kind: 'still', src: `${IMG}/marble-floor-polishing-phuket.webp`, dur: 2.6, zoom: 'in' },
  { id: 's3b',      kind: 'video', src: `${VID}/floor-scrubbing-machine-phuket.mp4`, ss: 1.5, dur: 3.9 },

  { id: 's4a',      kind: 'still', src: `${IMG}/bathroom-deep-cleaning-phuket.webp`, dur: 2.6, zoom: 'out' },
  { id: 's4b',      kind: 'video', src: `${VID}/pool-villa-cleaning-phuket.mp4`, ss: 4.0, dur: 3.9 },

  { id: 'cta',      kind: 'still', src: `${IMG}/living-room-deep-cleaning-phuket.webp`, dur: 4.2, zoom: 'in' },
];

// คำนวณเวลาเริ่มของแต่ละ segment หลังต่อด้วย xfade
export function timeline() {
  let acc = 0;
  return SEGMENTS.map((s, i) => {
    const start = acc - XFADE * i;
    acc += s.dur;
    return { ...s, start: +start.toFixed(3), end: +(start + s.dur).toFixed(3) };
  });
}
export const TOTAL = +(SEGMENTS.reduce((a, s) => a + s.dur, 0) - XFADE * (SEGMENTS.length - 1)).toFixed(3);

// การ์ดข้อความ — in/out คือเวลาบน timeline สุดท้าย
export const CARDS = [
  {
    id: 'hook', in: 0.25, out: 3.35, layout: 'hook',
    eyebrow: 'ภูเก็ต · ให้บริการทั่วเกาะ',
    title: 'แม่บ้านมืออาชีพ\nจองออนไลน์ได้',
    sub: 'เจ้าแรกในภูเก็ตที่ให้จองแม่บ้านออนไลน์',
  },
  {
    id: 's1', in: 3.70, out: 8.90, layout: 'service', n: 1,
    eyebrow: 'บริการที่ 1',
    title: 'แม่บ้านรายชั่วโมง',
    price: '400', unit: 'บาท / ชั่วโมง',
    sub: 'ขั้นต่ำ 2 ชม. · พร้อมอุปกรณ์และน้ำยาครบชุด',
  },
  {
    id: 's2', in: 9.20, out: 14.40, layout: 'service', n: 2,
    eyebrow: 'บริการที่ 2',
    title: 'ซักโซฟา ที่นอน ผ้าม่าน',
    price: '1,000', unit: 'บาท (เริ่มต้น)',
    sub: 'ระบบไอน้ำฆ่าเชื้อ กำจัดไรฝุ่นต้นเหตุภูมิแพ้',
  },
  {
    id: 's3', in: 14.70, out: 19.90, layout: 'service', n: 3,
    eyebrow: 'บริการที่ 3',
    title: 'ขัดพื้นหินอ่อน',
    price: '250', unit: 'บาท / ตร.ม.',
    sub: 'ขัดเงาเหมือนใหม่ · ทดลองขัดก่อนตัดสินใจได้',
  },
  {
    id: 's4', in: 20.20, out: 25.40, layout: 'service', n: 4,
    eyebrow: 'บริการที่ 4',
    title: 'Deep Cleaning',
    price: '4,000', unit: 'บาท (เริ่มต้น)',
    sub: 'ล้างใหญ่ทุกซอกมุม ก่อนเข้าอยู่ · หลังรีโนเวท',
  },
  {
    id: 'cta', in: 25.60, out: TOTAL, layout: 'cta',
    title: 'จองเลยวันนี้',
    phone: '061-965-6292',
    line: 'phu-andatravel',
    web: 'phuketmaidservice.com',
    badges: ['ประกันความเสียหาย 100,000 บาท', 'ตรวจประวัติอาชญากรรมทุกคน', 'ทีมงานผ่านการอบรม'],
  },
];
