# Harmony Childcare Residential Homes website

harmonycrh.co.uk, rebuilt from scratch in November 2026 to replace the WordPress site.
Next.js 15 (App Router), React 19, plain JavaScript, one global stylesheet.

## Where things live

- `data/` holds every fact on the site: homes, Ofsted positions, people, quotes, FAQs,
  roles, contact details. Pages read from here. Change a fact here, not in a page.
- `app/` holds the pages. `components/` holds the shared parts.
- `public/images/` holds the photos as WebP. After adding or replacing one, run
  `node tools/image-sizes.mjs` to refresh `data/images.js`.
- `tools/checks/` is the checker suite. `tools/deploy.sh` runs it and only pushes if
  everything passes. `tools/PATCH-MESSAGE.txt` is the commit message.

## Checks

| Command | What it catches |
|---|---|
| `check:data` | object counts, duplicate ids, empty copy, placeholders, long dashes, unattributed quotes, Ofsted links that don't match the URN, street names or postcodes in copy or photo names |
| `check` | sitemap crawl: every page loads, one h1, meta description length, noindex until live, image alt text and loading |
| `check:layout` | a prose max-width on a grid or flex container |
| `check:mobile` | sideways scroll or clipped elements at 390 and 360 |
| `check:fit` | horizontal overflow at 15 widths from 360 to 1920 |
| `check:nav` | every header and footer link, and the phone menu (aria-expanded, Escape, closes on navigation) |
| `check:final` | axe-core accessibility at 1280 and 390, dead internal links, 44px tap targets, banned phrases, long dashes |

The checks need the built site running: `npm run build && npm start`, then `npm run check:all`.

## Standing rules

- Each home shows its own Ofsted position, honestly, with a link to Ofsted. No site-wide badge.
- Homes are named by town only. No addresses or street names (fronts of houses and 360 tours are shown: Sam, 5 Dec 2026).
- No photos of children, and no photos of occupied bedrooms with personal belongings, noticeboards or photo walls. Stock imagery shows no faces.
- No web forms: there is no endpoint, and child data should not go through one.
- No claims that can't be evidenced. No "no agency staff". No specific staffing details or named partners. No long dashes.
- Ofsted quotes are verbatim; never edit one.

## Going live

Not indexed until `SITE_LIVE=true` is set in Vercel. Before switching the domain, every
"Before go-live" item on the team tracker (Harmony Website - Team Query Tracker) must be done,
and a preview stage should be added to `deploy.sh`.
