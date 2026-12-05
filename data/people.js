// The team shown on /about. Names and roles from the data room Key Personnel
// note (Oct 2026). Sam (4 Nov 2026): "you can name our team".
//
// Depth: senior team plus Registered Managers. Deputies are not named because
// they change more often and a stale name looks worse than none (raised with
// Sam, 5 Nov 2026; his call is on the tracker).
//
// Bios are role descriptions only until each person sends their own words,
// a headshot and signed consent (tracker: People tab). No qualifications or
// years of experience are claimed for anyone until they confirm them.
// `photo` stays null until a consented headshot arrives; the card shows initials.

export const PEOPLE = [
  {
    id: 'nusrat-janjua',
    name: 'Nusrat Janjua',
    role: 'Director',
    group: 'leadership',
    about: 'Provides senior oversight of care quality and regulation across Harmony’s homes.',
    photo: null,
  },
  {
    id: 'lyndsay-carnes',
    name: 'Lyndsay Carnes',
    role: 'Operations Manager and Responsible Individual',
    group: 'leadership',
    about:
      'Runs Harmony day to day: care standards, safeguarding, staffing and placements across every home, and our link with Ofsted.',
    photo: null,
  },
  {
    id: 'aleisha-bentley',
    name: 'Aleisha Bentley',
    role: 'Supported Living Service Manager',
    group: 'leadership',
    about: 'Leads our 16+ supported accommodation, including Brook House.',
    photo: null,
  },
  {
    id: 'dave-sherran',
    name: 'Dave Sherran',
    role: 'Supported Living Service Manager',
    group: 'leadership',
    about: 'Leads our 16+ supported accommodation alongside Aleisha.',
    photo: null,
  },
  {
    id: 'lyndsey-page',
    name: 'Lyndsey Page',
    role: 'Registered Manager, The Hollies',
    group: 'managers',
    about: 'Leads the team at The Hollies and is registered with Ofsted as its manager.',
    photo: null,
  },
  {
    id: 'steph-page',
    name: 'Steph Page',
    role: 'Registered Manager, The Willows',
    group: 'managers',
    about: 'Leads the team at The Willows and is registered with Ofsted as its manager.',
    photo: null,
  },
  {
    id: 'melissa-moore',
    name: 'Melissa Moore',
    role: 'Registered Manager, Oak House',
    group: 'managers',
    // Not yet "registered": Oak House's registration is in progress.
    about: 'Leads the team at Oak House, our newest children’s home.',
    photo: null,
  },
];
