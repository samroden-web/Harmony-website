import Link from 'next/link';
import { notFound } from 'next/navigation';
import Photo from '@/components/Photo';
import OfstedStatus from '@/components/OfstedStatus';
import Quote from '@/components/Quote';
import HomeGallery from '@/components/HomeGallery';
import FloorPlans from '@/components/FloorPlans';
import { HOMES } from '@/data/homes';
import { QUOTES } from '@/data/quotes';
import { CONTACT } from '@/data/site';
import TrustBand from '@/components/TrustBand';
import Stories from '@/components/Stories';
import { PHOTO_PLAN, photoBy } from '@/data/photo-plan';
import { AI_NOTE } from '@/data/ai-photos';
import { glanceIcon } from '@/lib/glance-icon';
import Icon from '@/components/Icon';
import PageJump from '@/components/PageJump';
import HomeLife from '@/components/HomeLife';
import { HOME_LIFE } from '@/data/home-life';
import ProQuotes from '@/components/ProQuotes';
import fs from 'node:fs';
import path from 'node:path';

// Home page layout follows Alex's commissioner pages (Dec 2026): hero, at a
// glance, about and key features, gallery, floor plans, who it is for, where
// it is, then the referral call to action.
// 16 Dec 2026: hybrid with Nusrat and Lyndsay's version: their manager note,
// young people's stories (or illustrations for new homes), councils and
// frameworks, and a fact sheet download, added to our gallery, plans and tour.
// Later on 16 Dec, Sam agreed: five chosen photos with "See all photos", floor
// plans folded away, a "Medium to long-term" chip, Ofsted as its own section,
// their yellow referral box and other homes as photo cards.

