import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { FAQS } from '@/data/faqs';

export const metadata = {
  title: 'Questions and answers',
  description:
    'Answers for families, young people and social workers: referrals, ages, school, staying in touch, and how children have a say at Harmony.',
};

// Answers are in the HTML and use native <details>, so they work without
// JavaScript and with a keyboard or screen reader.
export default function FaqsPage() {
  return (
    <>
      <PageHero kicker="Questions and answers" title="Common questions">
        <p>
          For families, young people and professionals. If your question is not here, please{' '}
          <Link href="/contact">get in touch</Link>.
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
        </div>
      </section>
      <CtaBand />
    </>
  );
}
