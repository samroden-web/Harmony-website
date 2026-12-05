// Verbatim lines from published Ofsted reports. Checked word for word against
// the reports in the data room on 4 Nov 2026. Never edit a quote: shorten only
// by using a different whole sentence.
//
// Deliberately not used: a child's words quoted in The Willows report
// ("they look after us like family"). Using a child's own words to promote
// the business is not appropriate, even when Ofsted has published them.

export const QUOTES = [
  {
    id: 'hollies-care',
    text: 'Staff genuinely care about the children, and their wellbeing is at the heart of everything that happens in the home.',
    home: 'the-hollies',
    source: 'Ofsted assurance inspection, The Hollies',
    date: 'March 2026',
  },
  {
    id: 'willows-relationships',
    text: 'Children speak positively about their experience of living in the home and their relationships with staff.',
    home: 'the-willows',
    source: 'Ofsted inspection, The Willows',
    date: 'July 2026',
  },
  {
    id: 'willows-aspirations',
    text: 'Managers and leaders have high aspirations for children and speak about them proudly.',
    home: 'the-willows',
    source: 'Ofsted inspection, The Willows',
    date: 'July 2026',
  },
  {
    id: 'willows-advocacy',
    text: 'Professionals say that managers and staff challenge them when it is required. They advocate for children to ensure that children receive the best support in all areas of their development.',
    home: 'the-willows',
    source: 'Ofsted inspection, The Willows',
    date: 'July 2026',
  },
  {
    id: 'hollies-warm',
    text: 'Relationships in the home are warm and friendly.',
    home: 'the-hollies',
    source: 'Ofsted assurance inspection, The Hollies',
    date: 'March 2026',
  },
];

export const getQuote = (id) => {
  const q = QUOTES.find((x) => x.id === id);
  if (!q) throw new Error(`Unknown quote id: ${id}`);
  return q;
};
