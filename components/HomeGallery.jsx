'use client';
// Client component for the filter buttons and the photo viewer. Every photo
// is in the HTML as a real button with alt text; filtering only hides tiles.
// Format taken from Alex's commissioner pages (Dec 2026).
// 16 Dec 2026, middle way between ours and Nusrat's shorter version: the page
// opens on five chosen photos (the main photo, then one from each room type),
// and "See all photos" opens the full set with its filters.

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { IMAGE_SIZES } from '@/data/images';

const pickFeatured = (photos, n) => {
  const out = [photos[0]];
  for (const p of photos) if (out.length < n && !out.some((o) => o.cat === p.cat)) out.push(p);
  for (const p of photos) if (out.length < n && !out.includes(p)) out.push(p);
  return out;
};

export default function HomeGallery({ photos, homeName, featured = 5 }) {
  const cats = ['All', ...new Set(photos.map((p) => p.cat))];
  const [cat, setCat] = useState('All');
  const [all, setAll] = useState(photos.length <= featured);
  const allBtn = useRef(null);
  const [open, setOpen] = useState(null); // index into `shown`
  const lastFocus = useRef(null);
  const closeRef = useRef(null);
  const shown = all ? photos.filter((p) => cat === 'All' || p.cat === cat) : pickFeatured(photos, featured);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % shown.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + shown.length) % shown.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      lastFocus.current?.focus();
    };
  }, [open, shown.length]);

  const dim = (src) => IMAGE_SIZES[src] || { w: 1600, h: 1067 };
  const current = open === null ? null : shown[open];

  return (
    <div className="hg">
      {all && (
      <div className="hg-filters" role="group" aria-label={`Filter photos of ${homeName}`}>
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
            {c !== 'All' && <span className="hg-count"> ({photos.filter((p) => p.cat === c).length})</span>}
          </button>
        ))}
      </div>
      )}
      <ul className={all ? 'hg-grid' : 'hg-grid hg-mosaic'} id={`hg-${homeName.replace(/\W+/g, '-').toLowerCase()}`}>
        {shown.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              className="hg-tile"
              aria-label={`Open photo: ${p.cap}`}
              onClick={(e) => {
                lastFocus.current = e.currentTarget;
                setOpen(i);
              }}
            >
              <Image src={p.src} alt="" width={dim(p.src).w} height={dim(p.src).h} sizes="(max-width: 600px) 50vw, (max-width: 1000px) 33vw, 25vw" />
              <span className="hg-cap" aria-hidden="true">{p.cap}</span>
            </button>
          </li>
        ))}
      </ul>
      {photos.length > featured && (
        <p className="hg-more">
          <button
            ref={allBtn}
            type="button"
            className="btn btn-ghost"
            aria-expanded={all}
            onClick={() => {
              setAll(!all);
              setCat('All');
            }}
          >
            {all ? 'Show fewer photos' : `See all ${photos.length} photos`}
          </button>
        </p>
      )}
      {current && (
        <div className="lb-overlay" role="dialog" aria-modal="true" aria-label={`Photo viewer: ${current.cap}`} onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
          <button ref={closeRef} type="button" className="lb-btn lb-close" aria-label="Close photo viewer" onClick={() => setOpen(null)}>
            ×
          </button>
          <button type="button" className="lb-btn lb-prev" aria-label="Previous photo" onClick={() => setOpen((i) => (i - 1 + shown.length) % shown.length)}>
            ‹
          </button>
          <figure className="lb-figure">
            <Image src={current.src} alt={current.cap} width={dim(current.src).w} height={dim(current.src).h} sizes="100vw" />
            <figcaption>
              {current.cap} · {open + 1} of {shown.length}
            </figcaption>
          </figure>
          <button type="button" className="lb-btn lb-next" aria-label="Next photo" onClick={() => setOpen((i) => (i + 1) % shown.length)}>
            ›
          </button>
        </div>
      )}
    </div>
  );
}
