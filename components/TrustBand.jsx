import { PLACING_AUTHORITIES, REGIONS, FRAMEWORKS } from '@/data/trust';

// Councils we have worked with, and frameworks we are on (team version, Dec
// 2026). Names as text only: council logos are not used (see data/trust.js).
export default function TrustBand() {
  return (
    <section className="trust-band" aria-labelledby="trust-title">
      <div className="wrap">
        <p className="trust-kicker">Trusted across England</p>
        <h2 id="trust-title">Local authorities we have worked with</h2>
        <p className="trust-lead">We have cared for children and young people placed by councils across {REGIONS}.</p>
        <ul className="trust-list">
          {PLACING_AUTHORITIES.map((la) => (
            <li key={la}>{la}</li>
          ))}
        </ul>
        <p className="trust-fw">
          Harmony is also part of the{' '}
          {FRAMEWORKS.map((f, i) => (
            <span key={f}>
              {i > 0 && (i === FRAMEWORKS.length - 1 ? ' and ' : ', ')}
              <strong>{f}</strong>
            </span>
          ))}
          .
        </p>
      </div>
    </section>
  );
}
