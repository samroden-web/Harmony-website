import Link from 'next/link';
import Photo from '@/components/Photo';
import HomeCard from '@/components/HomeCard';
import Quote from '@/components/Quote';
import CtaBand from '@/components/CtaBand';
import Pathway from '@/components/Pathway';
import OfstedAward from '@/components/OfstedAward';
import { CHILDRENS_HOMES, SUPPORTED, PLANNED } from '@/data/homes';
import PlannedCard from '@/components/PlannedCard';
import { CONTACT, SITE } from '@/data/site';
import TrustBand from '@/components/TrustBand';
import { OUTCOMES } from '@/data/trust';

export const metadata = {
  title: { absolute: 'Harmony Childcare Residential Homes | Children’s homes in Staffordshire' },
  description:
    'Therapeutic children’s homes for ages 6 to 17, solo homes and 16+ supported accommodation in Staffordshire: one pathway from more support to independence.',
};

// Hero image: a stock photograph carried over from the old site (children's
// wellies, no faces). Sam (5 Nov 2026): "feel free to use stock images if
// best". Chosen over the old site's smiling-children stock photo because a
// stock child's face on a children's home site can be read as a child in our
// care. Licence to be confirmed with InSynch (tracker).
// 16 Dec 2026, Sam chose a hybrid of ours and Nusrat and Lyndsay's homepage:
// their hero wording, story (shortened to two paragraphs; the full version is
// on About), outcomes intro, homes in two groups and careers band; our route
// boxes, hero Ofsted badge, pathway, therapeutic section and Ofsted section.
// Council logo band: Sam (16 Dec 2026) likes their logo band and wants it on
// the homepage too, after the homes.
export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">Therapeutic children’s homes in Staffordshire</p>
            <h1>A safe, settled home, and a team who know you well.</h1>
            <p className="hero-lead">
              Harmony runs small therapeutic children’s homes for children aged 6 to 17, solo homes for children who need
              one-to-one care, and supported accommodation for young people aged 16 to 17. Because we have a home for each
              stage, a child can move on with us as they grow, rather than starting again somewhere new.
            </p>
            <p className="hero-since">
              Caring for children since {SITE.founded}, placed by local authorities across England.
            </p>
            <div className="hero-actions">
              <Link href="/referrals#refer-form" className="btn btn-primary">
                Make a referral online
              </Link>
              <Link href="/our-homes" className="btn btn-secondary">
                See our homes
              </Link>
            </div>
            <p className="hero-call">
              Placement enquiries: <a href={`tel:${CONTACT.referrals.tel}`}>{CONTACT.referrals.phone}</a>
            </p>
            <OfstedAward label="Latest Ofsted inspection" />
          </div>
          <div className="hero-media">
            <Photo
              src="/images/stock-wellies.webp"
              alt="A row of children in colourful wellies"
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* InSynch audit: different visitors need different routes in. */}
      <section className="section routes" aria-labelledby="routes-title">
        <div className="wrap">
          <h2 id="routes-title" className="visually-hidden">
            Find what you need
          </h2>
          <ul className="route-grid">
            <li className="route">
              <h3>
                <Link href="/referrals">Placing a child</Link>
              </h3>
              <p>How referrals work, what to send us and how we decide whether a home is the right match.</p>
            </li>
            <li className="route">
              <h3>
                <Link href="/faqs">Families and young people</Link>
              </h3>
              <p>What life is like in our homes, staying in touch, school, and how to have your say.</p>
            </li>
            <li className="route">
              <h3>
                <Link href="/careers">Working with us</Link>
              </h3>
              <p>The roles we recruit for, the training we give and how to apply.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className="wrap hp-story">
          <div>
            <p className="kicker">Our story</p>
            <h2 id="story-title">Started in Staffordshire in {SITE.founded}, with one simple belief</h2>
            <p className="hp-story-belief">
              Children who have been let down need a home that feels like a home, and adults who stay.
            </p>
          </div>
          <div>
            <p>
              Harmony began in {SITE.founded}. The people behind it bring decades of experience in residential children’s
              homes, and too often they had seen children placed in large, busy homes, moved on when things got hard, and
              asked to start again with strangers. They wanted to do it differently.
            </p>
            <p>
              So we started small, in an ordinary family house with a garden, where a handful of children could be known
              properly by a team who were not going anywhere. That idea still shapes everything we do: no more than three
              children in a children’s home, and the same familiar faces day after day.
            </p>
            <Link href="/about" className="text-link">
              More about Harmony: our leadership and model of care
            </Link>
          </div>
        </div>
      </section>

      {/* Outcomes from Nusrat and Lyndsay's version (16 Dec 2026). Sam: use
          them for now; the evidence behind each figure is to come from them
          before go-live (data/trust.js). */}
      <section className="section oc-band" aria-labelledby="outcomes-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Outcomes</p>
            <h2 id="outcomes-title">What changes for the children we care for</h2>
            <p>
              We measure our success by the difference a stable home makes. Whatever a young person’s background, we
              offer stability for the longer term: children stay with us, keep learning, and leave ready for adult life.
              Many of our young people have gone on to live successfully on their own, and they know we are still here
              for them.
            </p>
          </div>
          <ul className="oc-grid">
            {OUTCOMES.map((o) => (
              <li key={o.label}>
                <span className="oc-big">
                  {o.big}
                  {o.unit && <small> {o.unit}</small>}
                </span>
                <span className="oc-label">{o.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Homes in two groups, as Nusrat and Lyndsay's version; the planned
          Burton card kept in the supported group (Sam, 16 Dec 2026). No Ofsted
          boxes on the cards (Sam, 5 Dec 2026). */}
      <section className="section section-tint" aria-labelledby="homes-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="homes-title">Our homes</h2>
            <p>
              Six homes across Staffordshire: four children’s homes and two supported accommodation homes for young
              people aged 16 to 17, with a third planned in Burton upon Trent.
            </p>
            <p className="ofsted-promise">We only run Ofsted-registered homes. Every home is registered before a child moves in.</p>
          </div>
          <div className="hp-group-head">
            <h3>Children’s homes</h3>
            <span>Ages 6 to 17 · {CHILDRENS_HOMES.length} homes</span>
          </div>
          <div className="home-grid home-grid-4">
            {CHILDRENS_HOMES.map((h) => (
              <HomeCard key={h.slug} home={h} showOfsted={false} />
            ))}
          </div>
          <div className="hp-group-head">
            <h3>Supported accommodation</h3>
            <span>Ages 16 to 17 · {SUPPORTED.length} homes, 1 planned</span>
          </div>
          <div className="home-grid home-grid-4">
            {SUPPORTED.map((h) => (
              <HomeCard key={h.slug} home={h} showOfsted={false} />
            ))}
            {PLANNED.map((p) => (
              <PlannedCard key={p.key} plan={p} />
            ))}
          </div>
        </div>
      </section>

      <TrustBand />

      {/* Sam, 5 Dec 2026: say up front that we offer a pathway, not just a placement. */}
      <section className="section" aria-labelledby="pathway-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">One pathway</p>
            <h2 id="pathway-title">From more support to independence, with people the child already knows</h2>
            <p>
              Children’s needs change. A child who needs a home to themselves today may be ready to share a home in a
              year, and ready for their own front door a few years after that. We have homes at each stage, so each move
              can be planned, gradual and made with a team who already know the child.
            </p>
          </div>
          <Pathway />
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

      {/* Sam, 5 Dec 2026: make more of the therapeutic model, and design it well.
          Facts from data room 5.1 Clinical & Therapeutic Model (Oct 2026).
          Provider not named; hours, costs and staffing not shown. 16 Dec 2026:
          specialist assessment and therapy added, per Nusrat and Lyndsay's
          version (to confirm, see how-we-care). */}
      <section className="section care-band" aria-labelledby="care-title">
        <div className="wrap">
          <div className="care-head">
            <div>
              <p className="care-kicker">Therapeutic care</p>
              <h2 id="care-title">More than a place to live</h2>
              <p className="care-lead">
                Many of the children we care for have lived through trauma, loss and several moves. Our children’s homes
                work to a trauma-informed, attachment-based model, with a qualified clinical psychologist working
                alongside each team every month. Clinical thinking shapes how each home runs day to day, not just what
                happens in a crisis.
              </p>
            </div>
            <Quote id="hollies-care" />
          </div>
          <ul className="care-grid">
            <li className="care-card">
              <span className="care-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg>
              </span>
              <h3>Understanding each child</h3>
              <ul>
                <li>A psychological formulation for each child</li>
                <li>Clinical review of their placement and behaviour support plans</li>
                <li>Progress reviewed every month</li>
              </ul>
            </li>
            <li className="care-card">
              <span className="care-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28"><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M10 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /></svg>
              </span>
              <h3>Supporting the team</h3>
              <ul>
                <li>Monthly reflective practice, led by the clinical psychologist</li>
                <li>Reflective debriefs after incidents, to understand what the child was communicating</li>
                <li>Training in trauma and attachment, self-harm and emotional regulation, and neurodiversity</li>
              </ul>
            </li>
            <li className="care-card">
              <span className="care-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28"><circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="5" r="2.5" /><circle cx="19" cy="19" r="2.5" /><path d="M7.2 11 16.8 6M7.2 13l9.6 5" /></svg>
              </span>
              <h3>Working with the network</h3>
              <ul>
                <li>Clinical input to education (PEP) meetings and placement planning</li>
                <li>A clinical voice in multi-agency reviews</li>
                <li>Specialist assessment and therapy when a child needs more, or referral to CAMHS</li>
              </ul>
            </li>
          </ul>
          <p className="care-more">
            <Link href="/how-we-care" className="btn btn-light">
              More about how we care
            </Link>
          </p>
        </div>
      </section>

      {/* Sam, 5 Dec 2026: Ofsted logo here, named to The Willows (see
          OfstedAward), and no link to every home's reports for now. */}
      <section className="section" aria-labelledby="ofsted-title">
        <div className="wrap ofsted-feature">
          <div>
            <h2 id="ofsted-title">Inspected by Ofsted</h2>
            <p>
              Our homes are registered and inspected by Ofsted, and Oak House and Cherry Blossom House are going through
              registration now. Here is what inspectors said about The Willows.
            </p>
            <OfstedAward large />
          </div>
          <div className="quote-stack">
            <Quote id="willows-relationships" />
            <Quote id="willows-aspirations" />
          </div>
        </div>
      </section>

      {/* Careers band from Nusrat and Lyndsay's version (16 Dec 2026). */}
      <section className="section care-band" aria-labelledby="careers-title">
        <div className="wrap hp-careers">
          <div>
            <p className="care-kicker">Working with us</p>
            <h2 id="careers-title">Build a career, not just a job</h2>
            <p>
              Caring for children who have had a difficult start in life is demanding work. It is also some of the most
              rewarding work there is.
            </p>
            <p>
              At Harmony you’ll be trained, supported and given room to grow, by a provider that knows this work inside
              out. If you are steady, kind and want to make a lasting difference, we’d love to hear from you.
            </p>
            <p className="hp-careers-actions">
              <Link href="/careers" className="btn btn-primary">
                See current roles
              </Link>
              <span>
                or call <a href={`tel:${CONTACT.careers.tel}`}>{CONTACT.careers.phone}</a>
              </span>
            </p>
          </div>
          <ul className="hp-careers-cards">
            <li>
              <h3>Learn from an experienced provider</h3>
              <p>We have cared for children with complex needs since {SITE.founded}. You’ll work alongside experienced managers and get monthly reflective practice with our clinical psychologist, so you never face the hard days alone.</p>
            </li>
            <li>
              <h3>Training from day one</h3>
              <p>Every new starter gets a full induction, then specialist training in trauma and attachment, self-harm and emotional regulation, and neurodiversity.</p>
            </li>
            <li>
              <h3>Real room to grow</h3>
              <p>We support you through your Level 3 diploma, and Level 5 if you move into management. As we open new homes, we promote from within to senior, deputy and manager roles.</p>
            </li>
            <li>
              <h3>Work that really matters</h3>
              <p>In a small home with a stable team, you build real relationships and see the difference you make: a child settling, back in school, laughing again.</p>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand tone="yellow" />
    </>
  );
}
