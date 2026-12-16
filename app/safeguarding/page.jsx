import PageHero from '@/components/PageHero';
import { CONTACT, OUTSIDE_HELP } from '@/data/site';

export const metadata = {
  title: 'Safeguarding',
  description: 'How Harmony keeps children and young people safe, and what to do if you are worried about a child.',
};

// Drafted 5 Nov 2026 for sign-off (tracker: Safeguarding statement and
// Safeguarding lead). Names no individual lead until the team confirms one.
export default function SafeguardingPage() {
  return (
    <>
      <PageHero kicker="Safeguarding" title="Keeping children safe">
        <p>Keeping children and young people safe comes before everything else we do.</p>
      </PageHero>
      <section className="section">
        <div className="wrap split">
          <div className="prose-block">
            <h2>How we keep children safe</h2>
            <ul className="tick-list">
              <li>Safer recruitment, including enhanced DBS checks and references for every member of our team</li>
              <li>Safeguarding training for everyone, refreshed regularly</li>
              <li>An up-to-date risk assessment and plan for every child and young person</li>
              <li>Close work with social workers, the police and local safeguarding partners</li>
              <li>Independent visits to each children’s home every month, as the regulations require</li>
              <li>Children and young people know how to raise a worry, and have access to independent advocates</li>
            </ul>
          </div>
          <aside className="panel panel-alert" aria-labelledby="worried-title">
            <h2 id="worried-title" className="panel-title">
              If you are worried about a child
            </h2>
            <p>
              <strong>If a child is in immediate danger, call 999.</strong>
            </p>
            <p>
              If you are worried about a child or young person living in one of our homes, call us on{' '}
              <a href={`tel:${CONTACT.referrals.tel}`}>{CONTACT.referrals.phone}</a> and ask for the manager on duty. You can
              also contact the child’s local authority children’s services, or {OUTSIDE_HELP.ofsted.name} on{' '}
              <a href={`tel:${OUTSIDE_HELP.ofsted.tel}`}>{OUTSIDE_HELP.ofsted.phone}</a>.
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
