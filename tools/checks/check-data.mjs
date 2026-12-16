// check:data: the shape of every data file. Exists because a scripted edit on
// the Storm site once merged two testimonials into one: legal JavaScript, the
// build passed, every browser check passed, and an approved quote vanished.
// Browser checks cannot see that something which should be there is gone.
// EXPECTED counts are deliberate: change them only when you mean to add or
// remove an item.
import fs from 'node:fs';
import path from 'node:path';
import { fail, finish } from './lib.mjs';
import { HOMES } from '../../data/homes.js';
import { QUOTES } from '../../data/quotes.js';
import { PHOTO_PLAN, photoBy } from '../../data/photo-plan.js';
import { PRO_QUOTES } from '../../data/professional-quotes.js';
import { PEOPLE } from '../../data/people.js';
import { FAQS } from '../../data/faqs.js';
import { ROLES } from '../../data/vacancies.js';
import { HOME_DOCUMENTS } from '../../data/documents.js';
import { IMAGE_SIZES } from '../../data/images.js';
import { CONTACT, SITE, NAV, FOOTER_NAV } from '../../data/site.js';

const EXPECTED = { homes: 6, quotes: 5, proQuotes: 3, people: 4, faqs: 7, roles: 4, documents: 6 };
const sets = { homes: HOMES, quotes: QUOTES, proQuotes: PRO_QUOTES, people: PEOPLE, faqs: FAQS, roles: ROLES, documents: HOME_DOCUMENTS };

for (const [k, n] of Object.entries(EXPECTED)) {
  if (sets[k].length !== n) fail(`${k}: expected ${n} entries, found ${sets[k].length}`);
}

const idOf = { homes: 'slug', quotes: 'id', proQuotes: 'id', people: 'id', faqs: 'id', roles: 'id', documents: 'home' };
for (const [k, arr] of Object.entries(sets)) {
  const ids = arr.map((x) => x[idOf[k]]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) fail(`${k}: duplicate ids ${dup.join(', ')}`);
  if (ids.some((x) => !x)) fail(`${k}: an entry has no id`);
}

// Walk every string: none empty, no placeholders, no long dashes (Sam's house style).
const walk = (v, where) => {
  if (typeof v === 'string') {
    if (v.trim() === '') fail(`${where}: empty string`);
    if (/\bTBC\b|\bTBD\b|lorem|XXX/i.test(v)) fail(`${where}: placeholder text "${v.slice(0, 40)}"`);
    if (/[\u2013\u2014]/.test(v)) fail(`${where}: long dash in "${v.slice(0, 40)}"`);
  } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${where}[${i}]`));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${where}.${k}`);
};
Object.entries({ ...sets, CONTACT, NAV, FOOTER_NAV }).forEach(([k, v]) => walk(v, k));

