import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ROLES } from '@/data/vacancies';
import { CONTACT } from '@/data/site';
import PrintButton from '@/components/PrintButton';

// Job descriptions (16 Dec 2026, from Nusrat and Lyndsay's version). One
// printable page per role; print or save as PDF from the browser.
export const dynamicParams = false;
export function generateStaticParams() {
  return ROLES.map((r) => ({ role: r.id }));
}

export async function generateMetadata({ params }) {
  const { role } = await params;
  const r = ROLES.find((x) => x.id === role);
  if (!r) return {};
  return {
    title: `${r.title} job description`,
    description: `${r.title} at Harmony Childcare Residential Homes, ${r.where}: purpose, main duties, what you need and what we offer.`,
  };
}

export default async function JobDescription({ params }) {
  const { role } = await params;
  const r = ROLES.find((x) => x.id === role);
  if (!r) notFound();
  return (
    <section className="section jd">
      <div className="wrap jd-wrap">
        <p className="jd-back">
          <Link href="/careers#roles-title" className="text-link">
            Back to careers
          </Link>
          <PrintButton />
        </p>
        <p className="kicker">Job description</p>
        <h1>{r.title}</h1>
        <dl className="jd-facts">
          <div>
            <dt>Location</dt>
            <dd>{r.where}</dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>{r.pattern}</dd>
          </div>
          <div>
            <dt>Reports to</dt>
            <dd>{r.reportsTo}</dd>
          </div>
          <div>
            <dt>Pay</dt>
            <dd>{r.pay}</dd>
          </div>
        </dl>
        <h2>Purpose of the role</h2>
        <p>{r.purpose}</p>
        <h2>Main duties</h2>
        <ul className="tick-list">
          {r.duties.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <div className="jd-cols">
          <div>
            <h2>Essential</h2>
            <ul className="tick-list">
              {r.essential.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Desirable</h2>
            <ul className="tick-list">
              {r.desirable.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
        <h2>What we offer</h2>
        <ul className="tick-list">
          {r.offer.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <h2>Safer recruitment</h2>
        <p>
          Harmony is committed to safeguarding children. This post is subject to an enhanced DBS with Children’s Barred List
          check, references and a full employment history.
        </p>
        <p className="jd-contact">
          <a href={`tel:${CONTACT.careers.tel}`}>{CONTACT.careers.phone}</a> ·{' '}
          <a href={`mailto:${CONTACT.careers.email}`}>{CONTACT.careers.email}</a>
        </p>
      </div>
    </section>
  );
}
