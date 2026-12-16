import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CONTACT, OUTSIDE_HELP } from '@/data/site';

export const metadata = {
  title: 'Complaints and feedback',
  description:
    'How children, families and professionals can raise a concern or complaint about Harmony, and who else you can contact.',
};

// Drafted 5 Nov 2026 to match the usual children's homes complaints route.
// Must be checked against Harmony's own complaints procedure before go-live
// (tracker: Complaints procedure). Outside contacts verified, see data/site.js.
export default function ComplaintsPage() {
  const { ofsted, helpAtHand } = OUTSIDE_HELP;
  return (
    <>
      <PageHero kicker="Complaints" title="Raising a concern or complaint">
        <p>
          We want to hear when something is not right, so we can put it right and learn from it. Making a complaint will
          never count against a child or young person.
        </p>
      </PageHero>
      <section className="section">
        <div className="wrap split">
          <div className="prose-block">
            <h2>If you live in one of our homes</h2>
            <p>
              Talk to any member of our team, your key worker or the manager of your home. You can also ask for an independent
              advocate to help you, or tell your social worker or Independent Reviewing Officer. Your children’s guide
              explains how.
            </p>
            <p>
              You can also contact {helpAtHand.name} for free on{' '}
              <a href={`tel:${helpAtHand.tel}`}>{helpAtHand.phone}</a> or{' '}
              <a href={`mailto:${helpAtHand.email}`}>{helpAtHand.email}</a>.
            </p>
          </div>
          <div className="prose-block">
            <h2>Families, carers and professionals</h2>
            <p>
              Start by speaking to the manager of the home. If you are not happy with their answer, email{' '}
              <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a> and ask for your complaint to go to our
              Responsible Individual, who will look into it.
            </p>
            <p>
              You can also raise concerns with the child’s placing local authority, or with {ofsted.name} on{' '}
              <a href={`tel:${ofsted.tel}`}>{ofsted.phone}</a> ({ofsted.address}).
            </p>
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="wrap prose-block">
          <h2>Worried about a child’s safety?</h2>
          <p>
            A safety concern is not a complaint. Please see our <Link href="/safeguarding">safeguarding page</Link>, or call
            999 if a child is in immediate danger.
          </p>
        </div>
      </section>
    </>
  );
}
