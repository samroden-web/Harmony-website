import PageHero from '@/components/PageHero';
import HomeCard from '@/components/HomeCard';
import CtaBand from '@/components/CtaBand';
import { CHILDRENS_HOMES, SUPPORTED, PLANNED } from '@/data/homes';
import PlannedCard from '@/components/PlannedCard';

export const metadata = {
  title: 'Our homes',
  description:
    'Four children’s homes for ages 8 to 18, including a solo home, and one 16+ supported home in Stafford, Rugeley and Cannock, with each home’s Ofsted position.',
};

export default function OurHomesPage() {
  return (
    <>
      <PageHero kicker="Our homes" title="Our homes in Staffordshire">
        <p>
          Each of our homes is a normal family house in a residential area. To keep children safe, we do not publish
          addresses. Placing authorities can ask us for full details.
        </p>
      </PageHero>

      <section className="section" aria-labelledby="ch-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="ch-title">Children’s homes</h2>
            <p>For children aged 8 to 18: up to three children in each home, and Cherry Blossom House as a solo home for one young person.</p>
          </div>
          <div className="home-grid">
            {CHILDRENS_HOMES.map((h) => (
              <HomeCard key={h.slug} home={h} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="sa-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="sa-title">16+ supported accommodation</h2>
            <p>For young people aged 16 to 18 who are looked after or leaving care, getting ready to live independently.</p>
          </div>
          <div className="home-grid">
            {SUPPORTED.map((h) => (
              <HomeCard key={h.slug} home={h} />
            ))}
            {PLANNED.map((p) => (
              <PlannedCard key={p.key} plan={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
