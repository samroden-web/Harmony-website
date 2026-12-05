import Link from 'next/link';
import PhotoHero from '@/components/PhotoHero';
import Quote from '@/components/Quote';
import Icon from '@/components/Icon';
import Pathway from '@/components/Pathway';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: 'How we care',
  description:
    'Our therapeutic, trauma-informed approach: consistent adults, monthly clinical psychology input, careful matching, education and a planned pathway to independence.',
};

// Rebuilt 5 Dec 2026 (Sam: improve layout and design). This is the detailed
// "practice" page: the homepage summarises the clinical model in three cards,
// so here it is shown as the monthly cycle it actually follows.
//
// Facts from data room 5.1 Clinical & Therapeutic Model (Oct 2026) and the old
// "Our Practice" page. Provider not named; hours and costs not shown. Direct
// therapy is not claimed: treatment is by referral. Not claimed: "no agency
// staff" (Sam, 5 Nov 2026: don't over-promise).

const PILLARS = [
  {
    icon: 'heart',
    title: 'Relationships first',
    text: 'Every child has a key worker who gets to know them well, and a team who respond in the same calm, consistent way whoever is on shift.',
  },
  {
    icon: 'mind',
    title: 'Therapeutic, trauma-informed',
    text: 'We understand behaviour as communication. We focus on safety, routine and relationships, and help children make sense of their feelings rather than simply managing behaviour.',
  },
  {
    icon: 'compass',
    title: 'A plan for every child',
    text: 'Each child’s placement plan covers education, health, behaviour, relationships and the goals we are working towards, and we plan for moving on from the start.',
  },
];

const CYCLE = [
  {
    title: 'Understand',
    text: 'The clinical psychologist writes a psychological formulation for each child: what has happened to them, and what they need from the adults around them.',
  },
  {
    title: 'Plan',
    text: 'Placement and behaviour support plans are reviewed with that understanding, so the team knows how to respond, not just what to do.',
  },
  {
    title: 'Support the team',
    text: 'Monthly reflective practice for every team, reflective debriefs after incidents, and training in trauma and attachment, self-harm and regulation, and neurodiversity.',
  },
  {
    title: 'Review',
    text: 'Every child’s progress is reviewed each month, and the plan changes when the child does.',
  },
];

const DAILY = [
  {
    icon: 'grad',
    title: 'Education',
    text: 'Education is part of every placement plan. We work with schools and the virtual school to help each child attend, settle and make progress, and push for the right support when a school is not meeting a child’s needs.',
  },
  {
    icon: 'heart',
    title: 'Health',
    text: 'We register children with local health services, support them to appointments and help them understand and look after their own health. Where a child needs direct therapy, we refer to CAMHS and specialist services.',
  },
  {
    icon: 'speech',
    title: 'Children have a say',
    text: 'Children take part in house meetings and help make decisions about life at home. Each child has a children’s guide that explains their rights, how to complain and how to get an independent advocate.',
  },
  {
    icon: 'network',
    title: 'Working with you',
    text: 'We keep social workers updated, give clinical input to PEP meetings, placement planning and multi-agency reviews, write reports for reviews, and tell the local authority straight away about anything significant.',
  },
];

export default function HowWeCarePage() {
  return (
    <>
      <PhotoHero
        kicker="How we care"
        title="Calm homes, consistent adults, a plan for every child"
        photo="/images/homes/the-willows/photo-8912.webp"
        alt="The lawned back garden at The Willows, with a football goal and trampoline"
      >
        <p>
          Many of the children we care for have lived through trauma, loss and several moves. Our homes are small on
          purpose, so staff have the time to understand each child and help them feel safe enough to move forward.
        </p>
      </PhotoHero>

      <section className="section section-tint" aria-labelledby="pillars-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="pillars-title">Our approach</h2>
          </div>
          <ul className="hw-pillars">
            {PILLARS.map((p) => (
              <li key={p.title}>
                <span className="ab-icon">
                  <Icon name={p.icon} />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section care-band" aria-labelledby="cycle-title">
        <div className="wrap">
          <div className="care-head">
            <div>
              <p className="care-kicker">Clinical psychology, built in</p>
              <h2 id="cycle-title">A clinical psychologist works with every children’s home team, every month</h2>
              <p className="care-lead">
                Clinical thinking is part of how each home runs day to day, not something we call on in a crisis. The
                work follows a simple cycle.
              </p>
            </div>
            <Quote id="willows-advocacy" />
          </div>
          <ol className="hw-cycle">
            {CYCLE.map((c, i) => (
              <li key={c.title}>
                <span className="hw-cycle-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="matching-title">
        <div className="wrap ab-split">
          <div>
            <h2 id="matching-title">Careful matching</h2>
            <p>
              Before a child moves in, we look closely at their needs and risks and at the children already living in
              the home. We only offer a place when we believe it is right for everyone.
            </p>
            <p>
              Each child is assessed when they are referred, when they arrive and at key points during their stay, and
              those assessments shape their placement plan.
            </p>
            <Link href="/referrals" className="text-link">
              How referrals work
            </Link>
          </div>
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
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="daily-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="daily-title">Day to day</h2>
          </div>
          <ul className="hw-daily">
            {DAILY.map((d) => (
              <li key={d.title}>
                <span className="ab-icon">
                  <Icon name={d.icon} />
                </span>
                <div>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="hw-pathway-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">One pathway</p>
            <h2 id="hw-pathway-title">Getting ready for adult life</h2>
            <p>
              As young people get older, we help them build the practical skills they will need: cooking, budgeting,
              travelling on their own and looking after a home. In our 16+ supported accommodation this becomes the main
              focus, built around each young person’s pathway plan.
            </p>
          </div>
          <Pathway />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
