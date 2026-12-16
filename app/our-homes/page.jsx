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
      {/* Sam, 16 Dec 2026: title combined onto one line with its label, and the
          intro, Ofsted line and figures in one compact row, to save space. */}
      <section className="oh-head oh-head-compact">
        <div className="wrap">
          <h1 className="bv-title oh-title">
            <span className="oc-tag oc-tag-dark">Our homes</span> Homes across Staffordshire
          </h1>
          <div className="oh-head-row">
            <p className="oh-lead">
              Normal family houses in residential areas, each with its own team. Choose a home to see photos, floor plans
              and, for most, a 360° tour. To keep children safe, we do not publish addresses; placing authorities can ask us
              for full details.
            </p>
            <div className="oh-head-side">
              <p className="tick-pill">
                <Icon name="check" />
                Every home is Ofsted-registered before a child moves in.
              </p>
              <ul className="oh-chips" aria-label="Our homes in numbers">
                <li>
                  <strong>{CHILDRENS_HOMES.length}</strong> children’s homes
                </li>
                <li>
                  <strong>{SUPPORTED.length}</strong> for 16+{PLANNED.length > 0 && `, ${WORDS[PLANNED.length]} planned`}
                </li>
                <li>
                  <strong>{TOWNS.length}</strong> towns
                </li>
              </ul>
            </div>
          </div>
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
