'use client';

import { useState } from 'react';
import Icon from './Icon';
import { PLACING_AUTHORITIES, REGIONS, FRAMEWORKS } from '@/data/trust';

// Councils we have worked with, as Nusrat and Lyndsay's scrolling logo band
// (16 Dec 2026). The list is drawn twice so the scroll loops; the second copy
// is hidden from screen readers. A Pause button stops the movement (WCAG
// 2.2.2), as do hover, keyboard focus and the reduced-motion setting.
const Badge = ({ la, hidden }) => (
  <li className="la-badge">
    {la.logo ? (
      <img src={la.logo} alt={hidden ? '' : `${la.name} logo`} width={la.w} height={la.h} />
    ) : (
      <span className="la-name">{la.name}</span>
    )}
  </li>
);

export default function TrustBand() {
  const [paused, setPaused] = useState(false);
  return (
    <section className={paused ? 'trust-band la-paused' : 'trust-band'} aria-labelledby="trust-title">
      {/* Sam, 16 Dec 2026: label and title on one line (as Outcomes), smaller
          logos, and the frameworks as badges with our own icon (not their
          logos, which would need permission like the councils'). */}
      <div className="wrap trust-head">
        <div className="trust-head-text">
          <h2 id="trust-title">
            <span className="oc-tag">Trusted across England</span> Local authorities we have worked with
          </h2>
          <p className="trust-lead">We have cared for children and young people placed by councils across {REGIONS}.</p>
        </div>
        <button type="button" className="la-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? 'Play' : 'Pause'} logos
        </button>
      </div>
      <div className="la-fade">
        <div className="la-track">
          <ul className="la-list">
            {PLACING_AUTHORITIES.map((la) => (
              <Badge key={la.name} la={la} />
            ))}
          </ul>
          <ul className="la-list" aria-hidden="true">
            {PLACING_AUTHORITIES.map((la) => (
              <Badge key={la.name} la={la} hidden />
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap trust-fw-row">
        <p className="trust-fw-label">Harmony is part of</p>
        <ul className="trust-fw-list">
          {FRAMEWORKS.map((f) => (
            <li key={f}>
              <Icon name="network" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
