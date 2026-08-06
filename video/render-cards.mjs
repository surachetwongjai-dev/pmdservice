// เรนเดอร์การ์ดข้อความเป็น PNG โปร่งใส 1080x1350 ด้วย Chromium + ฟอนต์ Kanit
// (ใช้ Chromium เพราะ ffmpeg drawtext จัดวางสระ/วรรณยุกต์ไทยไม่ถูก)
import { chromium } from 'playwright-core';
import { writeFileSync, mkdirSync } from 'node:fs';
import { CARDS, W, H } from './scenes.mjs';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
mkdirSync(new URL('./out/cards', import.meta.url), { recursive: true });

const F = './node_modules/@fontsource/kanit/files';
const face = (w) => `
@font-face{font-family:Kanit;font-weight:${w};font-style:normal;font-display:block;
  src:url('${F}/kanit-thai-${w}-normal.woff2') format('woff2');unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC;}
@font-face{font-family:Kanit;font-weight:${w};font-style:normal;font-display:block;
  src:url('${F}/kanit-latin-${w}-normal.woff2') format('woff2');}`;

const LOGO = `<svg viewBox="0 0 64 64" fill="none" width="46" height="46">
  <circle cx="32" cy="32" r="31" fill="#fff"/>
  <g fill="#6C5CC7">
    <path d="M37.2 25.4C37 27 36.4 27.9 35.4 28.8C34.2 30 33.6 31.8 33.3 33.8C32.9 36.2 32.7 37.6 32.4 39.2C31.2 46 28.6 55 26.5 62.5A31 31 0 0 0 51 56.5C49.4 49 47.2 43 46.2 39.2C45.8 37.4 45.5 35.6 45.1 33.8C44.7 31.6 43.9 29.8 42.7 28.8C41.7 28 41.1 27 40.9 25.4Z"/>
    <path d="M43.4 29.8c2.9 1.5 4.9 3.7 4.3 6.2-.5 2-1.9 3-3.1 3.2" stroke="#6C5CC7" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <path d="M33.4 21.4C33.4 18.6 34.5 16.6 36.2 15.6C35.8 14.9 35.9 13.9 36.5 13.3C37.3 12.5 38.6 12.6 39.2 13.5C39.7 14.2 39.6 15.1 39.1 15.7C41.7 16.4 43.4 18.5 43.6 21.3C43.65 21.9 44.05 22.1 44.45 22.5C44.85 22.9 44.45 23.4 43.85 23.6C43.35 23.75 43.25 24.2 43.25 24.8C43.25 26.3 41.75 27.5 39.55 27.5C35.95 27.5 33.4 25 33.4 21.4Z"/>
    <path d="M34.8 29.8C32.6 27.4 30 24.6 27.6 22.2" stroke="#6C5CC7" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <circle cx="26.9" cy="21.5" r="1.8"/>
    <path d="M28.8 23.6 20.4 16.4" stroke="#6C5CC7" stroke-width="1.5" stroke-linecap="round" fill="none"/>
    ${[0, 26, 51, 77, 103, 129, 154].map((a) => `<ellipse cx="18.8" cy="14.6" rx="2.4" ry="5" transform="rotate(${a} 18.8 14.6)"/>`).join('')}
  </g></svg>`;

