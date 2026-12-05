import Link from 'next/link';
import Photo from '@/components/Photo';
import Pathway from '@/components/Pathway';
import CtaBand from '@/components/CtaBand';
import Icon from '@/components/Icon';
import { SITE } from '@/data/site';

export const metadata = {
  title: 'About us',
  description:
    'Harmony runs therapeutic children’s homes, solo homes and 16+ supported accommodation in Staffordshire. Who we care for, what we believe and how we are organised.',
};

// Rebuilt 5 Dec 2026 (Sam: too much blank space, little design; bring in the
// homepage content; drop named staff if other providers do not name them).
//
// Named staff removed. Checked 5 Dec 2026: Amegreen, Heart & Home and Stepping
// Stones name only founders or directors, never managers or care staff. Roles
// are described instead. data/people.js is kept, unused, in case Sam wants
// named directors back later. Registered Managers' names are also no longer
// shown on the home pages (they are in each home's Ofsted report).
//
// This page is the "who we are" page; practice detail stays on How we care, so
// the two do not repeat each other or the homepage word for word.

const NEEDS = [
  'Children who have experienced trauma, neglect or loss',
  'Children who have had several placement moves or breakdowns',
  'Emotional and behavioural needs, and difficulty managing feelings',
  'Some children with learning needs',
  'Complex needs that call for a solo home and one-to-one care',
  'Young people aged 16 to 18 getting ready to live independently',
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
  { icon: 'star', title: 'Good role models', text: 'Our staff show children what healthy routines, respect and kindness look like, every day.' },
  { icon: 'key', title: 'Skills for life', text: 'From cooking a meal to managing money, we help young people build the skills they will need as adults.' },
  { icon: 'speech', title: 'A voice that counts', text: 'Children help shape how their home is run, know their rights and know how to raise a concern.' },
  { icon: 'heart', title: 'Family and belonging', text: 'We help children stay in touch with the people who matter to them, in line with their care plan.' },
];

// Roles only (no names). From data room 5.2 Service Models and 5.1 Clinical
// Model. Hours, costs and the clinical provider's name are not shown.
const ROLES = [
  { icon: 'home', title: 'A team for every home', text: 'Each children’s home is led by its own Registered Manager and Deputy Manager, with a permanent care team who get to know every child.' },
  { icon: 'mind', title: 'Clinical psychology', text: 'A qualified clinical psychologist works with each children’s home team every month, on reflective practice and every child’s plans.' },
  { icon: 'steps', title: '16+ service managers', text: 'Our supported accommodation has its own service managers, so young people aged 16 to 18 get support built for their stage.' },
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
              Our homes are small on purpose. With no more than three children in a shared home, staff have the time to
              understand each child and help them feel safe enough to move forward.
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
              <span className="ab-fact-big">8 to 18</span>
              <span>ages in our children’s homes</span>
            </li>
            <li>
              <span className="ab-fact-big">16+</span>
              <span>supported accommodation for care leavers</span>
            </li>
            <li>
              <span className="ab-fact-big">Monthly</span>
              <span>clinical psychology input in every children’s home</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="who-title">
        <div className="wrap ab-split">
          <div>
            <h2 id="who-title">Who we care for</h2>
            <p>
              Most of the children we look after have had a difficult start in life. Many come to us after other
              placements have broken down. We take care over who lives together, and we only offer a place when we believe
              it is right for the child and for the children already living in the home.
            </p>
            <p>
              We offer medium and long-term homes, and we plan for moving on from the start.
            </p>
            <Link href="/referrals" className="text-link">
              How referrals work
            </Link>
          </div>
          <ul className="ab-needs">
            {NEEDS.map((n) => (
              <li key={n}>{n}</li>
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

      <section className="section ab-values-band" aria-labelledby="values-title">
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
