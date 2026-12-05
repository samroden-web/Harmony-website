import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Steps from '@/components/Steps';
import { CONTACT } from '@/data/site';
import { HOMES } from '@/data/homes';

export const metadata = {
  title: 'Make a referral',
  description:
    'How to refer a child or young person to Harmony: who to contact, what to send, and how we decide whether one of our homes is the right match.',
};

// No web referral form. Sam's call (4 Nov 2026): the old form collected a
// child's name, date of birth, legal status and risks with no visible
// endpoint, and InSynch's heat map (Oct 2025) showed placement teams
// abandoning it after the first few fields. Referrals come by phone and
// secure email instead. No response time is published until the team agrees
// one it can always meet (tracker: Referrals).
const STEPS = [
  {
    title: 'Talk to us',
    text: 'Call or email our referrals team. Tell us about the child and what they need, and we will say early on whether one of our homes might be right.',
  },
  {
    title: 'Send the referral',
    text: 'Email the referral paperwork to our secure referrals address. You can use your own local authority’s referral form.',
  },
  {
    title: 'We look at the match',
    text: 'The home’s manager and our Responsible Individual read the paperwork closely, think about the children already living in the home, and may ask you more questions.',
  },
  {
    title: 'We give you our decision',
    text: 'We tell you whether we can offer a place, and why. If we cannot, we will say so clearly so you can move on quickly.',
  },
  {
    title: 'Planning the move',
    text: 'Where we can, we arrange introductions and visits so the child can meet staff and see their new home before moving in, and we agree a plan for the first weeks.',
  },
];

const WHAT_TO_SEND = [
  'Your referral form',
  'The child’s care plan and any placement plan',
  'Current risk assessments',
  'A chronology or background history',
  'Health and education information, including any EHCP',
  'Details of any court orders',
];

export default function ReferralsPage() {
  const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
  const childrensHomes = WORDS[HOMES.filter((h) => h.service === 'childrens-home').length];
  return (
    <>
      <PageHero kicker="Referrals" title="Making a referral">
        <p>
          We take referrals from local authorities for children aged 8 to 18 and for young people aged 16 to 18 who are
          looked after or leaving care. The quickest way to start is to call us.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap contact-cards">
          <div className="contact-card contact-card-primary">
            <h2>Call our referrals team</h2>
            <p>
              <a className="contact-big" href={`tel:${CONTACT.referrals.tel}`}>
                {CONTACT.referrals.phone}
              </a>
            </p>
            <p>Talk through a child’s needs before you send anything.</p>
          </div>
          <div className="contact-card">
            <h2>Send a referral by secure email</h2>
            <p>
              <a className="contact-big contact-email" href={`mailto:${CONTACT.referrals.email}`}>
                {CONTACT.referrals.email}
              </a>
            </p>
            <p>Please send referral paperwork by secure email only.</p>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="process-title">What happens after you contact us</h2>
          </div>
          <Steps steps={STEPS} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="prose-block">
            <h2>What to send us</h2>
            <p>To help us make a decision quickly, please send as much of the following as you can:</p>
            <ul className="tick-list">
              {WHAT_TO_SEND.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
          <div className="prose-block">
            <h2>Which home?</h2>
            <p>
              We have {childrensHomes} children’s homes, including Cherry Blossom House as a solo home, and 16+ supported accommodation at Brook House and Poppy House for young people aged
              16 to 18. You do not need to choose a home: tell us about the child and we will suggest where they might fit.
            </p>
            <p>
              <Link href="/our-homes" className="text-link">
                See our homes
              </Link>
            </p>
            <p className="small">
              If you are a parent or family member, please speak to your child’s social worker, who can make a referral.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
