import Link from 'next/link';
import Photo from '@/components/Photo';
import { AI_PHOTOS, AI_NOTE } from '@/data/ai-photos';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import PersonCard from '@/components/PersonCard';
import ModelDiagram from '@/components/ModelDiagram';
import { SITE } from '@/data/site';
import { PEOPLE } from '@/data/people';

export const metadata = {
  title: 'About us',
  description:
    'Harmony runs therapeutic children’s homes, solo homes and 16+ supported accommodation in Staffordshire. Who we care for, what we believe and how we are organised.',
};

// Rebuilt 5 Dec 2026 (Sam: too much blank space, little design).
// 16 Dec 2026, Sam chose after comparing with Nusrat and Lyndsay's version:
// follow their order (who we care for, pathway, leadership, care model,
// beliefs, organisation), use their needs cards and callout, keep the full
// model of care and PACE on How we care with a short version here, and keep
// our photo strip, "Our story" and registration block. The story is
// Nusrat and Lyndsay's homepage story in full (homepage has a short version).
// Directors are named with their own bios (Sam happy to name them).
// Later 16 Dec: story cut to one paragraph (the homepage carries the rest) and
// the pathway removed from About (it is on the homepage and How we care).

const NEEDS = [
  { title: 'Trauma, neglect or loss', text: 'Children who have had a difficult start and need to feel safe again.' },
  { title: 'Several placement moves', text: 'Children whose previous placements have ended, who need a home that lasts.' },
  { title: 'Emotional and behavioural needs', text: 'Children who find big feelings hard to manage and need calm, consistent adults.' },
  { title: 'Learning and mental health needs', text: 'Moderate learning difficulties, special educational needs and mental health needs.' },
  { title: 'Complex needs', text: 'Children who need a home of their own and one-to-one care, at Cherry Blossom House.' },
  { title: 'Ready for independence', text: 'Young people aged 16 to 17 building the skills to live on their own.' },
];

const PACE = [
  { letter: 'P', title: 'Playfulness', text: 'A light, warm tone and shared fun that help a child feel close to the adults around them, without pressure.' },
  { letter: 'A', title: 'Acceptance', text: 'Accepting a child’s feelings and who they are, without judgement, while still setting clear and kind limits on behaviour.' },
  { letter: 'C', title: 'Curiosity', text: 'Wondering what might sit behind a behaviour, such as “I wonder if today felt hard?”, before reaching for consequences.' },
  { letter: 'E', title: 'Empathy', text: 'Staying alongside a child in difficult feelings, so they know they do not have to manage them on their own.' },
];

const CYCLE = [
  { title: 'Understand', text: 'A psychological formulation for each child: what has happened to them, and what they need from the adults around them.' },
  { title: 'Plan', text: 'Placement and behaviour support plans reviewed with that understanding, so the team knows how to respond.' },
  { title: 'Support the team', text: 'Reflective practice, debriefs after incidents, and training in trauma, attachment, regulation and neurodiversity.' },
  { title: 'Review', text: 'Every child’s progress reviewed, and the plan changed when the child does.' },
];

const STRIP = [
  { src: '/images/homes/the-hollies/photo-blurred-8569.webp', alt: 'The Hollies and its large back garden', cap: 'The Hollies, Rugeley' },
  { src: '/images/homes/cherry-blossom-house/photo-a56c73.webp', alt: 'Open-plan living and dining room at Cherry Blossom House', cap: 'Cherry Blossom House, Cannock' },
  { src: '/images/homes/the-willows/photo-8848.webp', alt: 'Lounge at The Willows with doors to the garden', cap: 'The Willows, Stafford' },
  { src: '/images/homes/poppy-house/dressed-family-room.webp', alt: 'Family room at Poppy House, shown furnished', cap: 'Poppy House, Stafford (shown furnished)' },
];

