// check:fit: no horizontal overflow at 15 widths from 360 to 1920.
import { BASE, pagePaths, browser, fail, finish } from './lib.mjs';

const WIDTHS = [360, 375, 390, 414, 480, 600, 768, 820, 900, 1024, 1080, 1180, 1280, 1440, 1920];
const paths = await pagePaths();
const b = await browser();
const page = await b.newPage();
// Layout only: image dimensions are in the HTML, so the page shape is final at DOM load.
page.setDefaultTimeout(90000);
for (const w of WIDTHS) {
  await page.setViewportSize({ width: w, height: 900 });
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'domcontentloaded' });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (sw > 0) fail(`${p} @${w}: ${sw}px horizontal overflow`);
  }
}
await b.close();
finish('check:fit', `${paths.length} pages x ${WIDTHS.length} widths`);
