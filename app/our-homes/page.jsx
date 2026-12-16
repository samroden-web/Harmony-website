import Link from 'next/link';
import Icon from '@/components/Icon';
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
// 16 Dec 2026 (Sam): short cards as on the homepage, the Ofsted tick pill, and
// the stats cut to two.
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
            <p className="tick-pill oh-pill">
              <Icon name="check" />
              We only run Ofsted-registered homes. Every home is registered before a child moves in.
            </p>
          </div>
          <ul className="oh-stats" aria-label="Our homes in numbers">
            <li>
              <span className="oh-stat-big">{CHILDRENS_HOMES.length + SUPPORTED.length}</span> homes: {CHILDRENS_HOMES.length} children’s homes
              and {SUPPORTED.length} for 16+
              {PLANNED.length > 0 && `, with ${WORDS[PLANNED.length]} more planned`}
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