const VALUES = [
  { icon: 'child', title: 'More than their difficulties', text: 'We see the whole child: their interests, strengths and hopes, not only the reasons they came into care.' },
  { icon: 'book', title: 'Education matters', text: 'Every child has the right to an education, and we help each one attend, settle and make progress.' },
  { icon: 'star', title: 'Good role models', text: 'Our teams show children what healthy routines, respect and kindness look like, every day.' },
  { icon: 'key', title: 'Skills for life', text: 'From cooking a meal to managing money, we help young people build the skills they will need as adults.' },
  { icon: 'speech', title: 'A voice that counts', text: 'Children help shape how their home is run, know their rights and know how to raise a concern.' },
  { icon: 'heart', title: 'Family and belonging', text: 'We help children stay in touch with the people who matter to them, in line with their care plan.' },
];

// Roles only (no names). From data room 5.2 Service Models and 5.1 Clinical
// Model. Hours, costs and the clinical provider's name are not shown.
const ROLES = [
  { icon: 'home', title: 'A team for every home', text: 'Each children’s home is led by its own Registered Manager and Deputy Manager, with a permanent care team who get to know every child.' },
  { icon: 'mind', title: 'Clinical psychology', text: 'A qualified clinical psychologist works with each children’s home team every month, on reflective practice and every child’s plans.' },
  { icon: 'steps', title: '16+ service management', text: 'Our supported accommodation has its own Service Manager, so young people aged 16 to 17 get support built for their stage.' },
  { icon: 'shield', title: 'Senior oversight', text: 'Our Responsible Individual and operations team oversee care quality, safeguarding and placements across every home, and our link with Ofsted.' },
];


