import { chromium } from 'playwright';
const b = await chromium.launch();
for (const [w,h] of [[1366,768],[1440,900],[1536,864],[1920,1080]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(process.argv[2], { waitUntil: 'networkidle' });
  const r = await p.evaluate(() => { const i=document.querySelector('.hero-media img'); const b=i.getBoundingClientRect(); return {top:Math.round(b.top), bottom:Math.round(b.bottom), vh: innerHeight}; });
  console.log(w,h,JSON.stringify(r));
  await p.screenshot({ path: `/tmp/vp-${w}.png` });
}
await b.close();
