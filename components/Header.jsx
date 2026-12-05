'use client';
// Client component for one reason: the phone menu's open/closed state.
// The nav links are in the HTML on every width; the button only shows/hides them.

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV, CONTACT } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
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
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/referrals" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Make a referral
          </Link>
        </nav>
      </div>
    </header>
  );
}