const CSS = `
${[400, 500, 600, 700, 800].map(face).join('')}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:transparent}
body{font-family:Kanit,sans-serif;-webkit-font-smoothing:antialiased;position:relative;overflow:hidden}
.brand{position:absolute;top:52px;left:56px;display:flex;align-items:center;gap:13px;z-index:5}
.brand b{font-weight:800;font-size:26px;color:#fff;letter-spacing:.02em;
  text-shadow:0 2px 14px rgba(6,18,38,.75)}
.brand b i{font-style:normal;color:#9fd0ff}
.scrim{position:absolute;inset:0;background:linear-gradient(to bottom,
  rgba(8,20,42,.55) 0%, rgba(8,20,42,.12) 22%, rgba(8,20,42,0) 42%,
  rgba(8,20,42,.55) 66%, rgba(8,20,42,.93) 100%)}
.body{position:absolute;left:56px;right:56px;bottom:132px;z-index:4}
.eyebrow{display:inline-flex;align-items:center;gap:11px;background:#1e4fa3;color:#fff;
  font-weight:700;font-size:25px;padding:9px 22px;border-radius:999px;letter-spacing:.01em;
  box-shadow:0 8px 26px rgba(8,20,42,.45)}
.eyebrow .dot{width:9px;height:9px;border-radius:50%;background:#7ef0b6}
h1{color:#fff;font-weight:800;line-height:1.1;letter-spacing:-.015em;margin-top:22px;
  text-shadow:0 4px 30px rgba(6,18,38,.6)}
.hook h1{font-size:92px}
.service h1{font-size:80px}
.sub{color:rgba(255,255,255,.9);font-weight:400;font-size:33px;line-height:1.45;margin-top:16px;
  text-shadow:0 2px 16px rgba(6,18,38,.7)}
.price{display:flex;align-items:baseline;gap:14px;margin-top:20px}
.price .n{font-weight:800;font-size:104px;color:#fff;line-height:1;
  text-shadow:0 6px 30px rgba(6,18,38,.55)}
.price .u{font-weight:600;font-size:34px;color:#9fd0ff}
.rule{width:104px;height:7px;border-radius:99px;background:#7ef0b6;margin-top:26px}
/* CTA */
.ctaWrap{position:absolute;inset:0;background:linear-gradient(160deg,rgba(9,24,50,.93),rgba(16,44,92,.95));
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;text-align:center;padding:0 70px}
.ctaWrap h1{font-size:86px;margin:0}
.badges{display:flex;flex-direction:column;gap:14px;margin-top:38px}
.badge{display:flex;align-items:center;gap:14px;color:#eaf3ff;font-size:31px;font-weight:500}
.badge svg{flex:none}
.contact{margin-top:46px;display:flex;flex-direction:column;gap:16px;width:100%;max-width:700px}
.pill{display:flex;align-items:center;justify-content:center;gap:16px;border-radius:20px;
  padding:22px 28px;font-weight:700;font-size:40px}
.pill.tel{background:#1e4fa3;color:#fff}
.pill.line{background:#06C755;color:#fff}
.web{margin-top:34px;color:#9fd0ff;font-size:31px;font-weight:600;letter-spacing:.02em}
`;

const check = `<svg width="30" height="30" viewBox="0 0 24 24" fill="#7ef0b6"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 14.4-3.8-3.8 1.4-1.4 2.4 2.4 5.2-5.2 1.4 1.4-6.6 6.6Z"/></svg>`;
const tel = `<svg width="40" height="40" viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>`;
const lineIcon = `<svg width="40" height="40" viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.6 2 11.1c0 4 3.6 7.4 8.4 8 .3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6s6-3.5 8.2-6C21.7 14.4 22 12.8 22 11c0-4.4-4.5-8-10-8Z"/></svg>`;

function html(c) {
  const brand = `<div class="brand">${LOGO}<b>PHUKET <i>MAID SERVICE</i></b></div>`;
  if (c.layout === 'cta') {
    return `<div class="ctaWrap">
      ${LOGO.replace('width="46" height="46"', 'width="104" height="104"')}
      <h1 style="margin-top:26px">${c.title}</h1>
      <div class="badges">${c.badges.map((b) => `<div class="badge">${check}<span>${b}</span></div>`).join('')}</div>
      <div class="contact">
        <div class="pill tel">${tel}<span>โทร ${c.phone}</span></div>
        <div class="pill line">${lineIcon}<span>LINE: ${c.line}</span></div>
      </div>
      <div class="web">${c.web}</div>
    </div>`;
  }
  const isHook = c.layout === 'hook';
  return `<div class="scrim"></div>${brand}
    <div class="body ${isHook ? 'hook' : 'service'}">
      ${c.eyebrow ? `<div class="eyebrow"><span class="dot"></span>${c.eyebrow}</div>` : ''}
      <h1>${c.title.replace(/\n/g, '<br>')}</h1>
      ${c.price ? `<div class="price"><span class="n">${c.price}</span><span class="u">${c.unit}</span></div>` : ''}
      ${c.sub ? `<div class="sub">${c.sub}</div>` : ''}
      ${isHook ? '<div class="rule"></div>' : ''}
    </div>`;
}

const b = await chromium.launch({ executablePath: EDGE });
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const pg = await ctx.newPage();

for (const c of CARDS) {
  const file = new URL(`./out/_card-${c.id}.html`, import.meta.url);
  writeFileSync(file, `<!doctype html><meta charset="utf-8"><style>${CSS}</style>${html(c)}`);
  await pg.goto(file.href);
  await pg.evaluate(() => document.fonts.ready);
  await pg.waitForTimeout(120);
  await pg.screenshot({
    path: new URL(`./out/cards/${c.id}.png`, import.meta.url).pathname.replace(/^\//, ''),
    omitBackground: true,
  });
  console.log('card', c.id);
}
await b.close();
