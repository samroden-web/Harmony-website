import Link from 'next/link';
import Photo from '@/components/Photo';
import HomeCard from '@/components/HomeCard';
import Quote from '@/components/Quote';
import CtaBand from '@/components/CtaBand';
import Pathway from '@/components/Pathway';
import OfstedAward from '@/components/OfstedAward';
import { HOMES } from '@/data/homes';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: { absolute: 'Harmony Childcare Residential Homes | Children’s homes in Staffordshire' },
  description:
    'Therapeutic children’s homes for ages 8 to 18, solo homes and 16+ supported accommodation in Staffordshire: one pathway from more support to independence.',
};

// Hero image: a stock photograph carried over from the old site (children's
// wellies, no faces). Sam (5 Nov 2026): "feel free to use stock images if
// best". Chosen over the old site's smiling-children stock photo because a
// stock child's face on a children's home site can be read as a child in our
// care. Licence to be confirmed with InSynch (tracker).
export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">Therapeutic children’s homes in Staffordshire</p>
            <h1>A safe, settled home, and a team who know you well.</h1>
            <p className="hero-lead">
              Harmony runs small therapeutic children’s homes for children aged 8 to 18, solo homes for children who need
              one-to-one care, and supported accommodation for young people aged 16 to 18. Because we have a home for each
              stage, a child can move on with us as they grow, rather than starting again somewhere new.
            </p>
            <div className="hero-actions">
              <Link href="/referrals" className="btn btn-primary">
                Make a referral
              </Link>
              <Link href="/our-homes" className="btn btn-secondary">
                See our homes
              </Link>
            </div>
            <p className="hero-call">
              Placement enquiries: <a href={`tel:${CONTACT.referrals.tel}`}>{CONTACT.referrals.phone}</a>
            </p>
            <OfstedAward />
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

      {/* Sam, 5 Dec 2026: say up front that we offer a pathway, not just a placement. */}
      <section className="section section-tint" aria-labelledby="pathway-title">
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

      <section className="section" aria-labelledby="homes-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="homes-title">Our homes</h2>
            <p>Small children’s homes for up to three children, a solo home for one young person with complex needs, and supported accommodation for 16 to 18 year olds, in Stafford, Rugeley and Cannock.</p>
          </div>
          <div className="home-grid">
            {HOMES.map((h) => (
              <HomeCard key={h.slug} home={h} />
            ))}
          </div>
        </div>
      </section>

      {/* Sam, 5 Dec 2026: make more of the therapeutic model. Facts from data room
          5.1 Clinical & Therapeutic Model (Oct 2026). Provider not named; hours,
          costs and staffing not shown. Direct therapy is not claimed: the model
          is clinical input to the team, so direct treatment is by referral. */}
      <section className="section section-tint" aria-labelledby="care-title">
        <div className="wrap split">
          <div>
            <p className="kicker">Therapeutic care</p>
            <h2 id="care-title">More than a place to live</h2>
            <p>
              Many of the children we care for have lived through trauma, loss and several moves. Our children’s homes
              work to a trauma-informed, attachment-based model, with a qualified clinical psychologist working alongside
              each team every month. Clinical thinking shapes how each home runs day to day, not just what happens in a
              crisis.
            </p>
            <ul className="tick-list">
              <li>Monthly reflective practice for every team, led by the clinical psychologist</li>
              <li>A psychological formulation for each child, and clinical review of their placement and behaviour support plans</li>
              <li>Each child’s progress reviewed every month</li>
              <li>Clinical input to education (PEP) meetings, placement planning and multi-agency reviews</li>
              <li>Reflective debriefs after incidents, so the team understands what the child was communicating</li>
              <li>Training in trauma and attachment, self-harm and emotional regulation, and neurodiversity</li>
              <li>Referral to CAMHS and specialist therapy when a child needs direct treatment</li>
            </ul>
            <Link href="/how-we-care" className="text-link">
              More about how we care
            </Link>
          </div>
          <Quote id="hollies-care" />
        </div>
      </section>

      <section className="section" aria-labelledby="ofsted-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ofsted-title">Inspected by Ofsted</h2>
            <p>
              Our homes are registered and inspected by Ofsted, and Oak House and Cherry Blossom House are going through
              registration now. We show each home’s latest result as it stands, with a link to the full reports.
            </p>
          </div>
          <div className="quote-row">
            <Quote id="willows-relationships" />
            <Quote id="willows-aspirations" />
          </div>
          <p className="center">
            <Link href="/documents" className="text-link">
              Ofsted reports for every home
            </Link>
          </p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="careers-title">
        <div className="wrap split split-media">
          <div className="split-photo">
            <Photo src="/images/homes/the-willows/photo-8802.webp" alt="A bright dining area at The Willows" sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
          <div>
            <h2 id="careers-title">Work with us</h2>
            <p>
              We look for people who are steady, kind and reliable, and who want to make a lasting difference to a
              child’s life. We train every new starter, and support you to work towards your Level 3 and, for managers, Level 5 qualifications.
            </p>
            <Link href="/careers" className="btn btn-secondary">
              Careers at Harmony
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
