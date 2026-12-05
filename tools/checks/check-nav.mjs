// check:nav: every header and footer link resolves, and the phone menu opens,
// reports aria-expanded correctly, shows every link and navigates.
import { BASE, browser, fail, finish } from './lib.mjs';
import { NAV } from '../../data/site.js';

const b = await browser();
const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
page.setDefaultTimeout(90000);
await page.goto(BASE + '/', { waitUntil: 'networkidle' });
const hrefs = await page.$$eval('header a[href], footer a[href]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
let checked = 0;
for (const h of hrefs) {
  if (/^(tel:|mailto:|https?:)/.test(h)) continue;
  const res = await fetch(BASE + h.split('#')[0]);
  checked++;
  if (res.status !== 200) fail(`link ${h}: status ${res.status}`);
}

// Phone menu
const m = await b.newPage({ viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true });
await m.goto(BASE + '/', { waitUntil: 'networkidle' });
const btn = m.locator('button.menu-toggle');
if (!(await btn.isVisible())) fail('phone: menu button not visible at 390');
if ((await btn.getAttribute('aria-expanded')) !== 'false') fail('phone: aria-expanded should start "false"');
const box = await btn.boundingBox();
if (box && box.height < 44) fail(`phone: menu button ${Math.round(box.height)}px tall (min 44)`);
await btn.click();
if ((await btn.getAttribute('aria-expanded')) !== 'true') fail('phone: aria-expanded not "true" after opening');
for (const item of NAV) {
  const link = m.locator('#site-nav a', { hasText: item.label }).first();
  if (!(await link.isVisible())) fail(`phone: "${item.label}" not visible in open menu`);
}
await m.keyboard.press('Escape');
if ((await btn.getAttribute('aria-expanded')) !== 'false') fail('phone: Escape does not close the menu');
await btn.click();
await m.locator('#site-nav a', { hasText: NAV[1].label }).first().click();
await m.waitForURL('**' + NAV[1].href);
await m.waitForTimeout(300);
if ((await btn.getAttribute('aria-expanded')) !== 'false') fail('phone: menu stays open after navigating');
if (await m.locator('#site-nav').isVisible()) fail('phone: menu still visible after navigating');
await b.close();
finish('check:nav', `${checked} header/footer links resolve; phone menu opens, closes and navigates`);
