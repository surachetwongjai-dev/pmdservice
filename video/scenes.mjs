// Storyboard โฆษณา Facebook — 1080x1350 (4:5) 30fps
// รอบ 2: ไม่ใช้ main.mp4 (ภาพไม่ชัด) · ไม่ใส่ราคา · เน้นบอกว่าทำอะไรบ้าง · ใช้ asset ให้มากขึ้น
export const W = 1080;
export const H = 1350;
export const FPS = 30;
export const XFADE = 0.45;

const IMG = '../site/public/images';
const VID = '../site/public/videos';
const RAW = '../asset';

// ฟุตเทจดิบที่คัดแล้วว่าภาพชัด
const CLIP_MOP  = `${RAW}/AQN_J1JUZwAppR0frDq_C_dVzxqpIq2BudaAqki2PO9yorDAw557tF48NJcE8hSf-V256rayuhu9r4VXzO9xRjW1U09V_rZUsoSdo9wFhw.mp4`;
const CLIP_SOFA = `${RAW}/AQOJtBjPcm7R3gyRFIVjcbhvZ98TTgBJ4Usw1zetL3GOJrkqXfYAk4G1YFtP5gvl9fQoDwMN_MinkIaD1fYPv3GTgHuOCv6Ofqp0ySOL4w.mp4`;

// 12 segment / 12 asset ไม่ซ้ำกันเลย (รูป 7 + วิดีโอ 5) สลับภาพนิ่ง-วิดีโอตลอดเรื่อง
export const SEGMENTS = [
  { id: 'h1',  kind: 'video', src: `${VID}/window-glass-washing-phuket.mp4`, ss: 1.0, dur: 2.4 },
  { id: 'h2',  kind: 'still', src: `${IMG}/living-room-deep-cleaning-phuket.webp`,  dur: 1.9, zoom: 'in' },

  { id: 's1a', kind: 'still', src: `${IMG}/hourly-maid-cleaning-living-room-phuket.webp`, dur: 2.3, zoom: 'out' },
  { id: 's1b', kind: 'video', src: CLIP_MOP, ss: 1.5, dur: 3.2 },

  { id: 's2a', kind: 'still', src: `${IMG}/sofa-steam-cleaning-phuket.webp`, dur: 2.3, zoom: 'in' },
  { id: 's2b', kind: 'video', src: CLIP_SOFA, ss: 3.0, dur: 3.2 },

  { id: 's3a', kind: 'still', src: `${IMG}/marble-floor-polishing-phuket.webp`, dur: 2.3, zoom: 'out' },
  { id: 's3b', kind: 'video', src: `${VID}/floor-scrubbing-machine-phuket.mp4`, ss: 1.5, dur: 3.2 },

  { id: 's4a', kind: 'still', src: `${IMG}/bathroom-deep-cleaning-phuket.webp`, dur: 2.3, zoom: 'in' },
  { id: 's4b', kind: 'video', src: `${VID}/pool-villa-cleaning-phuket.mp4`, ss: 4.0, dur: 3.2 },

  { id: 'area', kind: 'still', src: `${IMG}/condo-deep-cleaning-phuket.webp`, dur: 2.6, zoom: 'out' },
  { id: 'cta',  kind: 'still', src: `${IMG}/kitchen-cleaning-maid-phuket.webp`, dur: 4.1, zoom: 'in' },
];

export function timeline() {
  let acc = 0;
  return SEGMENTS.map((s, i) => {
    const start = acc - XFADE * i;
    acc += s.dur;
    return { ...s, start: +start.toFixed(3), end: +(start + s.dur).toFixed(3) };
  });
}
export const TOTAL = +(SEGMENTS.reduce((a, s) => a + s.dur, 0) - XFADE * (SEGMENTS.length - 1)).toFixed(3);

// การ์ดข้อความ — แต่ละบรรทัดเลื่อนเข้ามาไล่กัน (stagger) ตาม delay
// เวลา in/out คำนวณจาก segment ที่ระบุใน `over` อัตโนมัติ (กันคำนวณมือแล้วพลาด)
const LEAD = 0.25;  // เข้าหลัง segment เริ่มเล็กน้อย
const TAIL = 0.30;  // ออกก่อน segment จบเล็กน้อย

const CARD_DEFS = [
  {
    id: 'hook', over: ['h1', 'h2'], layout: 'hook',
    eyebrow: 'ภูเก็ต · พังงา · กระบี่',
    title: 'บริการทำความสะอาด\nครบวงจร',
    sub: 'ทีมงานมืออาชีพ พร้อมอุปกรณ์และน้ำยาครบชุด',
  },
  {
    id: 's1', over: ['s1a', 's1b'], layout: 'service',
    eyebrow: 'แม่บ้านทำความสะอาด',
    title: 'บ้าน คอนโด วิลล่า\nสำนักงาน',
    sub: 'รายชั่วโมง · รายวัน · รายสัปดาห์ · รายเดือน',
  },
  {
    id: 's2', over: ['s2a', 's2b'], layout: 'service',
    eyebrow: 'ซักด้วยระบบไอน้ำ',
    title: 'ซักโซฟา ที่นอน\nผ้าม่าน พรม',
    sub: 'ไอน้ำฆ่าเชื้อ กำจัดไรฝุ่นต้นเหตุภูมิแพ้',
  },
  {
    id: 's3', over: ['s3a', 's3b'], layout: 'service',
    eyebrow: 'งานพื้นโดยเฉพาะ',
    title: 'ขัดพื้นหินอ่อน\nเคลือบเงา',
    sub: 'ขัดเงาเหมือนใหม่ · ทรายล้าง · ลงแว็กซ์',
  },
  {
    id: 's4', over: ['s4a', 's4b'], layout: 'service',
    eyebrow: 'ล้างใหญ่ทั้งหลัง',
    title: 'Deep Cleaning',
    sub: 'ก่อนเข้าอยู่ · หลังรีโนเวท · หลังก่อสร้าง',
  },
  {
    id: 'area', over: ['area'], layout: 'service',
    eyebrow: 'พื้นที่ให้บริการ',
    title: 'ทั่วภูเก็ต\nและจังหวัดใกล้เคียง',
    sub: 'ป่าตอง · กะตะ · ราไวย์ · เชิงทะเล · บางเทา · กมลา · ในยาง',
  },
  {
    id: 'cta', over: ['cta'], layout: 'cta',
    title: 'ทักมาสอบถามได้เลย',
    phone: '061-965-6292',
    line: 'phu-andatravel',
    web: 'phuketmaidservice.com',
    badges: ['ประกันความเสียหาย 100,000 บาท', 'ตรวจประวัติอาชญากรรมทุกคน', 'แจ้งราคาชัดเจนก่อนเริ่มงาน'],
  },
];

// แปลง over:[segment ids] -> in/out จริงบน timeline
export const CARDS = CARD_DEFS.map((c) => {
  const tl = timeline();
  const segs = c.over.map((id) => {
    const s = tl.find((t) => t.id === id);
    if (!s) throw new Error(`การ์ด "${c.id}" อ้างถึง segment "${id}" ที่ไม่มีอยู่`);
    return s;
  });
  const start = +(Math.min(...segs.map((s) => s.start)) + LEAD).toFixed(3);
  const end = +(Math.max(...segs.map((s) => s.end)) - TAIL).toFixed(3);
  if (end - start < 1.0) {
    throw new Error(`การ์ด "${c.id}" ได้เวลาแสดงแค่ ${(end - start).toFixed(2)} วิ — สั้นเกินไป ตรวจ dur ของ segment`);
  }
  const { over, ...rest } = c;
  return { ...rest, in: start, out: end };
});
