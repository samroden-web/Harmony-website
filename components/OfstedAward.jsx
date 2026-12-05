import fs from 'node:fs';
import path from 'node:path';
import { getHome } from '@/data/homes';

// Sam (5 Dec 2026) asked for an "Ofsted Good provider" badge with the Ofsted
// logo on the front of the site, as the old site had. Raised once, and why it
// is built this way: Ofsted's logo guidance (gov.uk "Using Ofsted logos and
// copyright", checked 5 Dec 2026) says a site covering several provisions "must
// be clear which provision any overall grade logos relate to", and a Good logo
// may not sit in the header or footer "when it covers other [settings] that do
// not have this overall grade". The Hollies is Requires improvement and three
// homes have no grade yet, so a group-wide badge is not allowed. The Willows
// (URN 2799023) can carry it, named beside the logo.
//
// Logo in use (5 Dec 2026): the old site's copy of the official artwork,
// unedited. Replace with the copy downloaded for URN 2799023.
// The official logo must be downloaded by Harmony from logos.ofsted.gov.uk using
// The Willows' URN (it cannot be edited or recreated). Save it as
// public/images/ofsted/good-the-willows.png and it appears automatically. Until
// then this shows a plain text line, deliberately not styled to look like a
// logo, because Ofsted has acted against home-made "Good" badges.
// Remove the logo if The Willows is re-inspected and the grade changes.
const LOGO = '/images/ofsted/good-the-willows.png';

export default function OfstedAward({ slug = 'the-willows', large = false }) {
  const home = getHome(slug);
  const o = home?.ofsted;
  if (!o || o.tone !== 'good') return null;
  const hasLogo = fs.existsSync(path.join(process.cwd(), 'public', LOGO));
  return (
    <a className={`ofsted-award${large ? ' ofsted-award-large' : ''}`} href={o.url} target="_blank" rel="noopener">
      {hasLogo && (
        // Fixed-size official artwork; plain img so it is never resampled or cropped.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={LOGO} alt="Ofsted Good provider" width="120" height="120" />
      )}
      <span className="ofsted-award-text">
        <strong>{home.name} is rated Good by Ofsted</strong>
        <span>
          Inspected {o.date}. Read the report<span className="visually-hidden"> on the Ofsted website (opens in a new tab)</span>
        </span>
      </span>
    </a>
  );
}
