import Link from 'next/link';
import Icon from '@/components/Icon';
import Photo from '@/components/Photo';
import { AI_PHOTOS, AI_NOTE } from '@/data/ai-photos';
import HomeCard from '@/components/HomeCard';
import { getQuote } from '@/data/quotes';
import { PRO_QUOTES } from '@/data/professional-quotes';
import CtaBand from '@/components/CtaBand';
import Pathway from '@/components/Pathway';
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
const SAY = (() => {
  const o = (id, where) => {
    const q = getQuote(id);
    return { id, text: q.text, who: 'Ofsted inspector', where: `${q.source.replace(/^Ofsted /, '').replace(/^./, (c) => c.toUpperCase())}, ${q.date}` };
  };
  // Sam, 17 Dec 2026: the Brook House quote replaces the Hollies social
  // worker's, so the three voices cover three homes and the 16+ service.
  const brook = PRO_QUOTES.find((q) => q.id === 'brook-la');
  const iro = PRO_QUOTES.find((q) => q.id === 'hollies-iro');
  return [
    { id: iro.id, text: iro.text, who: iro.role, where: 'about a young person at The Hollies' },
    { id: brook.id, text: brook.text, who: brook.role, where: 'about young people at Brook House' },
    o('willows-relationships'),
  ];
})();

export default function HomePage() {
  return (
    <>
      {/* 16 Dec 2026, Sam: Nusrat and Lyndsay's hero styling (lavender panel, dark
          gold heading with "since 2017"), less space above the title, and the
          pathway sentence and the "since 2017" line removed (the pathway and
          the council logo band say both further down). */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker hero-kicker">
              Children’s homes in Staffordshire <span className="nowrap">· since {SITE.founded}</span>
            </p>
            <h1>A safe, settled home, and a team who know you well.</h1>
            <p className="hero-lead">
              Harmony runs small therapeutic children’s homes for children aged 6 to 17, solo homes for children who need
              one-to-one care, and supported accommodation for young people aged 16 to 17.
            </p>
            <div className="hero-actions">
              <Link href="/referrals#refer-form" className="btn btn-primary">
                Make a referral online
              </Link>
              <Link href="/our-homes" className="btn btn-secondary">
                See our homes
              </Link>
            </div>
          </div>
          {/* Sam, 17 Dec 2026: AI-generated kickabout at The Hollies replaces the
              stock wellies photo, labelled (see data/ai-photos.js). */}
          <figure className="hero-media">
            <Photo
              src={AI_PHOTOS['hollies-garden-football'].src}
              alt="Illustration: a member of staff and two children playing football in the garden at The Hollies"
              sizes="(max-width: 900px) 100vw, 50vw"
              priority
            />
            <span className="ai-badge">{AI_NOTE}</span>
          </figure>
        </div>
      </section>


      <section className="section" aria-labelledby="story-title">
        <div className="wrap hp-story">
          <div>
            <h2 id="story-title">
              <span className="oc-tag oc-tag-dark oc-tag-stack">Our story</span>
              Started in Staffordshire in {SITE.founded}, with one simple belief
            </h2>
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
            {/* Sam, 16 Dec 2026: route boxes removed (menu, header button and hero
                already cover referrals and careers); this line keeps the families
                page findable. */}
            <p className="hp-families">
              Are you a family member or young person? <Link href="/faqs">Questions families ask us</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Outcomes from Nusrat and Lyndsay's version (16 Dec 2026). Sam: use
          them for now; the evidence behind each figure is to come from them
          before go-live (data/trust.js). */}
      <section className="section oc-band" aria-labelledby="outcomes-title">
        <div className="wrap">
          {/* Sam, 16 Dec 2026: "Outcomes" and the title on one line, and the intro
              as wide as the title, to save two lines. */}
          <div className="oc-head">
            <h2 id="outcomes-title">
              <span className="oc-tag">Outcomes</span> What changes for the children we care for
            </h2>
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
          {/* Sam, 16 Dec 2026: the team's tick-pill style for the Ofsted line, placed
              to the right of the title to save space. */}
          <div className="section-head">
            <div className="hp-homes-title">
              <h2 id="homes-title">Our homes</h2>
              <p className="tick-pill">
                <Icon name="check" />
                We only run Ofsted-registered homes. Every home is registered before a child moves in.
              </p>
            </div>
            <p>
              Six homes across Staffordshire: four children’s homes and two supported accommodation homes for young
              people aged 16 to 17, with a third planned in Burton upon Trent.
            </p>
          </div>
          <div className="hp-group-head">
            <h3>Children’s homes</h3>
            <span>Ages 6 to 17 · {CHILDRENS_HOMES.length} homes</span>
          </div>
          <div className="home-grid home-grid-4">
            {CHILDRENS_HOMES.map((h) => (
              <HomeCard key={h.slug} home={h} showOfsted={false} short />
            ))}
          </div>
          <div className="hp-group-head">
            <h3>Supported accommodation</h3>
            <span>Ages 16 to 17 · {SUPPORTED.length} homes, 1 planned</span>
          </div>
          <div className="home-grid home-grid-4">
            {SUPPORTED.map((h) => (
              <HomeCard key={h.slug} home={h} showOfsted={false} short />
            ))}
            {PLANNED.map((p) => (
              <PlannedCard key={p.key} plan={p} short />
            ))}
          </div>
        </div>
      </section>

      <TrustBand />

      {/* Sam, 16 Dec 2026: pathway kept as our point of difference, slimmed to
          the four stages, with the three short reasons (How we care was removed). */}
      <section className="section" aria-labelledby="pathway-title">
        <div className="wrap">
          <div className="section-head hp-path-head">
            <h2 id="pathway-title">
              <span className="oc-tag oc-tag-dark">One pathway</span> A home for each stage
            </h2>
            <p>
              A child can move on with us as their needs change, to a team who already know them, when they are ready
              and their placing authority agrees.
            </p>
          </div>
          <Pathway />
          {/* How we care removed: the "why it matters" points now sit here. */}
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
              <p>Planned step-downs as needs reduce, with the child’s history and clinical picture moving with them.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* Careers band from Nusrat and Lyndsay's version (16 Dec 2026). */}
      <section className="section care-band" aria-labelledby="careers-title">
        <div className="wrap hp-careers">
          <div>
            <h2 id="careers-title">
              <span className="oc-tag oc-tag-stack">Working with us</span>
              Build a career, not just a job
            </h2>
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

      {/* Sam, 16 Dec 2026: "What others say" replaces the therapeutic and Ofsted
          sections. Independent voices across more than one home, rather than a
          section built on one home's grade. Social worker's quote: consent
          confirmed by Sam (16 Dec 2026). */}
      <section className="section section-tint" aria-labelledby="others-say-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="others-say-title">
              <span className="oc-tag oc-tag-dark">In their words</span> What others say about our homes
            </h2>
          </div>
          <ul className="pro-quotes">
            {SAY.map((q) => (
              <li key={q.id}>
                <figure>
                  <blockquote>
                    <p>{q.text}</p>
                  </blockquote>
                  <figcaption>
                    {q.who}
                    <span>{q.where}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="hp-say-more">
            <Link href="/documents">See where each home stands with Ofsted</Link>
          </p>
        </div>
      </section>

      <CtaBand tone="yellow" />
    </>
  );
}
