// "Trusted across England" (team version, Dec 2026), shown as their scrolling
// logo band. Raised with Sam (16 Dec 2026): council logos belong to the
// councils and can read as endorsement, so most councils expect to be asked.
// Sam: keep the logos on for now and leave the question for his conversation
// with Nusrat and Lyndsay before go-live. To show a name instead of a logo,
// set that council's logo to null.
export const PLACING_AUTHORITIES = [
  { name: 'Birmingham City Council', logo: '/images/la/birmingham.webp', w: 429, h: 120 },
  { name: 'Coventry City Council', logo: '/images/la/coventry.webp', w: 184, h: 120 },
  { name: 'Dudley Council', logo: '/images/la/dudley.webp', w: 213, h: 120 },
  { name: 'Sandwell Council', logo: '/images/la/sandwell.webp', w: 379, h: 120 },
  { name: 'Solihull Council', logo: '/images/la/solihull.webp', w: 279, h: 120 },
  { name: 'Walsall Council', logo: '/images/la/walsall.webp', w: 416, h: 120 },
  { name: 'City of Wolverhampton Council', logo: '/images/la/wolverhampton.webp', w: 358, h: 120 },
  { name: 'Staffordshire County Council', logo: '/images/la/staffordshire.webp', w: 418, h: 120 },
  { name: 'Stoke-on-Trent City Council', logo: '/images/la/stoke.webp', w: 160, h: 120 },
  { name: 'Shropshire Council', logo: '/images/la/shropshire.webp', w: 425, h: 120 },
  { name: 'Telford and Wrekin Council', logo: '/images/la/telford.webp', w: 205, h: 120 },
  { name: 'Warwickshire County Council', logo: '/images/la/warwickshire.webp', w: 430, h: 120 },
  { name: 'Worcestershire County Council', logo: '/images/la/worcestershire.webp', w: 380, h: 120 },
  { name: 'Herefordshire Council', logo: '/images/la/herefordshire.webp', w: 431, h: 120 },
  { name: 'Derbyshire County Council', logo: '/images/la/derbyshire.webp', w: 353, h: 120 },
  { name: 'Nottinghamshire County Council', logo: '/images/la/nottinghamshire.webp', w: 604, h: 120 },
  { name: 'Lincolnshire County Council', logo: '/images/la/lincolnshire.webp', w: 481, h: 120 },
  { name: 'Norfolk County Council', logo: '/images/la/norfolk.webp', w: 360, h: 120 },
  { name: 'Oxfordshire County Council', logo: '/images/la/oxfordshire.webp', w: 468, h: 120 },
  { name: 'Trafford Council', logo: '/images/la/trafford.webp', w: 424, h: 120 },
  { name: 'Bury Council', logo: '/images/la/bury.webp', w: 220, h: 120 },
  { name: 'St Helens Borough Council', logo: '/images/la/sthelens.webp', w: 328, h: 120 },
];

export const REGIONS = 'the West Midlands, the East Midlands, the North West, the East of England and London';

export const FRAMEWORKS = ['West Midlands Residential Framework', 'D2N2 Framework', 'CRRAG'];

// Outcomes (team version, Dec 2026). Sam (16 Dec 2026): use for now; Nusrat
// and Lyndsay to provide the evidence behind each figure before go-live.
export const OUTCOMES = [
  { big: '50+', label: 'children and young people cared for since 2017' },
  { big: '15', unit: 'months', label: 'average length of a placement in our children’s homes' },
  // Sam, 18 Dec 2026: the 70% is young people in supported accommodation
  // (16+), so the label says so, matching how the 15 months names the
  // children's homes.
  { big: '70%', label: 'of young people in our 16+ supported accommodation stayed with us until 18' },
  { big: '100%', label: 'of our young people engaged in education or employment' },
  { big: 'For life', label: 'we keep in touch long after a young person leaves, through our lifelong links' },
];
