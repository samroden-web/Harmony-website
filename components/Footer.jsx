import Link from 'next/link';
import { SITE, CONTACT, FOOTER_NAV, LEGAL_NAV } from '@/data/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/brand/logo-white.svg" alt="Harmony Childcare Residential Homes" width="180" height="65" />
          <p>Children’s homes and 16+ supported accommodation in {SITE.region}.</p>
          {/* Sam, 16 Dec 2026: footer too tall. One email (it was listed twice),
              phone numbers on labelled rows, link lists in two columns, and the
              legal text cut down. Links keep 44px tap targets. */}
          <ul className="footer-contact">
            <li>
              <span className="footer-contact-label">Referrals</span>
              <a href={`tel:${CONTACT.referrals.tel}`}>{CONTACT.referrals.phone}</a>
            </li>
            <li>
              <span className="footer-contact-label">Careers</span>
              <a href={`tel:${CONTACT.careers.tel}`}>{CONTACT.careers.phone}</a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a>
            </li>
          </ul>
        </div>
        {FOOTER_NAV.map((col) => (
          <div key={col.heading} className={col.links.length > 3 ? 'footer-col footer-col-2' : 'footer-col'}>
            <h2 className="footer-heading">{col.heading}</h2>
            <ul>
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap footer-legal">
        <div className="footer-legal-inner">
        <p>
          {SITE.legalName}, registered in England and Wales, company number {SITE.companyNumber}. Registered office:{' '}
          {SITE.registeredOffice}.
        </p>
        <div className="footer-legal-row">
          <ul>
            {LEGAL_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {SITE.legalName}</p>
        </div>
        </div>
      </div>
    </footer>
  );
}