export default function AboutPage() {
  return (
    <>
      <section className="ab-hero">
        <div className="wrap ab-hero-grid">
          <div>
            <p className="kicker hero-kicker">About us</p>
            <h1>Small homes, built around each child</h1>
            <p className="ab-lead">
              Harmony cares for children and young people who cannot live with their families. We run small therapeutic
              children’s homes, solo homes for children who need one-to-one care, and 16+ supported accommodation, all in{' '}
              {SITE.region}.
            </p>
            <p className="ab-lead">
              Our homes are small on purpose. With no more than three children in a shared home, our teams have the time
              to understand each child and help them feel safe enough to move forward.
            </p>
          </div>
          {/* Sam, 17 Dec 2026: warmer AI images, labelled, in place of empty rooms
              (the same rooms at The Willows). */}
          <div className="ab-hero-photo">
            <Photo
              src={AI_PHOTOS['willows-board-game'].src}
              alt="Illustration: a member of staff and two children playing a board game in the lounge at The Willows"
              sizes="(max-width: 900px) 100vw, 45vw"
              priority
            />
            <span className="ai-badge">{AI_NOTE}</span>
          </div>
        </div>
        <div className="wrap">
          <ul className="ab-facts" aria-label="Harmony at a glance">
            <li>
              <span className="ab-fact-big">1 to 3</span>
              <span>children in each children’s home, from solo homes to shared homes of three</span>
            </li>
            <li>
              <span className="ab-fact-big">6 to 17</span>
              <span>ages in our children’s homes</span>
            </li>
            <li>
              <span className="ab-fact-big">16 to 17</span>
              <span>ages in our supported accommodation</span>
            </li>
            <li>
              <span className="ab-fact-big">Monthly</span>
              <span>clinical psychology input in every children’s home</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="who-title">
        <div className="wrap">
          <div className="ab-who-head">
            <div>
              <h2 id="who-title">
                <span className="oc-tag oc-tag-dark oc-tag-stack">Who we care for</span>
                Children who need someone to stay
              </h2>
              <p>
                Most of the children and young people we look after have had a difficult start in life, and many come to
                us after other placements have ended. We take care over who lives together, and we only offer a place
                when it is right for the child and for the children already living in the home.
              </p>
              <Link href="/referrals" className="text-link">
                How referrals work
              </Link>
            </div>
            <aside className="ab-callout">
              <span className="ab-callout-big">3</span>
              <span className="ab-callout-label">children at most in a shared home</span>
              <p>
                Small on purpose, so our teams have the time to really know each child and help them feel safe enough to
                move forward. We offer medium and long-term homes, and plan for moving on from the start.
              </p>
            </aside>
          </div>
          <ul className="ab-need-cards">
            {NEEDS.map((n) => (
              <li key={n.title}>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sam, 5 Dec 2026: break up the text with real homes. */}
      <section className="ab-strip" aria-label="Inside our homes">
        <div className="wrap">
          <ul className="ab-photos">
            {STRIP.map((p) => (
              <li key={p.src}>
                <Photo src={p.src} alt={p.alt} sizes="(max-width: 600px) 50vw, 25vw" />
                <span>{p.cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our story and leadership: from Nusrat and Lyndsay's version (16 Dec
          2026). Sam: happy to name the directors. Each director's agreement to
          their bio is to be confirmed. No headshots yet, so initials. */}
      <section className="section section-tint" aria-labelledby="story-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="story-title">
              <span className="oc-tag oc-tag-dark">Our story</span> A family business, since {SITE.founded}
            </h2>
            <p>
              Harmony was founded in {SITE.founded}. We have grown carefully since, opening a new home only when we have
              the right people to run it, and today we care for children placed by councils across England. We are still
              independent, run from our office in Stafford, and guided by the belief we started with.
            </p>
          </div>
          <h3 className="ab-sub" id="leaders-title">Our leadership</h3>
          <div className="people-grid" role="list" aria-labelledby="leaders-title">
            {PEOPLE.filter((p) => p.group === 'leadership').map((p) => (
              <div role="listitem" key={p.id}>
                <PersonCard person={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sam, 16 Dec 2026: Nusrat and Lyndsay's model of care section and ring
          diagram are better here. Their four PACE cards stay on How we care
          only, so the pages do not repeat. Clinical provider not named. */}
      <section className="section" aria-labelledby="model-title">
        <div className="wrap ab-model2">
          <div>
            <h2 id="model-title">
              <span className="oc-tag oc-tag-dark oc-tag-stack">Our model of care</span>
              Therapeutic, trauma-informed and led by PACE
            </h2>
            <p>
              Most children and young people who come to us have lived through trauma, loss and several moves. Our model
              of care brings three ideas together so they work as one: we understand each child through a
              trauma-informed lens, we make everyday life in the home therapeutic, and we use PACE in every interaction.
            </p>
            <p>
              <strong>Trauma-informed.</strong> We start from what has happened to a child, not what is wrong with them.
              Behaviour is communication, so our teams look past it to the fear, hurt or need underneath, and respond with
              calm and consistency rather than blame.
            </p>
            <p>
              <strong>Therapeutic.</strong> Healing does not only happen in a therapy room. Predictable routines, shared
              meals, bedtimes, school runs and a small team who stay all help a child feel safe enough to settle and grow.
              In our children’s homes, our clinical psychology service shapes each child’s plan.
            </p>
            <p>
              <strong>PACE.</strong> Developed by clinical psychologist Dan Hughes, PACE stands for Playfulness,
              Acceptance, Curiosity and Empathy. It is a way of being with a child rather than a technique, and it builds
              the trust and sense of safety that everything else depends on.
            </p>
          </div>
          <ModelDiagram />
        </div>
        {/* How we care removed (Sam, 16 Dec 2026, as Nusrat's version): the four
            PACE cards and the monthly clinical cycle moved here. */}
        <div className="wrap">
          <ul className="hw-pace ab-pace">
            {PACE.map((p) => (
              <li key={p.letter}>
                <span className="hw-pace-letter" aria-hidden="true">{p.letter}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
        {/* Sam, 16 Dec 2026: Nusrat and Lyndsay's clinical service wording kept
            as a panel, without naming the provider. Its "specialist assessment
            and therapy" goes further than data room 5.1; on the list to confirm. */}
        <div className="wrap">
          <div className="cs-panel" aria-labelledby="cs-title">
            <div className="cs-head">
              <h3 id="cs-title">
                <span className="oc-tag oc-tag-dark oc-tag-stack">Our clinical service</span>
                Clinical support for our children’s homes
              </h3>
              <p>
                An independent specialist psychology practice whose multidisciplinary team brings together clinical,
                educational and counselling psychologists with occupational, speech and language, play and art
                therapists.
              </p>
            </div>
            <ul className="cs-points">
              <li>
                <strong>For our teams</strong>
                <span>Regular consultation, professional supervision and reflective practice, so staff understand what lies behind a child’s behaviour and respond in a trauma-informed way.</span>
              </li>
              <li>
                <strong>For each child</strong>
                <span>Where a child needs more, specialist assessment and therapy, including trauma and attachment work, play therapy and occupational therapy for sensory needs.</span>
              </li>
              <li>
                <strong>For the professionals around them</strong>
                <span>Independent reports and recommendations that inform care plans, education and reviews.</span>
              </li>
            </ul>
            <div className="cs-cycle">
              <h4>Every month, in every children’s home</h4>
              <ol className="rf-strip">
                {CYCLE.map((c, i) => (
                  <li key={c.title}>
                    <span className="rf-strip-num" aria-hidden="true">{i + 1}</span>
                    <h5>{c.title}</h5>
                    <p>{c.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Sam, 16 Dec 2026: keep icons but redesign; icons moved to the top right
          of each card to save space. */}
      <section className="section section-tint" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="values-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">What we believe</span> The things that guide every home
            </h2>
          </div>
          <ul className="bv-grid">
            {VALUES.map((v, i) => (
              <li key={v.title} className="bv-card">
                <div className="bv-top">
                  <h3>{v.title}</h3>
                  <span className={i % 2 ? 'bv-icon bv-icon-lilac' : 'bv-icon'} aria-hidden="true">
                    <Icon name={v.icon} />
                  </span>
                </div>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sam, 16 Dec 2026: same card design as What we believe for the next two
          sections. */}
      <section className="section" aria-labelledby="org-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="org-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">How we are organised</span> Every home has its own team
            </h2>
            <p>
              Each team is backed by clinical and senior support, so no home works alone.
            </p>
          </div>
          <div className="org-split">
          <figure className="org-photo">
            <div className="ai-wrap">
              <Photo
                src={AI_PHOTOS['willows-painting'].src}
                alt="Illustration: a member of staff and a child painting plant pots at the dining table at The Willows"
                sizes="(max-width: 900px) 100vw, 40vw"
              />
              <span className="ai-badge">{AI_NOTE}</span>
            </div>
            <figcaption>The dining table at The Willows, where most of the day happens</figcaption>
          </figure>
          <ul className="bv-grid bv-grid-2">
            {ROLES.map((r, i) => (
              <li key={r.title} className="bv-card">
                <div className="bv-top">
                  <h3>{r.title}</h3>
                  <span className={i % 2 ? 'bv-icon bv-icon-lilac' : 'bv-icon'} aria-hidden="true">
                    <Icon name={r.icon} />
                  </span>
                </div>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
          </div>
        </div>
      </section>

      {/* Sam, 16 Dec 2026: registration as one slim line; the company number and
          registered office are in the footer. */}
      <section className="ab-reg-line" aria-labelledby="reg-title">
        <div className="wrap ab-reg-line-inner">
          <span className="bv-icon" aria-hidden="true">
            <Icon name="shield" />
          </span>
          <p>
            <strong id="reg-title">Registered and inspected by Ofsted.</strong> Each children’s home is registered under the
            Children’s Homes (England) Regulations 2015, and our 16+ supported accommodation is registered as one service.{' '}
            <Link href="/documents">Ofsted reports</Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
