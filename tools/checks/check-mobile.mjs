// check:mobile: no sideways scroll and nothing clipped off-screen at 390 and 360.
import { BASE, pagePaths, browser, fail, finish } from './lib.mjs';

const paths = await pagePaths();
const b = await browser();
for (const width of [390, 360]) {
  const page = await b.newPage({ viewport: { width, height: 800 }, isMobile: true, hasTouch: true });
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const over = [];
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'absolute' && el.closest('.visually-hidden')) continue;
        // Skip anything inside a container that deliberately clips (decorative rings).
        let a = el.parentElement, clipped = false;
        while (a && a !== document.body) { if (getComputedStyle(a).overflowX === 'hidden') { clipped = true; break; } a = a.parentElement; }
        if (clipped) continue;
        const box = el.getBoundingClientRect();
        if (box.width && (box.right > vw + 1 || box.left < -1)) over.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} (${Math.round(box.left)} to ${Math.round(box.right)})`);
      }
      return { scroll: document.documentElement.scrollWidth, vw, over: over.slice(0, 5) };
    });
    if (r.scroll > r.vw) fail(`${p} @${width}: page scrolls sideways (${r.scroll}px > ${r.vw}px)`);
    for (const o of r.over) fail(`${p} @${width}: off-screen ${o}`);
  }
  await page.close();
}
await b.close();
finish('check:mobile', `${paths.length} pages at 390 and 360`);
