// A planned home with no property yet (see PLANNED in data/homes.js). No photo
// and no link, because there is no house to show. Styled to sit in the same
// grid as HomeCard.
export default function PlannedCard({ plan, headingLevel = 3, short = false, withAges = false }) {
  const H = `h${headingLevel}`;
  return (
    <article className="home-card planned-card">
      <div className="planned-card-media" aria-hidden="true">
        <span className="planned-card-ring" />
        <span className="home-card-flag">Planned</span>
      </div>
      <div className="home-card-body">
        <p className="home-card-kicker">{plan.serviceLabel}</p>
        <H className="home-card-title">{plan.name}</H>
        {short ? (
          <>
            {withAges && <p className="home-card-meta">Ages {plan.ages}</p>}
            <p className="home-card-summary">{plan.cardLine}</p>
          </>
        ) : (
          <>
            <p className="home-card-meta">
              Ages {plan.ages} · {plan.placesLabel}
            </p>
            <p className="home-card-summary">{plan.summary}</p>
          </>
        )}
      </div>
    </article>
  );
}
