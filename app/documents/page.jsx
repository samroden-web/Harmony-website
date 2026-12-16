import Link from 'next/link';
import PageHero from '@/components/PageHero';
import OfstedStatus from '@/components/OfstedStatus';
import { HOMES } from '@/data/homes';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: 'Ofsted reports',
  description:
    'Where each Harmony home stands with Ofsted, with links to the full reports on Ofsted’s website, and how to ask for a Statement of Purpose.',
};

// 16 Dec 2026, Sam agreed: Nusrat and Lyndsay's version of this page (their
// opening line, title "Ofsted reports"), with the Statement of Purpose and
// children's guide offered once at the end rather than under every home.
// Sam asked whether to show this at all while only The Willows is rated Good.
// Kept: commissioners check Ofsted for every provider anyway, an honest page
// reads better than a missing one, and the structure is right as grades
// improve. It is linked from the footer and each home page, not the main menu.
// data/documents.js still holds per-home PDF links for when they are ready.
export default function DocumentsPage() {
  return (
    <>
      <PageHero kicker="Ofsted reports" title="Where each home stands with Ofsted">
        <p>
          We only run Ofsted-registered homes, and every home is registered before a child moves in. The links go to
          Ofsted’s own website, which always shows the latest full report.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <ul className="report-list">
            {HOMES.map((h) => (
              <li key={h.slug} className="report">
                <div className="report-head">
                  <h2>
                    <Link href={`/our-homes/${h.slug}`}>{h.name}</Link>
                  </h2>
                  <p className="report-meta">
                    {h.serviceLabel} · {h.town}
                    {h.ofsted.urn && <> · URN {h.ofsted.urn}</>}
                  </p>
                </div>
                <OfstedStatus home={h} />
              </li>
            ))}
          </ul>
          <p className="ct-alert">
            Placing authorities and families can ask for any home’s Statement of Purpose or children’s guide: email{' '}
            <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
