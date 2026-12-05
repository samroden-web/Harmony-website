import Link from 'next/link';
import PageHero from '@/components/PageHero';
import OfstedStatus from '@/components/OfstedStatus';
import { HOMES } from '@/data/homes';
import { HOME_DOCUMENTS } from '@/data/documents';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: 'Ofsted reports and documents',
  description:
    'The latest Ofsted position for each Harmony home, with links to the full reports, and how to get our Statements of Purpose and children’s guides.',
};

export default function DocumentsPage() {
  return (
    <>
      <PageHero kicker="Ofsted reports and documents" title="Where each home stands with Ofsted">
        <p>
          Here is where each of our homes stands with Ofsted today, including the two going through registration. The links go to Ofsted’s own
          website, which always shows the latest full report.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <ul className="report-list">
            {HOMES.map((h) => {
              const docs = HOME_DOCUMENTS.find((d) => d.home === h.slug);
              return (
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
                  <ul className="doc-links">
                    <li>
                      {docs.statementOfPurpose ? (
                        <a href={docs.statementOfPurpose}>Statement of Purpose (PDF)</a>
                      ) : (
                        <span>Statement of Purpose: available on request</span>
                      )}
                    </li>
                    <li>
                      {docs.childrensGuide ? (
                        <a href={docs.childrensGuide}>Children’s guide (PDF)</a>
                      ) : (
                        <span>Children’s guide: available on request</span>
                      )}
                    </li>
                  </ul>
                </li>
              );
            })}
          </ul>
          <p>
            To ask for a Statement of Purpose or children’s guide, email{' '}
            <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
