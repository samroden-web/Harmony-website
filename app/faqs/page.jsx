import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { FAQS } from '@/data/faqs';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: 'For families and young people',
  description:
    'Answers for families and young people: how many children live in each home, school, staying in touch, having a say, and cost.',
};

// 16 Dec 2026 (Sam): kept for now as the page for families and young people,
// to discuss with Nusrat, whose version has no FAQs page. Social workers are
// pointed to Referrals. Answers use native <details>, so they work without
// JavaScript and with a keyboard or screen reader.
export default function FaqsPage() {
  return (
    <>
      <PageHero kicker="For families and young people" title="Your questions, answered">
        <p>
          Moving to a new home is a big step. Here are answers to the questions families and young people ask us most. If
          yours is not here, please <Link href="/contact">get in touch</Link>.
        </p>
      </PageHero>
      <section className="section">
        <div className="wrap narrow">
          <div className="faq-list">
            {FAQS.map((f) => (
              <details key={f.id} className="faq" id={f.id}>
                <summary>
                  <h2 className="faq-q">{f.q}</h2>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <p className="ct-alert faq-pro">
            <strong>Social worker or placement officer?</strong> See <Link href="/referrals">making a referral</Link>, or call
            our referrals team on <a href={`tel:${CONTACT.referrals.tel}`}>{CONTACT.referrals.phone}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