// Homes
const slugs = HOMES.map((h) => h.slug);
for (const h of HOMES) {
  for (const f of ['name', 'town', 'serviceLabel', 'ages', 'placesLabel', 'summary', 'aboutTitle']) if (!h[f]) fail(`${h.slug}: missing ${f}`);
  for (const f of ['about', 'features', 'glance', 'whoFor', 'photos']) if (!h[f]?.length) fail(`${h.slug}: empty ${f}`);
  // Floors may be empty only for a home still being fitted out (Poppy House).
  if (!h.floors?.length && !h.opening) fail(`${h.slug}: empty floors`);
  if (!h.hero?.src || !h.hero?.alt) fail(`${h.slug}: hero photo or alt missing`);
  if (h.hero?.src && !fs.existsSync(path.join('public', h.hero.src))) fail(`${h.slug}: hero ${h.hero.src} not in /public`);
  if (h.card && !fs.existsSync(path.join('public', h.card.src))) fail(`${h.slug}: card photo ${h.card.src} not in /public`);
  if (h.tour && !/^https:\/\/app\.immoviewer\.com\/portal\/tour\//.test(h.tour)) fail(`${h.slug}: unexpected tour link ${h.tour}`);
  const ids = new Set(h.photos.map((p) => p.id));
  if (ids.size !== h.photos.length) fail(`${h.slug}: duplicate photo ids`);
  for (const fl of h.floors || []) {
    if (!fs.existsSync(path.join('public', fl.img.src))) fail(`${h.slug}: plan ${fl.img.src} not in /public`);
    for (const r of fl.rooms || []) for (const pid of r.photos) if (!ids.has(pid)) fail(`${h.slug}: room "${r.name}" points at missing photo ${pid}`);
  }
  for (const p of h.photos || []) {
    if (!p.cap || !p.cat) fail(`${h.slug}: photo ${p.src} has no caption or category`);
    if (!IMAGE_SIZES[p.src]) fail(`${h.slug}: ${p.src} missing from data/images.js`);
    if (!fs.existsSync(path.join('public', p.src))) fail(`${h.slug}: ${p.src} not in /public`);
    // Safeguarding: no street names in file names.
    if (/street|road|drive|avenue|lane|rise|brook-?\d|\d{1,3}-/i.test(path.basename(p.src))) fail(`${h.slug}: ${p.src} file name may reveal an address`);
  }
  const o = h.ofsted || {};
  if (!o.grade || !o.tone) fail(`${h.slug}: Ofsted grade/tone missing`);
  if (o.urn && o.url !== `https://reports.ofsted.gov.uk/provider/2/${o.urn}`) fail(`${h.slug}: Ofsted link does not match URN ${o.urn}`);
  if (o.tone === 'good' && !/^Good$/.test(o.grade)) fail(`${h.slug}: tone "good" but grade "${o.grade}"`);
  if (o.tone === 'ri' && !/requires improvement/i.test(o.grade)) fail(`${h.slug}: tone "ri" but grade "${o.grade}"`);
  // Children's homes are registered one by one; 16+ homes sit under one service URN, so the rule is children's homes only.
  if (h.opening && o.urn && h.service === 'childrens-home') fail(`${h.slug}: marked opening but has a URN; remove "opening" now it is registered`);
  // A description must not contradict its own figures.
  const n = h.places;
  const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
  if (!h.placesLabel.includes(String(n))) fail(`${h.slug}: placesLabel "${h.placesLabel}" does not say ${n}`);
  const claimed = [...h.summary.matchAll(/up to (\w+)/gi)].map((m) => m[1].toLowerCase());
  for (const c of claimed) if (c !== words[n] && c !== String(n)) fail(`${h.slug}: summary says "up to ${c}" but places is ${n}`);
  // Address leak guard on all copy.
  const text = JSON.stringify(h);
  if (/\b(ST|WS)\d{1,2}\s?\d[A-Z]{2}\b/.test(text)) fail(`${h.slug}: copy contains a postcode`);
  if (/Avon Rise|Cambridge Street|Rising Brook|Church Street|Asquith|Weston Road/i.test(text)) fail(`${h.slug}: copy contains a street name`);
}

// Quotes: attributed, dated, linked to a real home.
for (const q of QUOTES) {
  if (!q.source || !q.date) fail(`quote ${q.id}: missing source or date`);
  if (q.home && !slugs.includes(q.home)) fail(`quote ${q.id}: unknown home ${q.home}`);
  if (!/^Ofsted/.test(q.source)) fail(`quote ${q.id}: only Ofsted quotes are cleared for use`);
}
// Photo plan: every photo chosen for a home page must exist in that home's photos.
for (const h of HOMES) {
  for (const [slot, refs] of Object.entries(PHOTO_PLAN[h.slug] || {})) {
    for (const r of [].concat(refs)) if (r && !photoBy(h, r)) fail(`photo plan ${h.slug}.${slot}: no photo captioned "${r}"`);
  }
}
// Professionals' quotes: role only, a known home, and no children's initials.
for (const q of PRO_QUOTES) {
  if (!q.role || !q.text) fail(`proQuote ${q.id}: missing role or text`);
  if (!slugs.includes(q.home)) fail(`proQuote ${q.id}: unknown home ${q.home}`);
  if (/\b[A-Z]{2,3}\b/.test(q.text)) fail(`proQuote ${q.id}: looks like a child's initials; use [him], [her] or [the young person]`);
}

for (const d of HOME_DOCUMENTS) if (!slugs.includes(d.home)) fail(`documents: unknown home ${d.home}`);
for (const p of PEOPLE) if (!p.name || !p.role || !p.about) fail(`person ${p.id}: name, role or about missing`);
for (const [k, v] of Object.entries(CONTACT)) if (v.email && !/@harmonycrh\.co\.uk$/.test(v.email)) fail(`contact ${k}: unexpected email ${v.email}`);
if (SITE.companyNumber !== '10946489') fail('company number changed');

finish('check:data', `${Object.entries(sets).map(([k, v]) => `${v.length} ${k}`).join(', ')}`);
