import Link from 'next/link';

// The care pathway (Sam, 5 Dec 2026): solo home, then a shared home, then 16+
// supported accommodation, then independence. Stages follow the house types in
// the data room (5.2 Service Models & House Types). "Supported accommodation" is
// used rather than "supported living", because that is Ofsted's term for
// Brook House's service; "supported living" is the CQC term for adult services.
// No outcome figures are claimed: none are sourced.
const STAGES = [
  {
    title: 'Solo home',
    text: 'For a child who needs one-to-one care and a home to themselves while they settle and feel safe.',
    homes: [
      { slug: 'cherry-blossom-house', name: 'Cherry Blossom House' },
      { slug: 'oak-house', name: 'Oak House', note: 'for one child with complex needs' },
    ],
  },
  {
    title: 'Shared children’s home',
    text: 'A small home for up to three children, where a child builds routines, friendships and confidence alongside others.',
    homes: [
      { slug: 'the-hollies', name: 'The Hollies' },
      { slug: 'the-willows', name: 'The Willows' },
      { slug: 'oak-house', name: 'Oak House' },
    ],
  },
  {
    title: '16+ supported accommodation',
    text: 'More independence for young people aged 16 to 18, with support built around their pathway plan.',
    homes: [
      { slug: 'brook-house', name: 'Brook House' },
      { slug: 'poppy-house', name: 'Poppy House' },
    ],
  },
  {
    title: 'Independence',
    text: 'Working with the young person’s leaving care team towards a home of their own, and the skills to manage it.',
    homes: [],
  },
];

export default function Pathway() {
  return (
    <ol className="pw-list">
      {STAGES.map((s, i) => (
        <li key={s.title} className="pw-stage">
          <span className="pw-num" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="pw-title">{s.title}</h3>
          <p>{s.text}</p>
          {s.homes.length > 0 && (
            <p className="pw-homes">
              {s.homes.map((h, j) => (
                <span key={h.slug + j}>
                  {j > 0 && (j === s.homes.length - 1 ? ' and ' : ', ')}
                  <Link href={`/our-homes/${h.slug}`}>{h.name}</Link>
                  {h.note ? ` (${h.note})` : ''}
                </span>
              ))}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
