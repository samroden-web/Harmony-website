'use client';

import { useEffect, useState } from 'react';

// "On this page" bar for the home pages (Sam, 16 Dec 2026). Sticks under the
// top of the screen as you scroll, and highlights the section you are in.
// Plain links to ids on the page, so it works without JavaScript too.
export default function PageJump({ items }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || !els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: '-90px 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="pj" aria-label="On this page">
      <div className="wrap pj-inner">
        <span className="pj-label">On this page</span>
        <ul className="pj-list">
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} aria-current={active === i.id ? 'location' : undefined}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        {/* Phones: a compact button that opens the same list, rather than a
            row you would have to swipe sideways. */}
        <details className="pj-mobile" open={false}>
          <summary>
            On this page<span className="pj-now">{items.find((i) => i.id === active)?.label}</span>
          </summary>
          <ul>
            {items.map((i) => (
              <li key={i.id}>
                <a
                  href={`#${i.id}`}
                  aria-current={active === i.id ? 'location' : undefined}
                  onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </nav>
  );
}
