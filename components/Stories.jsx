// Young people's stories (homes with a track record) or illustrations (new
// homes), from Nusrat and Lyndsay's version (Dec 2026). Stories are real and
// anonymised; illustrations are labelled as not real children.
// 16 Dec 2026 (Sam: their content is good but text-heavy): each story shows
// its opening paragraph and "Now" line; the rest opens with "Read the full
// story". All text stays in the page HTML.
export default function Stories({ stories, illustrations }) {
  if (stories) {
    return (
      <section className="section section-tint" id="stories" aria-labelledby="stories-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stories-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">Young people’s stories</span> {stories.title}
            </h2>
            <p>{stories.intro}</p>
          </div>
          <ul className="st-list">
            {stories.items.map((s) => (
              <li key={s.title} className="st-card">
                <p className="st-tag">{s.tag}</p>
                <h3>{s.title}</h3>
                {s.now && (
                  <p className="st-now">
                    <strong>Now:</strong> {s.now}
                  </p>
                )}
                <p>{s.body[0]}</p>
                {s.body.length > 1 && (
                  <details className="st-more">
                    <summary>Read the full story</summary>
                    {s.body.slice(1).map((p) => (
                      <p key={p.slice(0, 30)}>{p}</p>
                    ))}
                  </details>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  if (illustrations) {
    return (
      <section className="section section-tint" id="stories" aria-labelledby="illus-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="illus-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">Who this home is for</span> {illustrations.title}
            </h2>
            <p>{illustrations.intro}</p>
          </div>
          <ul className="st-list st-list-3">
            {illustrations.items.map((s) => (
              <li key={s.title} className="st-card">
                <p className="st-tag">Example</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="st-now">
                  <strong>How we help:</strong> {s.help}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  return null;
}
