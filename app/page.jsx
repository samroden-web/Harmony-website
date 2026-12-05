import Link from 'next/link';
import Photo from '@/components/Photo';
import HomeCard from '@/components/HomeCard';
import Quote from '@/components/Quote';
import CtaBand from '@/components/CtaBand';
import { HOMES } from '@/data/homes';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: { absolute: 'Harmony Childcare Residential Homes | Children’s homes in Staffordshire' },
  description:
    'Small children’s homes for ages 8 to 18, a solo home, and 16+ supported accommodation in Stafford, Rugeley and Cannock. Talk to our referrals team.',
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
            <p className="kicker">Children’s homes in Staffordshire</p>
            <h1>A safe, settled home, and a team who know you well.</h1>
            <p className="hero-lead">
              Harmony runs small children’s homes for up to three children aged 8 to 18, and supported accommodation for
              young people aged 16 to 18. We work with local authorities to give each child a stable home, a team that
              knows them well, and the chance to move forward.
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

      <section className="section section-tint" aria-labelledby="care-title">
        <div className="wrap split">
          <div>
            <h2 id="care-title">How we care</h2>
            <p>
              Many of the children we care for have had a difficult start and several moves. What helps most is a calm
              home, clear routines, and adults who are consistent. Our homes are small on purpose, so every child is known well.
            </p>
            <ul className="tick-list">
              <li>A key worker for every child, and a care plan built around them</li>
              <li>A trauma-informed approach, with regular input from a clinical psychologist</li>
              <li>School, health and family time planned in from day one</li>
              <li>Children’s views heard in how their home is run</li>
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
              Each of our homes is registered with Ofsted. We show each home’s latest result as it stands, with a link to
              the full reports.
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
