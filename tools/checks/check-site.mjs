// check: crawl the sitemap: every page loads, has a title, one h1, a sensible
// meta description, and every image has alt text and actually loads.
import { BASE, pagePaths, browser, fail, finish } from './lib.mjs';
import { SITE } from '../../data/site.js';

const paths = await pagePaths();
const b = await browser();
const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
page.setDefaultTimeout(90000);
for (const p of paths) {
  const res = await page.goto(BASE + p, { waitUntil: 'networkidle' });
  if (!res || res.status() !== 200) {
    fail(`${p}: status ${res?.status()}`);
    continue;
  }
  // Open folded sections (floor plans) so their images are checked too, then
  // scroll through so lazy-loaded photos load, and wait for every image.
  await page.evaluate(async () => {
    document.querySelectorAll('details').forEach((d) => (d.open = true));
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  const info = await page.evaluate(() => {
    const desc = document.querySelector('meta[name="description"]')?.content || '';
    const robots = document.querySelector('meta[name="robots"]')?.content || '';
    const imgs = [...document.images].map((i) => ({ src: i.currentSrc || i.src, alt: i.getAttribute('alt'), ok: i.complete && i.naturalWidth > 0 }));
    return { title: document.title, h1: document.querySelectorAll('h1').length, desc, robots, imgs };
  });
  if (!info.title) fail(`${p}: no <title>`);
  if (info.h1 !== 1) fail(`${p}: ${info.h1} h1 elements (want 1)`);
  if (info.desc.length < 70 || info.desc.length > 165) fail(`${p}: meta description ${info.desc.length} chars (want 70 to 165)`);
  if (!SITE.live && !/noindex/.test(info.robots)) fail(`${p}: not live yet but missing noindex`);
  for (const i of info.imgs) {
    if (i.alt === null) fail(`${p}: image without alt attribute ${i.src}`);
    if (!i.ok) fail(`${p}: image failed to load ${i.src}`);
  }
}
await b.close();
finish('check', `${paths.length} pages crawled from sitemap.xml`);
