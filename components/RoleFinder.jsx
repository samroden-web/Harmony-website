'use client';

import { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';

// Card headers with an icon, after their design (Sam, 16 Dec 2026); the two
// lists fold behind a summary so the section is shorter.
const ICONS = { 'residential-care-worker': 'home', 'senior-residential-care-worker': 'star', 'deputy-manager': 'team', 'support-worker-supported-accommodation': 'key' };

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
            <div className="cr-role-head">
              <span className="cr-role-icon" aria-hidden="true">
                <Icon name={ICONS[r.id] || 'heart'} />
              </span>
              <div>
                <h3>{r.title}</h3>
                <ul className="cr-role-meta">
                  <li>{r.where}</li>
                  <li>{r.pattern}</li>
                </ul>
              </div>
            </div>
            <div className="cr-role-body">
              <p>{r.about}</p>
              <details className="cr-role-more">
                <summary>
                  What you’ll do and need<span className="visually-hidden">: {r.title}</span>
                </summary>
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
              </details>
            <p className="cr-role-actions">
              <a className="btn btn-primary" href={`#apply-cv`}>
                Send your CV
              </a>
              <Link className="btn btn-ghost" href={`/careers/${r.id}`}>
                Job description<span className="visually-hidden">: {r.title}</span>
              </Link>
            </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
