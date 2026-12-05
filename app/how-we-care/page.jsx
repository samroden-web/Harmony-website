import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Quote from '@/components/Quote';
import CtaBand from '@/components/CtaBand';

export const metadata = {
  title: 'How we care',
  description:
    'Our trauma-informed, relationship-based approach: key workers, clinical psychology input, careful matching, education, and keeping social workers involved.',
};

// Substance from the old "Our Practice" page and the data room Clinical &
// Therapeutic Model note. The clinical psychology provider is not named
// (Sam, 4 Nov 2026). Deliberately not claimed: "no agency staff" (Sam,
// 5 Nov 2026: don't over-promise; a website need not mention it).
const SECTIONS = [
  {
    id: 'relationships',
    title: 'Relationships come first',
    body: [
      'Children who have been let down need adults they can rely on. Every child has a key worker who gets to know them well, works with them on their plan and is a steady point of contact for their social worker and family.',
      'Our staff work as one team with a shared way of responding, so children get the same calm, consistent care whichever adult is on shift.',
    ],
  },
  {
    id: 'therapeutic',
    title: 'A trauma-informed approach',
    body: [
      'We understand behaviour as communication. Our approach is trauma-informed and attachment-based: we focus on safety, routine and relationships, and help children make sense of their feelings rather than simply managing their behaviour.',
      'Our children’s homes have regular input from a qualified clinical psychologist, who runs reflective practice sessions with each team and helps us review each child’s plans. Where a child needs more specialist help, we work with CAMHS and other services.',
    ],
  },
  {
    id: 'planning',
    title: 'Careful matching and planning',
    body: [
      'Before a child moves in, we look closely at their needs and risks and at the children already living in the home. We only offer a place when we believe it is right for everyone.',
      'Each child is assessed when they are referred, when they arrive and at key points during their stay. Those assessments shape their placement plan, covering education, health, behaviour, relationships and the goals we are working towards together, and we plan for moving on from the start.',
    ],
  },
  {
    id: 'education',
    title: 'Education and health',
    body: [
      'Education is part of every child’s placement plan. We work with schools and the local authority’s virtual school to help each child attend, settle and make progress, and we push for the right support when a school is not meeting a child’s needs.',
      'We register children with local health services, support them to attend appointments and help them understand and look after their own health.',
    ],
  },
  {
    id: 'voice',
    title: 'Children have a say',
    body: [
      'Children take part in regular house meetings and help make decisions about life at home. Each child has a children’s guide that explains their rights, how to complain and how to get an independent advocate.',
    ],
  },
  {
    id: 'working-together',
    title: 'Working with placing authorities',
    body: [
      'We keep social workers updated regularly, provide written reports for reviews and tell the local authority straight away about anything significant. Families are kept involved in line with each child’s care plan.',
    ],
  },
  {
    id: 'independence',
    title: 'Getting ready for adult life',
    body: [
      'As young people get older, we help them build the practical skills they will need: cooking, budgeting, travelling on their own and looking after a home. At Brook House, our 16+ supported accommodation, this becomes the main focus, with support built around each young person’s pathway plan.',
    ],
  },
];

export default function HowWeCarePage() {
  return (
    <>
      <PageHero kicker="How we care" title="Calm homes, consistent adults, a plan for every child">
        <p>
          Our homes are small on purpose. With no more than three children in each children’s home, staff have the time
          to understand each child and help them feel safe enough to move forward.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap layout-sidebar">
          <nav className="toc" aria-label="On this page">
            <p className="toc-title">On this page</p>
            <ul>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="prose-block">
            {SECTIONS.map((s) => (
              <section key={s.id} id={s.id} className="care-section">
                <h2>{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </section>
            ))}
            <Quote id="willows-advocacy" />
            <p>
              Read more about <Link href="/our-homes">our homes</Link> or <Link href="/referrals">how referrals work</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
