// Builds a one-page A4 fact sheet PDF for each home into public/factsheets/,
// from the same data as the website (idea from Nusrat and Lyndsay's version,
// Dec 2026). Run after changing a home's data:  node tools/factsheets.mjs
// The PDFs are committed, so the deploy does not need to build them.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { HOMES } from '../data/homes.js';
import { CONTACT, SITE } from '../data/site.js';
import { PHOTO_PLAN, photoBy } from '../data/photo-plan.js';

const root = process.cwd();
const out = path.join(root, 'public', 'factsheets');
fs.mkdirSync(out, { recursive: true });
const font = fs.readFileSync(path.join(root, 'node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2')).toString('base64');
const logo = fs.readFileSync(path.join(root, 'public/brand/logo-white.svg')).toString('base64');
// Photos are shrunk to print size as JPEG first: Chrome stores WebP in a PDF
// uncompressed, which made each sheet 9 to 15 MB.
const img = async (src, w) => {
  const buf = await sharp(path.join(root, 'public', src)).resize({ width: w, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const ofstedLine = (h) => {
  const o = h.ofsted;
  if (!o) return '';
  return `${esc(o.grade)}${o.date ? ` · ${esc(o.date)}` : ''}${o.urn ? ` · URN ${esc(o.urn)}` : ''}`;
};

const page = async (h) => {
  // 16 Dec 2026 (Sam: Oak's sheet showed thin slices of the front): the main
  // photo plus the same two rooms as the home page's hero collage, as two
  // taller tiles.
  const plan = PHOTO_PLAN[h.slug] || {};
  const pics = (plan.side || []).map((r) => photoBy(h, r)).filter(Boolean).slice(0, 2);
  const heroImg = await img(h.hero.src, 1000);
  const picImgs = await Promise.all(pics.map((p) => img(p.src, 520)));
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><style>
@font-face{font-family:N;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 1000}
@page{size:A4;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:N,sans-serif;color:#2b2533;font-size:10pt;line-height:1.45}
.top{background:#5a4a79;color:#fff;padding:22px 30px 18px;border-bottom:5px solid #ecbe0e;display:flex;justify-content:space-between;align-items:center}
.top img{height:46px}
.top .k{font-size:8pt;font-weight:800;letter-spacing:.1em;text-transform:uppercase;opacity:.9;text-align:right}
.main{padding:20px 30px 0}
h1{margin:0;font-size:24pt;font-weight:800;color:#2e2440;line-height:1.1}
.chips{margin:8px 0 10px;display:flex;flex-wrap:wrap;gap:6px}
.chips span{background:#f2eff7;color:#2e2440;font-weight:800;font-size:8.5pt;border-radius:99px;padding:3px 10px}
.sum{margin:0 0 12px;font-size:10.5pt}
.hero{display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;margin-bottom:12px;height:196px}
.hero img{width:100%;height:196px;object-fit:cover;border-radius:10px;display:block}
.hero figure{margin:0;position:relative}
.hero figcaption{position:absolute;left:6px;bottom:6px;background:rgba(255,255,255,.92);color:#2e2440;font-size:7pt;font-weight:800;padding:2px 7px;border-radius:99px}
.glance{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:12px}
.glance div{background:#f2eff7;border-radius:8px;padding:7px 8px;border-top:3px solid #ecbe0e}
.glance b{display:block;font-size:11pt;color:#5a4a79;font-weight:800;line-height:1.15}
.glance span{font-size:7.5pt;color:#5b5466;line-height:1.25;display:block}
.cols{display:grid;grid-template-columns:1.2fr 1fr;gap:18px}
h2{font-size:10.5pt;font-weight:800;color:#5a4a79;margin:0 0 4px;text-transform:uppercase;letter-spacing:.04em}
ul{margin:0 0 10px;padding:0;list-style:none}
li{padding-left:14px;position:relative;margin-bottom:2px}
li:before{content:'';position:absolute;left:0;top:6px;width:7px;height:7px;border-radius:50%;background:#ecbe0e}
p{margin:0 0 8px}
.box{background:#fcf3cf;border-radius:8px;padding:8px 10px;margin-bottom:10px}
.foot{position:absolute;left:0;right:0;bottom:0;background:#2e2440;color:#fff;padding:12px 30px;display:flex;justify-content:space-between;align-items:center;font-size:9pt}
.foot b{font-size:12pt;color:#ecbe0e}
.legal{position:absolute;left:30px;right:30px;bottom:50px;font-size:7pt;color:#5b5466}
</style></head><body>
<div class="top"><img src="data:image/svg+xml;base64,${logo}" alt=""><div class="k">Fact sheet<br>${esc(h.serviceLabel)} · ${esc(h.town)}</div></div>
<div class="main">
<h1>${esc(h.name)}</h1>
<div class="chips"><span>Ages ${esc(h.ages)}</span><span>${esc(h.placesLabel)}</span>${h.opening ? `<span>${esc(h.openingNote || 'Opening soon')}</span>` : ''}</div>
<p class="sum">${esc(h.summary)}</p>
<div class="hero"><figure><img src="${heroImg}" alt=""></figure>${picImgs.map((d, i) => `<figure><img src="${d}" alt=""><figcaption>${esc(pics[i].cap.replace(/, shown furnished$/, ''))}</figcaption></figure>`).join('')}</div>
<div class="glance">${h.glance.slice(0, 6).map((g) => `<div><b>${esc(g.big)}</b><span>${esc(g.label)}</span></div>`).join('')}</div>
<div class="cols"><div>
<h2>${esc(h.aboutTitle)}</h2><p>${esc(h.about[0])}</p>
<h2>Key features</h2><ul>${h.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
</div><div>
<h2>Who it’s for</h2><ul>${h.whoFor.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<h2>Location</h2><ul>${h.area.points.slice(0, 3).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
<div class="box"><b>Ofsted:</b> ${ofstedLine(h)}</div>
<p style="font-size:8pt;color:#5b5466">We do not publish addresses. Placing authorities can ask us for full details.${h.photosNote ? ' Some rooms are shown furnished to illustrate.' : ''}</p>
</div></div></div>
<div class="legal">${esc(SITE.legalName)} · Company number ${esc(SITE.companyNumber)} · ${esc(SITE.registeredOffice)}</div>
<div class="foot"><div>Talk to our referrals team<br>about availability and matching</div><div style="text-align:right"><b>${esc(CONTACT.referrals.phone)}</b><br>${esc(CONTACT.referrals.email)}</div></div>
</body></html>`;
};

const browser = await chromium.launch();
const p = await browser.newPage();
for (const h of HOMES) {
  await p.setContent(await page(h), { waitUntil: 'load' });
  await p.pdf({ path: path.join(out, `${h.slug}.pdf`), format: 'A4', printBackground: true, pageRanges: '1' });
  console.log(`✓ ${h.slug}.pdf`);
}
await browser.close();
