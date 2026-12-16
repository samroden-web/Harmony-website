'use client';

import { useState } from 'react';
import HomeCard from './HomeCard';
import PlannedCard from './PlannedCard';
import { HOMES, PLANNED } from '@/data/homes';

// Our homes page (Sam, 5 Dec 2026): one grid of every home rather than two
// sections, so all seven show at once, with optional filters. No Ofsted boxes
// on the cards; each home page carries its Ofsted position.
const FILTERS = [
  { key: 'all', label: 'All homes', homes: () => HOMES, planned: true },
  { key: 'ch', label: 'Children’s homes', homes: () => HOMES.filter((h) => h.service === 'childrens-home'), planned: false },
  { key: 'solo', label: 'Solo placements', homes: () => HOMES.filter((h) => h.solo), planned: false },
  { key: 'sa', label: '16+ supported accommodation', homes: () => HOMES.filter((h) => h.service === 'supported-accommodation'), planned: true },
];

export default function HomesBrowser() {
  const [key, setKey] = useState('all');
  const f = FILTERS.find((x) => x.key === key);
  const homes = f.homes();
  const planned = f.planned ? PLANNED : [];
  const count = homes.length + planned.length;
  return (
    <>
      <div className="hg-filters" role="group" aria-label="Show homes">
        {FILTERS.map((x) => (
          <button key={x.key} type="button" aria-pressed={key === x.key} onClick={() => setKey(x.key)}>
            {x.label} <span className="hg-count">({x.homes().length + (x.planned ? PLANNED.length : 0)})</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        Showing {count} homes
      </p>
      <div className="home-grid home-grid-4">
        {homes.map((h) => (
          <HomeCard key={h.slug} home={h} headingLevel={2} showOfsted={false} short withAges />
        ))}
        {planned.map((p) => (
          <PlannedCard key={p.key} plan={p} headingLevel={2} short withAges />
        ))}
      </div>
    </>
  );
}
