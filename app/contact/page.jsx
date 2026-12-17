import Link from 'next/link';
import { CONTACT } from '@/data/site';
import MailForm from '@/components/MailForm';
import { CONTACT_FORM } from '@/data/forms';

export const metadata = {
  title: 'Contact us',
  description: 'Phone and email for referrals, careers and general enquiries at Harmony Childcare Residential Homes, Stafford.',
};

// Contact form (16 Dec 2026, from Nusrat and Lyndsay's version): email-based,
// so nothing posts to the website (see components/MailForm.jsx).
// Layout 16 Dec 2026 (Sam agreed): their layout, the form with the contact
// details beside it, and our "worried about a child" message kept as a short
// highlighted line above the form, since it is a safeguarding message.
export default function ContactPage() {
  return (
    <>
      <section className="rf-top">
        <div className="wrap">
          <p className="kicker">Contact us</p>
          <h1>Get in touch</h1>
          <p className="rf-lead">
            Questions about our homes, a placement or working with us? Send us a short message and we will get back to you
            within two working days.
          </p>
          <p className="ct-alert">
            <strong>Worried about a child?</strong> If a child is in immediate danger, call 999. For a concern about a child
            in one of our homes, see <Link href="/safeguarding">safeguarding</Link>. To make a referral, use our{' '}
            <Link href="/referrals#refer-form">referral form</Link>.
          </p>
        </div>
      </section>

      <section className="section section-tint rf-form-section" aria-labelledby="msg-title">
        <div className="wrap rf-form-grid">
          <div>
            <h2 id="msg-title" className="visually-hidden">
              Send us a message
            </h2>
            <MailForm to={CONTACT.general.email} {...CONTACT_FORM} />
          </div>
          <aside className="ct-side" aria-label="Phone and email">
            {/* Phone numbers in one dark card, after their design (Sam, 16 Dec 2026). */}
            <div className="ct-block ct-dark">
              <h2>Referrals</h2>
              <a className="ct-phone" href={`tel:${CONTACT.referrals.tel}`}>
                {CONTACT.referrals.phone}
              </a>
              <a href={`mailto:${CONTACT.referrals.email}`}>{CONTACT.referrals.email}</a>
              <h2 className="ct-dark-next">Careers</h2>
              <a className="ct-phone" href={`tel:${CONTACT.careers.tel}`}>
                {CONTACT.careers.phone}
              </a>
              <a href={`mailto:${CONTACT.careers.email}`}>{CONTACT.careers.email}</a>
            </div>
            <div className="ct-block">
              <h2>Registered office</h2>
              <address>
                {CONTACT.office.lines.map((l) => (
                  <span key={l}>
                    {l}
                    <br />
                  </span>
                ))}
              </address>
              <p className="small">For safety, we do not publish the addresses of our homes. Complaints: see <Link href="/complaints">complaints</Link>.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
