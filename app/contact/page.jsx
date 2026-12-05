import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CONTACT, SITE } from '@/data/site';

export const metadata = {
  title: 'Contact us',
  description: 'Phone and email for referrals, careers and general enquiries at Harmony Childcare Residential Homes, Stafford.',
};

// No contact form: there is no endpoint, and a form that silently fails is
// worse than an email address (standing rule across Sam's sites).
export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title="Get in touch">
        <p>Choose the right team below and we will get back to you.</p>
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
      <section className="section section-tint">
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
