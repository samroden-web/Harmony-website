// Roles we recruit for. Taken from the old careers page (Oct 2025) and kept as
// "roles we recruit for" rather than live adverts with dates, because there
// are no current closing dates. Pay is "competitive" until Sam and Lyndsay
// decide whether to publish ranges (tracker: Careers).
//
// To advertise a live vacancy, add `closes` (e.g. '30 November 2026').

export const ROLES = [
  {
    id: 'residential-care-worker',
    title: 'Residential Care Worker',
    where: 'Rugeley, Stafford or Cannock',
    pattern: 'Shift work, two days on and three days off',
    about:
      'Look after children day to day: helping them settle, get to school, enjoy activities and feel safe at home.',
    needs: [
      'Experience of working with children or young people',
      'A Level 3 qualification in residential childcare, or willing to work towards one',
    ],
  },
  {
    id: 'senior-residential-care-worker',
    title: 'Senior Residential Care Worker',
    where: 'Rugeley, Stafford or Cannock',
    pattern: 'Shift work, two days on and three days off',
    about: 'Lead shifts, guide the team on shift and support the managers with planning and records.',
    needs: ['Experience in residential childcare', 'A Level 3 qualification in residential childcare, or equivalent'],
  },
  {
    id: 'deputy-manager',
    title: 'Deputy Manager',
    where: 'Rugeley, Stafford or Cannock',
    pattern: 'Weekdays, with some shifts and on-call',
    about: 'Work alongside the Registered Manager to run the home, lead the team and keep standards high.',
    needs: [
      'Experience in residential childcare',
      'A Level 3 qualification in residential childcare, or equivalent',
      'Willing to work towards a Level 5 leadership qualification',
    ],
  },
  {
    id: 'support-worker',
    title: 'Support Worker (16+ supported accommodation)',
    where: 'Stafford',
    pattern: 'Rolling rota',
    about: 'Help young people aged 16 to 18 build the skills to live independently: cooking, budgeting, education and work.',
    needs: ['Experience of supporting young people', 'A Level 3 qualification, or willing to work towards one'],
  },
];

// Applies to every role (old careers page).
export const ALL_ROLES_NEED = [
  'An enhanced DBS check',
  'A full UK driving licence is preferred, as staff drive children to school and activities',
];
