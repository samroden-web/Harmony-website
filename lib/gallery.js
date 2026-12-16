// Which photos a home page's gallery shows first (16 Dec 2026). Shared by the
// gallery (client) and the home page (server), so the "spare" photos used
// through the page never repeat the five the gallery opens on.
export const pickFeatured = (photos, n = 5) => {
  if (!photos.length) return [];
  const out = [photos[0]];
  for (const p of photos) if (out.length < n && !out.some((o) => o.cat === p.cat)) out.push(p);
  for (const p of photos) if (out.length < n && !out.includes(p)) out.push(p);
  return out;
};

// Photos not in the gallery preview, handed out by preferred category.
export const spareTaker = (home, n = 5) => {
  const used = new Set(pickFeatured(home.photos, n).map((p) => p.src));
  used.add(home.hero.src);
  // Not every room flatters a home: laundries, offices and staff rooms are left
  // to the gallery.
  const plain = /laundry|utility|office|staff|sleep-in|boiler|toilet|\bwc\b|hall|landing|stairs|entrance/i;
  const pool = home.photos.filter((p) => !used.has(p.src) && !plain.test(p.cap) && p.cat !== 'Staff rooms');
  // Falls back to another indoor living room or bedroom only: bathrooms never
  // stand in for something else, and garden photos are kept for Location.
  // Captions already used on the page are avoided, so two "Kitchen" photos do not
  // sit side by side.
  const seen = new Set();
  const ROOMS = /kitchen|lounge|living|dining|bedroom|bathroom|shower|games|sensory/gi;
  const words = (cap) => (cap.toLowerCase().match(ROOMS) || [cap.toLowerCase()]);
  const take = (...cats) => {
    const fresh = (p) => !words(p.cap).some((w) => seen.has(w));
    let i = pool.findIndex((p) => cats.includes(p.cat) && fresh(p));
    if (i < 0 && !cats.includes('Outside')) i = pool.findIndex((p) => ['Living spaces', 'Bedrooms'].includes(p.cat) && fresh(p));
    if (i < 0) return null;
    const [p] = pool.splice(i, 1);
    words(p.cap).forEach((w) => seen.add(w));
    return p;
  };
  // Removes a named photo from the pool (for a photo chosen by caption).
  take.claim = (cap) => {
    const i = pool.findIndex((p) => p.cap === cap);
    if (i >= 0) {
      const [p] = pool.splice(i, 1);
      words(p.cap).forEach((w) => seen.add(w));
      return p;
    }
    const f = home.photos.find((p) => p.cap === cap);
    if (f) words(f.cap).forEach((w) => seen.add(w));
    return f || null;
  };
  take.isFresh = (p) => !words(p.cap).some((w) => seen.has(w));
  take.mark = (p) => words(p.cap).forEach((w) => seen.add(w));
  return take;
};
