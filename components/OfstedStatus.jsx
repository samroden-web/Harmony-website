// One home's Ofsted position, shown as text (not a badge image), with the date
// and a link to Ofsted's own page. See data/homes.js for why it is per home.
export default function OfstedStatus({ home, compact = false }) {
  const o = home.ofsted;
  return (
    <div className={`ofsted ofsted-${o.tone}${compact ? ' ofsted-compact' : ''}`}>
      <p className="ofsted-line">
        <span className="ofsted-label">Ofsted</span>
        <span className="ofsted-grade">{o.grade}</span>
        {o.date && <span className="ofsted-date">{o.date}</span>}
      </p>
      {!compact && o.note && <p className="ofsted-note">{o.note}</p>}
      {!compact && o.url && (
        <p className="ofsted-link">
          <a href={o.url} rel="noopener" target="_blank">
            {o.linkLabel || `Read the full reports for ${home.name} on the Ofsted website`}<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </div>
  );
}
