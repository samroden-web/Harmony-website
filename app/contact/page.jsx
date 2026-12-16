import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CONTACT, SITE } from '@/data/site';
import MailForm from '@/components/MailForm';
import { CONTACT_FORM } from '@/data/forms';

export const metadata = {
  title: 'Contact us',
  description: 'Phone and email for referrals, careers and general enquiries at Harmony Childcare Residential Homes, Stafford.',
};

// Contact form (16 Dec 2026, from Nusrat and Lyndsay's version): email-based,
// so nothing posts to the website (see components/MailForm.jsx).
export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title="Get in touch">
        <p>Questions about our homes, a placement or working with us? Call the right team, or send us a message below and we will get back to you within two working days.</p>
      </PageHero>
      <section className="section">
        <div className="wrap contact-cards contact-cards-3">
          <div className="contact-card contact-card-primary">
            <h2>Referrals and placements</h2>
            <p>For social workers and placement teams.</p>
            <p>
              <a className="contact-big" href={`tel:${CONTACT.referrals.tel}`}>
                {CONTACT.referrals.phone}
              </a>
            </p>
            <p>
              <a className="contact-email" href={`mailto:${CONTACT.referrals.email}`}>
                {CONTACT.referrals.email}
              </a>
            </p>
            <p>
              <Link href="/referrals" className="text-link">
                How referrals work
              </Link>
            </p>
          </div>
          <div className="contact-card">
            <h2>Careers</h2>
            <p>Jobs, applications and informal chats.</p>
            <p>
              <a className="contact-big" href={`tel:${CONTACT.careers.tel}`}>
                {CONTACT.careers.phone}
              </a>
            </p>
            <p>
              <a className="contact-email" href={`mailto:${CONTACT.careers.email}`}>
                {CONTACT.careers.email}
              </a>
            </p>
          </div>
          <div className="contact-card">
            <h2>Everything else</h2>
            <p>General questions, documents and feedback.</p>
            <p>
              <a className="contact-email" href={`mailto:${CONTACT.general.email}`}>
                {CONTACT.general.email}
              </a>
            </p>
            <address>
              {CONTACT.office.lines.map((l) => (
                <span key={l}>
                  {l}
                  <br />
                </span>
              ))}
            </address>
          </div>
        </div>
      </section>
      <section className="section section-tint" aria-labelledby="msg-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="msg-title">Send us a message</h2>
            <p>
              To make a referral, please use our <Link href="/referrals#refer-form">referral form</Link>. If a child is at
              immediate risk, call 999.
            </p>
          </div>
          <MailForm to={CONTACT.general.email} {...CONTACT_FORM} />
        </div>
      </section>
      <section className="section">
        <div className="wrap prose-block">
          <h2>Worried about a child?</h2>
          <p>
            If a child is in immediate danger, call 999. If you are worried about a child living in one of our homes, see
            our <Link href="/safeguarding">safeguarding page</Link>. To raise a concern or complaint about our care, see{' '}
            <Link href="/complaints">complaints</Link>.
          </p>
          <p className="small">
            {SITE.legalName}, registered office {SITE.registeredOffice}. For safety, we do not publish the addresses of our
            homes.
          </p>
        </div>
      </section>
    </>
  );
}
