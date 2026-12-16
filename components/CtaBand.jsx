import Link from 'next/link';
import { CONTACT } from '@/data/site';

// tone="yellow": Nusrat and Lyndsay's yellow referral box, used on the homepage
// so it does not sit straight after the purple careers band (16 Dec 2026).
export default function CtaBand({ tone, title = 'Looking for a placement?', text = 'Talk to our referrals team about a child or young person. We will tell you honestly whether one of our homes could be right for them.' }) {
  return (
    <section className={tone === 'yellow' ? 'cta-band cta-band-yellow' : 'cta-band'}>
      <div className="wrap cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band-actions">
          <a className={tone === 'yellow' ? 'btn btn-secondary' : 'btn btn-primary'} href={`tel:${CONTACT.referrals.tel}`}>
            Call {CONTACT.referrals.phone}
          </a>
          {tone === 'yellow' ? (
            <Link className="btn btn-ghost" href="/referrals#refer-form">
              Make a referral online
            </Link>
          ) : (
            <Link className="btn btn-light" href="/referrals">
              How referrals work
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
