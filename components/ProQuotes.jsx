import { PRO_QUOTES } from '@/data/professional-quotes';

// "What professionals say" on a home page (see data/professional-quotes.js).
export default function ProQuotes({ home }) {
  const quotes = PRO_QUOTES.filter((q) => q.home === home.slug);
  if (!quotes.length) return null;
  return (
    <section className="section" aria-labelledby="pro-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="pro-title" className="bv-title">
            <span className="oc-tag oc-tag-dark">In their words</span> What professionals say about {home.name}
          </h2>
        </div>
        <ul className={`pro-quotes${quotes.length === 1 ? ' pro-quotes-one' : ''}`}>
          {quotes.map((q) => (
            <li key={q.id}>
              <figure>
                <blockquote>
                  <p>{q.text}</p>
                </blockquote>
                <figcaption>{q.role}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
