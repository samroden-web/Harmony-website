import Link from 'next/link';
import { SITE, CONTACT, FOOTER_NAV, LEGAL_NAV } from '@/data/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <img src="/brand/logo-white.svg" alt="Harmony Childcare Residential Homes" width="180" height="65" />
          <p>Children’s homes and 16+ supported accommodation in {SITE.region}.</p>
          <ul className="footer-contact">
            <li>
              <span className="footer-contact-label">Referrals</span>
              <a href={`tel:${CONTACT.referrals.tel}`}>{CONTACT.referrals.phone}</a>
              <a href={`mailto:${CONTACT.referrals.email}`}>{CONTACT.referrals.email}</a>
            </li>
            <li>
              <span className="footer-contact-label">Careers</span>
              <a href={`tel:${CONTACT.careers.tel}`}>{CONTACT.careers.phone}</a>
              <a href={`mailto:${CONTACT.careers.email}`}>{CONTACT.careers.email}</a>
            </li>
          </ul>
        </div>
        {FOOTER_NAV.map((col) => (
          <div key={col.heading} className="footer-col">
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
          {SITE.legalName}. Registered in England and Wales, company number {SITE.companyNumber}. Registered office:{' '}
          {SITE.registeredOffice}. Our open homes are registered with and inspected by Ofsted; new homes open once registered.
        </p>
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
    </footer>
  );
}
