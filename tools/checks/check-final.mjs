// check:final: accessibility (axe-core: contrast, alt text, heading order,
// ARIA, target size), dead internal links, 44px tap targets on standalone
// controls, banned marketing phrases, and long dashes (Sam's house style).
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { BASE, pagePaths, browser, fail, finish } from './lib.mjs';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

// Over-promising or unevidenced claims. Sam (5 Nov 2026): don't over-promise;
// no "no agency staff" claim. Add to this list, never remove without a reason.
const BANNED = [
  /\bexceptional\b/i, /\bworld[- ]class\b/i, /\bbest[- ]in[- ]class\b/i, /\bleading provider\b/i, /\bunrivalled\b/i,
  /\bguarantee[ds]?\b/i, /\boutstanding care\b/i, /\bno agency\b/i, /\bagency staff\b/i, /\b100%\b/, /\bstate[- ]of[- ]the[- ]art\b/i,
  /\bTBC\b/, /\blorem\b/i, /\bInsynch\b/i, /\bAbacus\b/i, /\bStorm\b/, /\bAHSP\b/,
];

const paths = await pagePaths();
const known = new Set(paths);
const b = await browser();
let axeRuns = 0;
for (const [width, mobile] of [[1280, false], [390, true]]) {
  const page = await b.newPage({ viewport: { width, height: 900 }, isMobile: mobile, hasTouch: mobile });
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.addScriptTag({ content: AXE });
    const res = await page.evaluate(async () =>
      window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
      }),
    );
    axeRuns++;
    for (const v of res.violations) fail(`${p} @${width}: [${v.id}] ${v.help} (${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join('; ')})`);

    const r = await page.evaluate(() => {
      const text = document.body.innerText;
      const links = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
      const small = [];
      for (const el of document.querySelectorAll('a[href], button, summary')) {
        const cs = getComputedStyle(el);
        // Links inside running text are exempt (WCAG 2.5.8 inline exception).
        if (cs.display === 'inline') continue;
        const box = el.getBoundingClientRect();
        if (!box.width || cs.visibility === 'hidden' || cs.display === 'none') continue;
        if (box.height < 44 || box.width < 44) small.push(`${el.tagName.toLowerCase()} "${el.innerText.trim().slice(0, 30)}" ${Math.round(box.width)}x${Math.round(box.height)}`);
      }
      return { text, links, small };
    });
    if (width === 1280) {
      for (const re of BANNED) if (re.test(r.text)) fail(`${p}: banned phrase ${re}`);
      if (/[\u2013\u2014]/.test(r.text)) fail(`${p}: long dash in page text`);
      for (const h of r.links) {
        if (!h.startsWith('/') || h.startsWith('//')) continue;
        const clean = h.split('#')[0].replace(/\/$/, '') || '/';
        if (!known.has(clean) && !/^\/(brand|images|documents|factsheets)\//.test(clean)) fail(`${p}: link to ${h} which is not in the sitemap`);
      }
    }
    for (const s of r.small) fail(`${p} @${width}: small tap target ${s}`);
  }
  await page.close();
}
await b.close();
finish('check:final', `${axeRuns} axe runs, dead links, tap targets, banned phrases and dashes on ${paths.length} pages`);
