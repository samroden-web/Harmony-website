import Link from 'next/link';
import Photo from '@/components/Photo';
import Pathway from '@/components/Pathway';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import PersonCard from '@/components/PersonCard';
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

const NEEDS = [
  { title: 'Trauma, neglect or loss', text: 'Children who have had a difficult start and need to feel safe again.' },
  { title: 'Several placement moves', text: 'Children whose previous placements have ended, who need a home that lasts.' },
  { title: 'Emotional and behavioural needs', text: 'Children who find big feelings hard to manage and need calm, consistent adults.' },
  { title: 'Learning and mental health needs', text: 'Moderate learning difficulties, special educational needs and mental health needs.' },
  { title: 'Complex needs', text: 'Children who need a home of their own and one-to-one care, at Cherry Blossom House.' },
  { title: 'Ready for independence', text: 'Young people aged 16 to 17 building the skills to live on their own.' },
];

const STRIP = [
  { src: '/images/homes/the-hollies/photo-8569.webp', alt: 'The Hollies and its large back garden', cap: 'The Hollies, Rugeley' },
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
            <p className="kicker">About us</p>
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
          <div className="ab-hero-photo">
            <Photo
              src="/images/homes/the-willows/photo-8848.webp"
              alt="A bright lounge at The Willows with doors to the garden"
              sizes="(max-width: 900px) 100vw, 45vw"
              priority
            />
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
              <p className="kicker">Who we care for</p>
              <h2 id="who-title">Children who need someone to stay</h2>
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

      <section className="section" aria-labelledby="ab-pathway-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">One pathway</p>
            <h2 id="ab-pathway-title">A home for each stage</h2>
            <p>
              Because we have homes at each stage, a child can move on with us as their needs change, to a team who
              already know them, when they are ready and their placing authority agrees.
            </p>
          </div>
          <Pathway />
        </div>
      </section>

      {/* Our story and leadership: from Nusrat and Lyndsay's version (16 Dec
          2026). Sam: happy to name the directors. Each director's agreement to
          their bio is to be confirmed. No headshots yet, so initials. */}
      <section className="section section-tint" aria-labelledby="story-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Our story</p>
            <h2 id="story-title">A family business, since {SITE.founded}</h2>
            <p>
              Richard founded Harmony in {SITE.founded} with his son, Will. The people involved in Harmony bring decades of
              experience in residential children’s homes between them, and too often they had seen children placed in
              large, busy homes, moved on when things got hard, and asked to start again with strangers. They wanted to do
              it differently.
            </p>
            <p>
              So we started small. Our first home was an ordinary family house with a garden, where a handful of children
              could be known properly, by a team who were not going anywhere. That idea still shapes everything we do: no
              more than three children in a children’s home, and the same familiar faces day after day.
            </p>
            <p>
              We have grown carefully since then, opening a new home only when we have the right people to run it.
              Alongside our children’s homes we now have a solo home for children who need one-to-one care, and supported
              accommodation where young people aged 16 to 17 learn the skills for independent life. A clinical psychology
              service works with every children’s home team, so how we care is shaped by what each child needs.
            </p>
            <p>
              Today we care for children placed by local authorities from across England. We are still an independent,
              Staffordshire-based provider, run from our office in Stafford, and still guided by the belief we started
              with.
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

      {/* Sam, 16 Dec 2026: the full model of care and PACE live on How we care;
          About gives a short version and links there, so the pages do not repeat. */}
      <section className="section care-band" aria-labelledby="model-title">
        <div className="wrap ab-model">
          <div>
            <p className="care-kicker">Our model of care</p>
            <h2 id="model-title">Therapeutic, trauma-informed and led by PACE</h2>
            <p className="care-lead">
              We understand each child through a trauma-informed lens, we make everyday life in the home therapeutic, and
              we use PACE (playfulness, acceptance, curiosity and empathy) in every interaction. Clinical psychology
              supports every children’s home team.
            </p>
            <Link href="/how-we-care" className="btn btn-light">
              How we care
            </Link>
          </div>
          <ul className="ab-pace-mini" aria-label="PACE">
            {['Playfulness', 'Acceptance', 'Curiosity', 'Empathy'].map((w) => (
              <li key={w}>
                <span aria-hidden="true">{w[0]}</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="values-title">What we believe</h2>
          </div>
          <ol className="ab-values">
            {VALUES.map((v) => (
              <li key={v.title}>
                <span className="ab-icon">
                  <Icon name={v.icon} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="org-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="org-title">How we are organised</h2>
            <p>
              Every home has its own team, and every team is backed by clinical and senior support.{' '}
              <Link href="/how-we-care">See how we care</Link>.
            </p>
          </div>
          <ul className="ab-roles">
            {ROLES.map((r) => (
              <li key={r.title}>
                <span className="ab-icon">
                  <Icon name={r.icon} />
                </span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="reg-title">
        <div className="wrap ab-reg">
          <h2 id="reg-title">Registration</h2>
          <dl className="ab-reg-list">
            <div>
              <dt>Registered provider</dt>
              <dd>
                {SITE.legalName}, company number {SITE.companyNumber}
              </dd>
            </div>
            <div>
              <dt>Children’s homes</dt>
              <dd>Each registered with Ofsted under the Children’s Homes (England) Regulations 2015</dd>
            </div>
            <div>
              <dt>16+ supported accommodation</dt>
              <dd>Registered with Ofsted as one service, Harmony 16+ Supported Accommodation</dd>
            </div>
            <div>
              <dt>Registered office</dt>
              <dd>{SITE.registeredOffice}</dd>
            </div>
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
