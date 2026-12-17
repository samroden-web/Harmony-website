import Link from 'next/link';
import Icon from '@/components/Icon';
import MailForm from '@/components/MailForm';
import { REFERRAL_FORM } from '@/data/forms';
import { CONTACT } from '@/data/site';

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
// Layout 16 Dec 2026 (Sam agreed the recommended middle way between ours and
// Nusrat and Lyndsay's form-first page): short intro, the form with their
// "Prefer to talk first?" box beside it, a slim strip of next steps, then what
// we offer and the referral pack in one short section.
//
// Later 16 Dec 2026 (Sam: too much space at the top; Nusrat removed the extra
// content): their header, with the title and the dark "Prefer to talk first?"
// card side by side, and the form centred below. Below the form one compact
// section: the five steps, then how we decide (with keeping you informed) and
// the referral pack. "What we can offer" removed: it repeated Our homes and
// the form's own placement question.
const STEPS = [
  { title: 'We reply', text: 'Within one working day, and we say early on if a home might be right.' },
  { title: 'Referral pack', text: 'We arrange a secure way to share it. Your own LA form is fine.' },
  { title: 'Matching', text: 'The manager and Responsible Individual look closely at the fit.' },
  { title: 'Our decision', text: 'A clear yes or no, and why, so you can move quickly.' },
  { title: 'Moving in', text: 'Introductions and visits where we can, and a plan for the first weeks.' },
];

const WHAT_TO_SEND = [
  'Your referral form',
  'Care plan and any placement plan',
  'Current risk assessments',
  'Chronology or background history',
  'Health and education information, including any EHCP',
  'Details of any court orders',
];


export default function ReferralsPage() {
  return (
    <>
      <section className="rf-top rf-head">
        <div className="wrap rf-head-grid">
          <div>
            <p className="kicker">Make a referral</p>
            <h1>Refer a child or young person</h1>
            <p className="rf-lead">
              For local authorities across England. Tell us a little about the child or young person and the placement you
              need, and our referrals team will be in touch within one working day. You do not need to choose a home.
            </p>
          </div>
          <aside className="rf-talk rf-talk-dark" aria-labelledby="talk-title">
            <h2 id="talk-title">Prefer to talk first?</h2>
            <a className="rf-talk-phone" href={`tel:${CONTACT.referrals.tel}`}>
              <Icon name="phone" /> {CONTACT.referrals.phone}
            </a>
            <a className="rf-talk-email" href={`mailto:${CONTACT.referrals.email}`}>
              <Icon name="mail" /> {CONTACT.referrals.email}
            </a>
            <p>Our referrals team will talk through availability, matching and the support package we can offer.</p>
            <p className="small">Parent or family member? Please speak to your child’s social worker, who can make a referral.</p>
          </aside>
        </div>
      </section>

      <section className="section section-tint rf-form-section" id="refer-form" aria-labelledby="form-title">
        <div className="wrap rf-form-narrow">
          <h2 id="form-title" className="visually-hidden">
            Referral form
          </h2>
          <MailForm to={CONTACT.referrals.email} {...REFERRAL_FORM} />
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title" className="bv-title">
            <span className="oc-tag oc-tag-dark">After you refer</span> What happens next
          </h2>
          <ol className="rf-strip">
            {STEPS.map((st, i) => (
              <li key={st.title}>
                <span className="rf-strip-num" aria-hidden="true">{i + 1}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
          <div className="rf-info rf-after">
            <div>
              <h3 id="decide-title">How we decide</h3>
              <p>
                Before a child moves in, we look closely at their needs and risks and at the children already living in the
                home. We only offer a place when we believe it is right for everyone, and each child’s assessments shape
                their placement plan. Once a child is with us, we keep social workers updated, give clinical input to PEP
                meetings and reviews, and tell the local authority straight away about anything significant.
              </p>
              <ul className="hw-checks">
                <li>
                  <Icon name="file" /> We read the referral paperwork in full
                </li>
                <li>
                  <Icon name="team" /> We think about the children already at home
                </li>
                <li>
                  <Icon name="chat" /> We ask questions before we decide
                </li>
                <li>
                  <Icon name="check" /> We tell you clearly, and why
                </li>
              </ul>
              <Link href="/our-homes" className="text-link">
                See our homes
              </Link>
            </div>
            <div className="rf-pack">
              <h3 id="send-title">The referral pack</h3>
              <p>Once we have spoken, we will arrange a secure way to share it. Please include as much as you can of:</p>
              <ul className="tick-list">
                {WHAT_TO_SEND.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
