import Link from 'next/link';
import Icon from '@/components/Icon';
import Steps from '@/components/Steps';
import MailForm from '@/components/MailForm';
import { REFERRAL_FORM } from '@/data/forms';
import { CONTACT } from '@/data/site';
import { CHILDRENS_HOMES, SUPPORTED, HOMES } from '@/data/homes';

export const metadata = {
  title: 'Make a referral',
  description:
    'How to refer a child or young person to Harmony: who to contact, what to send, and how we decide whether one of our homes is the right match.',
};

// Referral form (16 Dec 2026, from Nusrat and Lyndsay's version): an
// email-based form. It stores nothing; it opens the referrer's own email with
// the answers filled in, asks for initials and a case reference only, and
// says not to attach reports. This replaces the earlier no-form decision
// (4 Nov 2026), which was about a form that posted to nowhere and asked for
// a child's full details. The one-working-day reply is the team's commitment.
//
// Layout rebuilt 5 Dec 2026 (Sam): contact first, then the three kinds of
// placement, then the process and the checklist side by side.
const STEPS = [
  {
    title: 'Talk to us',
    text: 'Call, email or use the form below. Tell us about the child and what they need. We reply within one working day, and say early on whether one of our homes might be right.',
  },
  {
    title: 'Send the referral',
    text: 'Once we have spoken, we arrange a secure way for you to share the referral pack. You can use your own local authority’s referral form.',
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

const names = (list) => list.map((h) => h.name);
const join = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

export default function ReferralsPage() {
  const shared = CHILDRENS_HOMES.filter((h) => h.places > 1);
  const solo = HOMES.filter((h) => h.solo);
  const TYPES = [
    {
      icon: 'home',
      title: 'Shared children’s homes',
      who: 'Ages 6 to 17, up to three children in each home',
      homes: join(names(shared)),
    },
    {
      icon: 'heart',
      title: 'Solo placements',
      who: 'Ages 6 to 17, one child with complex needs and a dedicated team',
      homes: join(names(solo)),
    },
    {
      icon: 'steps',
      title: '16+ supported accommodation',
      who: 'Ages 16 to 17, looked after or leaving care',
      homes: join(names(SUPPORTED)),
    },
  ];
  return (
    <>
      <section className="rf-hero">
        <div className="wrap rf-hero-grid">
          <div>
            <p className="kicker">Referrals</p>
            <h1>Making a referral</h1>
            <p className="rf-lead">
              We take referrals from local authorities for children aged 6 to 17, and for young people aged 16 to 17 who
              are looked after or leaving care. The quickest way to start is to call us. You do not need to choose a
              home: tell us about the child and we will suggest where they might fit.
            </p>
          </div>
          <div className="rf-contact">
            <a className="rf-contact-card rf-contact-primary" href={`tel:${CONTACT.referrals.tel}`}>
              <span className="ab-icon">
                <Icon name="phone" />
              </span>
              <span>
                <span className="rf-contact-label">Call our referrals team</span>
                <span className="rf-contact-big">{CONTACT.referrals.phone}</span>
              </span>
            </a>
            <a className="rf-contact-card" href={`mailto:${CONTACT.referrals.email}`}>
              <span className="ab-icon">
                <Icon name="mail" />
              </span>
              <span>
                <span className="rf-contact-label">Email our referrals team</span>
                <span className="rf-contact-big rf-contact-email">{CONTACT.referrals.email}</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="types-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="types-title">What we can offer</h2>
          </div>
          <ul className="rf-types">
            {TYPES.map((t) => (
              <li key={t.title}>
                <span className="ab-icon">
                  <Icon name={t.icon} />
                </span>
                <h3>{t.title}</h3>
                <p className="rf-type-who">{t.who}</p>
                <p>{t.homes}</p>
              </li>
            ))}
          </ul>
          <p className="rf-more">
            <Link href="/our-homes" className="text-link">
              See all our homes
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="process-title">What happens after you contact us</h2>
          </div>
          <Steps steps={STEPS} />
        </div>
      </section>

      <section className="section section-tint" id="refer-form" aria-labelledby="form-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Make a referral online</p>
            <h2 id="form-title">Refer a child or young person</h2>
            <p>
              Tell us a little about the child or young person and the placement you need. Our referrals team will be in
              touch within one working day. Prefer to talk first? Call {CONTACT.referrals.phone}.
            </p>
          </div>
          <MailForm to={CONTACT.referrals.email} {...REFERRAL_FORM} />
        </div>
      </section>

      <section className="section" aria-labelledby="send-title">
        <div className="wrap ab-split rf-send">
          <div>
            <h2 id="send-title">The referral pack</h2>
            <p>Once we have spoken, we will arrange a secure way to share the referral pack. To help us decide quickly, please include as much of the following as you can.</p>
            <p className="small">
              If you are a parent or family member, please speak to your child’s social worker, who can make a referral.
            </p>
          </div>
          <ul className="ab-needs">
            {WHAT_TO_SEND.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
