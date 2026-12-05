// Documents page. Ofsted reports link to Ofsted's own page for each home, which
// always shows the latest report, rather than hosting PDFs that go out of date
// (as happened on the old Downloads page, which still links the Dec 2024
// Hollies report).
//
// Statements of Purpose and children's guides are "available on request" until
// current versions arrive: the Hollies one on the old site is dated May 2025
// and pre-dates the new manager, and Oak House needs a new one (tracker:
// Documents). When a current PDF arrives, put it in /public/documents and set
// `file` on the matching entry.

export const HOME_DOCUMENTS = [
  { home: 'the-hollies', statementOfPurpose: null, childrensGuide: null },
  { home: 'the-willows', statementOfPurpose: null, childrensGuide: null },
  { home: 'oak-house', statementOfPurpose: null, childrensGuide: null },
  { home: 'cherry-blossom-house', statementOfPurpose: null, childrensGuide: null },
  { home: 'brook-house', statementOfPurpose: null, childrensGuide: null },
  { home: 'poppy-house', statementOfPurpose: null, childrensGuide: null },
];
