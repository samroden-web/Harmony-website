'use client';
// Client component for one reason: the phone menu's open/closed state.
// The nav links are in the HTML on every width; the button only shows/hides them.

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, CONTACT } from '@/data/site';

// 16 Dec 2026 (Sam, as Nusrat's version): "Our homes" opens a list of the six
// homes. On desktop it opens on hover, keyboard focus or the arrow button; in the
// phone menu the homes are listed underneath. The homes come from the layout so
// the full home data is not sent to the browser.
export default function Header({ homes = [] }) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setSub(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && (setOpen(false), setSub(false));
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (href) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="site-header">
      {/* InSynch audit (Sep 2025): contact details visible throughout, not just on landing. */}
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span className="topbar-label">Referrals and placement enquiries</span>
          <a className="topbar-link" href={`tel:${CONTACT.referrals.tel}`}>
            {CONTACT.referrals.phone}
          </a>
          <a className="topbar-link topbar-email" href={`mailto:${CONTACT.referrals.email}`}>
            {CONTACT.referrals.email}
          </a>
        </div>
      </div>
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label="Harmony Childcare Residential Homes, home page">
          <img src="/brand/logo.svg" alt="" width="200" height="72" className="brand-logo" />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-toggle-bars" aria-hidden="true" />
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main">
          <ul>
            {NAV.map((item) =>
              item.href === '/our-homes' && homes.length ? (
                <li
                  key={item.href}
                  className={sub ? 'has-sub is-open' : 'has-sub'}
                  onMouseLeave={() => setSub(false)}
                >
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className="sub-toggle"
                    aria-expanded={sub}
                    aria-controls="homes-sub"
                    aria-label="Show our homes"
                    onClick={() => setSub((v) => !v)}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <ul className="sub-menu" id="homes-sub">
                    {homes.map((h) => (
                      <li key={h.slug}>
                        <Link href={`/our-homes/${h.slug}`} onClick={() => setOpen(false)}>
                          {h.name}
                          <span className="sub-town">{h.town}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent(item.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link href="/referrals" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Make a referral
          </Link>
        </nav>
      </div>
    </header>
  );
}
