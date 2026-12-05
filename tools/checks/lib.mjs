// Shared helpers for the checker suite. Every check runs against a built site
// served by `npm start` (port 3100) unless BASE_URL says otherwise.
import { chromium } from 'playwright';
import { SITE } from '../../data/site.js';

export const BASE = process.env.BASE_URL || 'http://localhost:3100';

export async function pagePaths() {
  const res = await fetch(`${BASE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (urls.length === 0) throw new Error('sitemap.xml lists no pages');
  return urls.map((u) => u.replace(SITE.url, '') || '/');
}

// Photo-heavy home pages can be slow on a cold server while images are resized
// for the first time, so every page gets a generous timeout.
export async function browser() {
  const b = await chromium.launch();
  const newPage = b.newPage.bind(b);
  b.newPage = async (opts) => {
    const p = await newPage(opts);
    p.setDefaultTimeout(120000);
    return p;
  };
  return b;
}

const failures = [];
export function fail(msg) {
  failures.push(msg);
}
export function finish(name, summary) {
  if (failures.length) {
    console.error(`\n✗ ${name}: ${failures.length} problem(s)`);
    for (const f of failures) console.error('  - ' + f);
    process.exit(1);
  }
  console.log(`✓ ${name}: ${summary}`);
}