export const dynamicParams = false;
export function generateStaticParams() {
  return HOMES.map((h) => ({ slug: h.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const home = HOMES.find((h) => h.slug === slug);
  if (!home) return {};
  return {
    title: `${home.name}, ${home.town}`,
    description: `${home.name}: ${home.serviceLabel.toLowerCase()} in ${home.town}, ${home.county}, for ${home.placesLabel.toLowerCase()} aged ${home.ages}. Photos, floor plans and how to make a referral.`,
  };
}

export default async function HomeDetail({ params }) {
  const { slug } = await params;
  const home = HOMES.find((h) => h.slug === slug);
  if (!home) notFound();
  const quote = QUOTES.find((q) => q.home === home.slug);
  const others = HOMES.filter((h) => h.slug !== home.slug);
  const factsheet = `/factsheets/${home.slug}.pdf`;
  const hasFactsheet = fs.existsSync(path.join(process.cwd(), 'public', factsheet));
  // Sam, 16 Dec 2026: use the spare photos (not in the gallery preview) through
  // the page so it is not so text heavy.
  // Photos placed through the page are chosen by hand per home (data/photo-plan.js).
  const plan = PHOTO_PLAN[home.slug] || {};
  const side = (plan.side || []).map((r) => photoBy(home, r)).filter(Boolean);
  const aboutPhoto = photoBy(home, plan.about);
  const mgrPhoto = photoBy(home, plan.mgr);
  const whoPhoto = photoBy(home, plan.who);
  const areaPhoto = photoBy(home, plan.area);
  const preview = (plan.preview || []).map((r) => photoBy(home, r)).filter(Boolean);
  const jump = [
    { id: 'gallery', label: 'Photos' },
    home.floors.length > 0 && { id: 'plans', label: 'Floor plans' },
    { id: 'who', label: 'Who it’s for' },
    // Sam, 17 Dec 2026: no example outcomes on homes that are not open yet;
    // only real stories show. The illustrations stay in data/homes.js unused.
    home.stories && { id: 'stories', label: 'Stories' },
    HOME_LIFE[home.slug] && { id: 'life', label: 'Everyday life' },
    { id: 'area', label: 'Location' },
    { id: 'ofsted', label: 'Ofsted' },
    { id: 'refer', label: 'Make a referral' },
  ].filter(Boolean);

  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero-grid">
          <div>
            <p className="kicker">
              <Link href="/our-homes">Our homes</Link> · {home.serviceLabel} · {home.town}
            </p>
            <h1>{home.name}</h1>
            <p className="home-hero-summary">{home.summary}</p>
            <ul className="chip-list" aria-label="Key facts">
              <li>Ages {home.ages}</li>
              <li>{home.placesLabel}</li>
              {home.service !== 'supported-accommodation' && !home.opening && home.places > 1 && <li>Medium to long-term</li>}
              {home.ofsted.tone === 'good' && <li>Rated {home.ofsted.grade} by Ofsted</li>}
              {home.solo && <li>{home.places === 1 ? 'Solo placement' : 'Solo placements considered'}</li>}
              {home.opening && <li>{home.openingNote || 'Opening soon: Ofsted registration in progress'}</li>}
            </ul>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#refer">
                Discuss a placement
              </a>
              {home.tour && (
                <a className="btn btn-secondary" href={home.tour} target="_blank" rel="noopener">
                  Take the 360° tour<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              )}
              {hasFactsheet && (
                <a className="btn btn-ghost" href={factsheet} download>
                  Fact sheet (PDF)
                </a>
              )}
            </div>
          </div>
          <div className={side.length === 2 ? 'hm-collage' : 'home-hero-photo'}>
            <a href="#gallery" className="hm-collage-main" aria-label={`${home.tour ? '360° tour available. ' : ''}See the photos of ${home.name}`}>
              <Photo src={home.hero.src} alt={home.hero.alt} sizes="(max-width: 900px) 100vw, 34vw" priority />
              {home.tour && <span className="hm-badge hm-badge-tour">360° tour available</span>}
            </a>
            {side.length === 2 &&
              side.map((p, i) => (
                <a key={p.src} href="#gallery" className={`hm-collage-side hm-collage-side-${i + 1}`} aria-label={i === 1 ? `See all ${home.photos.length} photos of ${home.name}` : `See the photos of ${home.name}`}>
                  <Photo src={p.src} alt={p.cap} sizes="(max-width: 900px) 50vw, 17vw" />
                  {i === 1 && <span className="hm-badge hm-badge-count">See all {home.photos.length} photos</span>}
                </a>
              ))}
          </div>
        </div>
      </section>

      <PageJump items={jump} />

      {/* Sam, 16 Dec 2026: home pages redesigned. Titles inline with their labels,
          boxes and ticks in Nusrat and Lyndsay's lighter style, and spare photos
          used through the page. */}
      <section className="section hm-glance-sec" aria-labelledby="glance-title">
        <div className="wrap">
          <h2 id="glance-title" className="hm-glance-title">
            At a glance
          </h2>
          <ul className="glance hm-glance">
            {home.glance.map((g) => (
              <li key={g.label} className="glance-tile">
                <span className="hm-glance-icon" aria-hidden="true">
                  <Icon name={glanceIcon(g)} size={22} />
                </span>
                <span className="glance-big">{g.big}</span>
                <span className="glance-label">{g.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="about-title">
        <div className="wrap">
          <div className={aboutPhoto ? 'hm-split' : ''}>
            <div className="prose-block">
              <h2 id="about-title" className="bv-title">
                <span className="oc-tag oc-tag-dark">The home</span> {home.aboutTitle}
              </h2>
              {home.about.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
            {aboutPhoto && (
              <figure className="hm-photo">
                {aboutPhoto.ai ? (
                  <div className="ai-wrap">
                    <Photo src={aboutPhoto.src} alt={aboutPhoto.cap} sizes="(max-width: 900px) 100vw, 45vw" />
                    <span className="ai-badge">{AI_NOTE}</span>
                  </div>
                ) : (
                  <Photo src={aboutPhoto.src} alt={aboutPhoto.cap} sizes="(max-width: 900px) 100vw, 45vw" />
                )}
                <figcaption>{aboutPhoto.cap}</figcaption>
              </figure>
            )}
          </div>
          <div className="hm-features">
            <h3>Key features</h3>
            <ul className="tick-list hm-tick-2">
              {home.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="gallery" aria-labelledby="gallery-title">
        <div className="wrap">
          <h2 id="gallery-title" className="bv-title">
            <span className="oc-tag oc-tag-dark">Photos</span> Take a look inside
          </h2>
          <HomeGallery photos={home.photos} homeName={home.name} preview={preview} />
          {home.photosNote && <p className="small hg-note">{home.photosNote}</p>}
        </div>
      </section>

      {home.floors.length > 0 && (
      <section className="section section-tight" id="plans" aria-labelledby="plans-title">
        <div className="wrap">
          {/* 16 Dec 2026: plans folded away by default so the page stays short
              and warm (Nusrat), but kept for professionals who want them. */}
          <details className="plans-fold">
            <summary>
              <span className="plans-thumb" aria-hidden="true">
                <img src={home.floors[0].img.src} alt="" width="120" height="80" loading="lazy" />
              </span>
              <span className="plans-fold-text">
                <span id="plans-title" className="plans-fold-title">Floor plans</span>
                <span className="plans-fold-hint">
                  {home.floors.length} {home.floors.length === 1 ? 'floor' : 'floors'}: {home.floors.map((f) => f.name).join(', ')}
                </span>
              </span>
              <span className="plans-fold-open">View plans</span>
            </summary>
            {home.floors.some((f) => f.rooms) && <p>Choose a floor, then a room, to find out more and see its photos.</p>}
            <FloorPlans floors={home.floors} photos={home.photos} homeName={home.name} />
            <p className="small">{home.floorsNote}</p>
          </details>
        </div>
      </section>
      )}

      {home.managerNote && (
        <section className="section section-tint" aria-labelledby="mgr-title">
          <div className={mgrPhoto ? 'wrap hm-mgr hm-mgr-photo' : 'wrap hm-mgr'}>

            <figure className="mgr hm-mgr-card">
              <div>
                <h2 id="mgr-title" className="bv-title hm-mgr-title">
                  {home.managerNote.photo ? (
                    <img className="mgr-initial mgr-photo" src={home.managerNote.photo} alt="" width="72" height="72" />
                  ) : (
                    <span className="mgr-initial" aria-hidden="true">
                      {home.managerNote.name[0]}
                    </span>
                  )}
                  <span>
                    <span className="oc-tag oc-tag-dark oc-tag-stack">Meet the manager</span>
                    {home.managerNote.name}, {home.managerNote.role.replace(/, .*$/, '')}
                  </span>
                </h2>
                <blockquote className="mgr-text">
                  {home.managerNote.text.map((p) => (
                    <p key={p.slice(0, 30)}>{p}</p>
                  ))}
                </blockquote>
              </div>
            </figure>
            {mgrPhoto && (
              <figure className="hm-photo hm-photo-tall">
                {mgrPhoto.ai ? (
                  <div className="ai-wrap">
                    <Photo src={mgrPhoto.src} alt={mgrPhoto.cap} sizes="(max-width: 900px) 100vw, 40vw" />
                    <span className="ai-badge">{AI_NOTE}</span>
                  </div>
                ) : (
                  <Photo src={mgrPhoto.src} alt={mgrPhoto.cap} sizes="(max-width: 900px) 100vw, 40vw" />
                )}
                <figcaption>{mgrPhoto.cap}</figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      <section className="section" id="who" aria-labelledby="who-title">
        <div className="wrap">
          <h2 id="who-title" className="bv-title">
            <span className="oc-tag oc-tag-dark">Placements</span> Who {home.name} is for
          </h2>
          <div className={whoPhoto ? 'hm-who hm-who-photo' : 'hm-who'}>
            {whoPhoto && (
              <figure className="hm-photo">
                {whoPhoto.ai ? (
                  <div className="ai-wrap">
                    <Photo src={whoPhoto.src} alt={whoPhoto.cap} sizes="(max-width: 900px) 100vw, 33vw" />
                    <span className="ai-badge">{AI_NOTE}</span>
                  </div>
                ) : (
                  <Photo src={whoPhoto.src} alt={whoPhoto.cap} sizes="(max-width: 900px) 100vw, 33vw" />
                )}
                <figcaption>{whoPhoto.cap}</figcaption>
              </figure>
            )}
            <div className="who-card">
              <ul className="tick-list">
                {home.whoFor.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="who-card">
              <h3>How placements work</h3>
              <p>
                Every placement plan is agreed in full with the placing authority, and every{' '}
                {home.service === 'supported-accommodation' ? 'young person' : 'child'} has a key worker. Before we offer a
                place, we think carefully about the{' '}
                {home.places > 1 ? `mix of ${home.service === 'supported-accommodation' ? 'young people' : 'children'} already living there` : 'young person’s needs and the support around them'}, so
                that everyone can feel safe and settled.
              </p>
              {home.soloText && <p>{home.soloText}</p>}
              <Link href="/about#model-title" className="text-link">
                Our model of care
              </Link>
            </div>
          </div>
        </div>
      </section>

      {home.stories && <Stories stories={home.stories} />}

      <HomeLife home={home} />

      <ProQuotes home={home} />

      {home.safeguards && (
        <section className="section" aria-labelledby="safe-title">
          <div className="wrap">
            <h2 id="safe-title">Safeguards and support</h2>
            <ul className="card-grid card-grid-2">
              {home.safeguards.map((s) => (
                <li key={s.title} className="card">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section" id="area" aria-labelledby="area-title">
        <div className="wrap">
          <h2 id="area-title" className="bv-title">
            <span className="oc-tag oc-tag-dark">Location</span> {home.area.title}
          </h2>
          <div className="hm-area">
            <div>
              <p>{home.area.text}</p>
              <ul className="tick-list">
                {home.area.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p className="small">To protect the privacy of the young people who live here, the full address is shared with placing authorities on referral.</p>
            </div>
            {areaPhoto && (
              <figure className="hm-photo">
                {areaPhoto.ai ? (
                  <div className="ai-wrap">
                    <Photo src={areaPhoto.src} alt={areaPhoto.cap} sizes="(max-width: 900px) 100vw, 33vw" />
                    <span className="ai-badge">{AI_NOTE}</span>
                  </div>
                ) : (
                  <Photo src={areaPhoto.src} alt={areaPhoto.cap} sizes="(max-width: 900px) 100vw, 33vw" />
                )}
                <figcaption>{areaPhoto.cap}</figcaption>
              </figure>
            )}
            {quote && <Quote id={quote.id} />}
          </div>
        </div>
      </section>

      {/* 16 Dec 2026: Ofsted as its own section after location, as Nusrat and
          Lyndsay's version, so the grade has room to be explained. */}
      <section className="section section-tint" id="ofsted" aria-labelledby="ofsted-title">
        <div className="wrap ofsted-home">
          <div>
            <h2 id="ofsted-title" className="bv-title">
              <span className="oc-tag oc-tag-dark oc-tag-stack">Ofsted</span> {home.ofsted.urn ? 'What inspectors said' : 'Registration with Ofsted'}
            </h2>
            {home.ofsted.urn && <p className="small">Ofsted reference (URN): {home.ofsted.urn}</p>}
          </div>
          <div className="ofsted-home-card">
            <OfstedStatus home={home} />
          </div>
        </div>
      </section>

      <TrustBand />

      {/* Referral box as Nusrat and Lyndsay's version (16 Dec 2026). */}
      <section className="refer-box-band" id="refer" aria-labelledby="refer-title">
        <div className="wrap refer-box-grid">
          <div>
            <h2 id="refer-title">Considering {home.name} for a young person?</h2>
            <p>
              Our referrals team will talk you through current availability, matching and the support package we can offer.
              {home.solo && ' Ask for our Responsible Individual if you would like to talk through a complex or solo referral.'}
            </p>
          </div>
          <div className="refer-box">
            <p className="refer-box-kicker">Referrals team</p>
            <a className="refer-box-phone" href={`tel:${CONTACT.referrals.tel}`}>
              {CONTACT.referrals.phone}
            </a>
            <a className="refer-box-email" href={`mailto:${CONTACT.referrals.email}`}>
              {CONTACT.referrals.email}
            </a>
            <Link className="btn btn-secondary" href="/referrals#refer-form">
              Make a referral online
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="others-title">
        <div className="wrap">
          <h2 id="others-title" className="glance-title">
            Our other homes
          </h2>
          <ul className="other-cards">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/our-homes/${o.slug}`} className="other-card">
                  <Photo src={o.hero.src} alt="" sizes="(max-width: 600px) 50vw, 20vw" />
                  <span className="other-card-meta">
                    {o.serviceLabel} · {o.town}
                  </span>
                  <span className="other-card-name">{o.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
