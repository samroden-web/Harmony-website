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
// "Our Practice" page. Provider not named; hours and costs not shown. Not
// claimed: "no agency staff" (Sam, 5 Nov 2026: don't over-promise).
//
// 16 Dec 2026: model of care, PACE and the clinical service text brought over
// from Nusrat and Lyndsay's version. Their version names the clinical
// provider; Sam's view is not to name it (to discuss with them), so it is
// described as "our clinical psychology service". Their version also says the
// service offers specialist assessment and therapy where a child needs it,
// which is wider than data room 5.1 (team consultation, with direct therapy by
// referral). Kept as they wrote it, flagged to confirm.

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

const PACE = [
  { letter: 'P', title: 'Playfulness', text: 'A light, warm tone and shared fun that help a child feel close to the adults around them, without pressure.' },
  { letter: 'A', title: 'Acceptance', text: 'Accepting a child’s feelings and who they are, without judgement, while still setting clear and kind limits on behaviour.' },
  { letter: 'C', title: 'Curiosity', text: 'Wondering what might sit behind a behaviour, such as “I wonder if today felt hard?”, before reaching for consequences.' },
  { letter: 'E', title: 'Empathy', text: 'Staying alongside a child in difficult feelings, so they know they do not have to manage them on their own.' },
];

const MODEL = [
  { title: 'Trauma-informed', text: 'We start from what has happened to a child, not what is wrong with them. Behaviour is communication, so our teams look past it to the fear, hurt or need underneath, and respond with calm and consistency rather than blame.' },
  { title: 'Therapeutic', text: 'Healing does not only happen in a therapy room. Predictable routines, shared meals, bedtimes, school runs and a small team who stay all help a child feel safe enough to settle and grow.' },
  { title: 'PACE', text: 'Developed by clinical psychologist Dan Hughes, PACE is a way of being with a child rather than a technique. It builds the trust and sense of safety that everything else depends on.' },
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
    text: 'We register children with local health services, support them to appointments and help them understand and look after their own health. Where a child needs specialist assessment or therapy, we arrange it through our clinical psychology service or refer to CAMHS.',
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

      <section className="section" aria-labelledby="model-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Our model of care</p>
            <h2 id="model-title">Therapeutic, trauma-informed and led by PACE</h2>
            <p>
              Our model brings three ideas together so they work as one: we understand each child through a
              trauma-informed lens, we make everyday life in the home therapeutic, and we use PACE in every interaction.
            </p>
          </div>
          <ol className="hw-model">
            {MODEL.map((m, i) => (
              <li key={m.title}>
                <span className="hw-cycle-num" aria-hidden="true">{i + 1}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
          <ul className="hw-pace" aria-label="PACE">
            {PACE.map((p) => (
              <li key={p.letter}>
                <span className="hw-pace-letter" aria-hidden="true">{p.letter}</span>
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
                Our children’s homes are supported by an independent specialist psychology service, whose
                multidisciplinary team includes clinical, educational and counselling psychologists and occupational,
                speech and language, play and art therapists. They give our teams regular consultation, supervision and
                reflective practice, and where a child needs more, specialist assessment and therapy, including trauma
                and attachment work, play therapy and occupational therapy for sensory needs. The work follows a simple
                cycle.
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

      <section className="section" id="pathway" aria-labelledby="hw-pathway-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">One pathway</p>
            <h2 id="hw-pathway-title">A home for each stage, and getting ready for adult life</h2>
            <p>
              Because we have homes at each stage, a child can move on with us as their needs change, to a team who
              already know them. As young people get older, we help them build the practical skills they will need:
              cooking, budgeting, travelling on their own and looking after a home.
            </p>
          </div>
          <Pathway />
          {/* 16 Dec 2026: the full pathway lives here; the "why it matters" points
              were restored here after the homepage was slimmed. */}
          <ul className="pw-why">
            <li>
              <h3>For the child</h3>
              <p>Fewer moves to unfamiliar places, relationships that carry on, and progress that is not lost at each move.</p>
            </li>
            <li>
              <h3>For families</h3>
              <p>One provider to stay in touch with, and a clear plan for what comes next.</p>
            </li>
            <li>
              <h3>For local authorities</h3>
              <p>Planned step-downs as needs reduce, with the child’s history and clinical picture moving with them, and a placement that matches the support they need now.</p>
            </li>
          </ul>
          <p className="pw-note">
            A child moves on only when they are ready and their social worker and placing authority agree. Not every child
            will need every stage.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
