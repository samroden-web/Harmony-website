import Link from 'next/link';
import HomesBrowser from '@/components/HomesBrowser';
import CtaBand from '@/components/CtaBand';
import { HOMES, CHILDRENS_HOMES, SUPPORTED, PLANNED } from '@/data/homes';

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six'];
const TOWNS = [...new Set(HOMES.map((h) => h.town))];
const listOf = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

export const metadata = {
  title: 'Our homes',
  description:
    'Therapeutic children’s homes, solo homes and 16+ supported accommodation in Stafford, Rugeley and Cannock. Photos, floor plans and tours for each home.',
};

// Rebuilt 5 Dec 2026 (Sam: too much space at the top, and the split into two
// sections made it look like four homes, not seven). Compact header, one grid.
export default function OurHomesPage() {
  return (
    <>
      <section className="oh-head">
        <div className="wrap oh-head-grid">
          <div>
            <p className="kicker">Our homes</p>
            <h1>Homes across Staffordshire</h1>
            <p className="oh-lead">
              Normal family houses in residential areas, each with its own team. Choose a home to see photos, floor plans
              and, for most, a 360° tour. To keep children safe, we do not publish addresses; placing authorities can ask us for
              full details.
            </p>
          </div>
          <ul className="oh-stats" aria-label="Our homes in numbers">
            <li>
              <span className="oh-stat-big">{CHILDRENS_HOMES.length}</span> children’s homes, including solo placements
            </li>
            <li>
              <span className="oh-stat-big">{SUPPORTED.length}</span> 16+ supported homes
              {PLANNED.length > 0 && `, and ${WORDS[PLANNED.length]} more planned`}
            </li>
            <li>
              <span className="oh-stat-big">{TOWNS.length}</span> towns: {listOf(TOWNS)}
            </li>
          </ul>
        </div>
      </section>

      <section className="section oh-list" aria-label="All homes">
        <div className="wrap">
          <HomesBrowser />
          <p className="oh-note">
            Not sure which home would suit a child? Tell us about them and we will suggest where they might fit.{' '}
            <Link href="/referrals">How referrals work</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
