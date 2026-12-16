'use client';

import { useState } from 'react';
import Link from 'next/link';

// Role finder from Nusrat and Lyndsay's careers page (Dec 2026): filter the
// role cards by who you are. Every card stays in the HTML; filtering only
// hides cards, so the content is there without JavaScript.
const FILTERS = [
  { key: 'all', label: 'All roles' },
  { key: 'new', label: 'New to care' },
  { key: 'exp', label: 'Experienced in care' },
  { key: 'lead', label: 'Ready to lead' },
  { key: 'teen', label: 'Keen on 16+ support' },
];

export default function RoleFinder({ roles }) {
  const [key, setKey] = useState('all');
  return (
    <>
      <div className="hg-filters" role="group" aria-label="I am">
        {FILTERS.map((f) => (
          <button key={f.key} type="button" aria-pressed={key === f.key} onClick={() => setKey(f.key)}>
            {f.label}
          </button>
        ))}
      </div>
      <ul className="cr-roles">
        {roles.map((r) => (
          <li key={r.id} hidden={key !== 'all' && !r.audience.includes(key)}>
            <h3>{r.title}</h3>
            <ul className="cr-role-meta">
              <li>{r.where}</li>
              <li>{r.pattern}</li>
            </ul>
            <p>{r.about}</p>
            <div className="cr-role-cols">
              <div>
                <h4>What you’ll do</h4>
                <ul className="tick-list tick-list-small">
                  {r.does.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>What you’ll need</h4>
                <ul className="tick-list tick-list-small">
                  {r.needs.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="cr-role-actions">
              <a className="btn btn-primary" href={`#apply-cv`}>
                Send your CV
              </a>
              <Link className="btn btn-ghost" href={`/careers/${r.id}`}>
                Job description<span className="visually-hidden">: {r.title}</span>
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
