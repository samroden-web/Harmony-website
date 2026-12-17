// Facts about the company and how to reach it. Pages read from here; nothing in
// this file should be typed into a page by hand.
//
// Email addresses: 16 Dec 2026, all routes use enquiries@harmonycrh.co.uk, the
// address Nusrat and Lyndsay's version uses (it exists today). The earlier
// referrals@, careers@ and hello@ plan is dropped.

export const SITE = {
  name: 'Harmony',
  fullName: 'Harmony Childcare Residential Homes',
  legalName: 'Harmony Childcare Residential Homes Ltd',
  companyNumber: '10946489',
  // Year Harmony started (team version, Dec 2026).
  founded: 2017,
  // Changed at Companies House on 16 Sep 2026 (the old site still shows Shrewsbury).
  registeredOffice: 'Oakridge Business Centre, Weston Road, Stafford ST16 3RS',
  region: 'Staffordshire',
  url: 'https://www.harmonycrh.co.uk',
  // Set SITE_LIVE=true in Vercel only when the site moves to harmonycrh.co.uk.
  // Until then robots.txt and every page carry noindex.
  live: process.env.SITE_LIVE === 'true',
};

export const CONTACT = {
  referrals: {
    // Sam, 16 Dec 2026: referrals go to Lyndsay Miller, our Responsible
    // Individual (was 07874 846292). 17 Dec 2026: Lyndsay's work mobile is
    // 07526 565748 (was 07930 993668), the same number as careers.
    phone: '07526 565748',
    tel: '+447526565748',
    // One inbox for everything (team version, Dec 2026). Referrers are asked to
    // send from secure work email and use initials only.
    email: 'enquiries@harmonycrh.co.uk',
  },
  careers: {
    phone: '07526 565748',
    tel: '+447526565748',
    email: 'enquiries@harmonycrh.co.uk',
  },
  general: {
    email: 'enquiries@harmonycrh.co.uk',
  },
  office: {
    lines: ['Oakridge Business Centre', 'Weston Road', 'Stafford', 'ST16 3RS'],
  },
};

// Outside bodies quoted on the complaints and safeguarding pages. Checked 5 Nov 2026.
// Ofsted: 0300 123 1231, Piccadilly Gate, Store Street, Manchester M1 2WD
//   (as published by Trafford Council's "complaints to Ofsted" page).
// Children's Commissioner Help at Hand: 0800 528 0731, help.team@childrenscommissioner.gov.uk
//   (childrenscommissioner.gov.uk). For children in care and care leavers up to 25.
export const OUTSIDE_HELP = {
  ofsted: {
    name: 'Ofsted',
    phone: '0300 123 1231',
    tel: '+443001231231',
    address: 'Ofsted, Piccadilly Gate, Store Street, Manchester M1 2WD',
  },
  helpAtHand: {
    name: "Help at Hand (Children's Commissioner for England)",
    phone: '0800 528 0731',
    tel: '+448005280731',
    email: 'help.team@childrenscommissioner.gov.uk',
  },
};

export const NAV = [
  { href: '/about', label: 'About us' },
  { href: '/our-homes', label: 'Our homes' },
  // Referrals removed from the menu (Sam, 16 Dec 2026): the yellow "Make a
  // referral" button beside it goes to the same page.
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export const FOOTER_NAV = [
  {
    heading: 'Harmony',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/careers', label: 'Careers' },
    ],
  },
  {
    heading: 'Our homes',
    links: [
      { href: '/our-homes/the-hollies', label: 'The Hollies' },
      { href: '/our-homes/the-willows', label: 'The Willows' },
      { href: '/our-homes/oak-house', label: 'Oak House' },
      { href: '/our-homes/cherry-blossom-house', label: 'Cherry Blossom House' },
      { href: '/our-homes/brook-house', label: 'Brook House' },
      { href: '/our-homes/poppy-house', label: 'Poppy House' },
    ],
  },
  {
    heading: 'Information',
    links: [
      { href: '/referrals#refer-form', label: 'Make a referral online' },
      { href: '/documents', label: 'Ofsted reports' },
      { href: '/faqs', label: 'For families and young people' },
      { href: '/safeguarding', label: 'Safeguarding' },
      { href: '/complaints', label: 'Complaints' },
    ],
  },
];

export const LEGAL_NAV = [
  { href: '/privacy', label: 'Privacy notice' },
  { href: '/accessibility', label: 'Accessibility' },
];
