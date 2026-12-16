import Link from 'next/link';
import Photo from './Photo';
import OfstedStatus from './OfstedStatus';

// Whole card is one link (InSynch heat map: visitors clicked home names that
// went nowhere). Heading carries the link; the card is made clickable in CSS.
// showOfsted=false on the homepage (Sam, 5 Dec 2026): grades are shown on each
// home page and the Our homes page instead.
// short: the homepage's one-line version (Sam, 16 Dec 2026, from the team's
// version).
export default function HomeCard({ home, headingLevel = 3, showOfsted = true, short = false, withAges = false }) {
  const H = `h${headingLevel}`;
  return (
    <article className="home-card">
      <div className="home-card-media">
        <Photo src={(home.card || home.hero).src} alt="" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 25vw" />
        {home.opening && <span className="home-card-flag">Opening soon</span>}
        {home.solo && !home.opening && <span className="home-card-flag">Solo home</span>}
      </div>
      <div className="home-card-body">
        <p className="home-card-kicker">
          {home.serviceLabel} · {home.town}
        </p>
        <H className="home-card-title">
          <Link href={`/our-homes/${home.slug}`} className="home-card-link">
            {home.name}
          </Link>
        </H>
        {short ? (
          <>
            {withAges && <p className="home-card-meta">Ages {home.ages}</p>}
            <p className="home-card-summary">{home.cardLine}</p>
          </>
        ) : (
          <>
            <p className="home-card-meta">
              Ages {home.ages} · {home.placesLabel}
            </p>
            <p className="home-card-summary">{home.summary}</p>
          </>
        )}
        {showOfsted && <OfstedStatus home={home} compact />}
        <span className="home-card-more" aria-hidden="true">
          See the home
        </span>
      </div>
    </article>
  );
}
