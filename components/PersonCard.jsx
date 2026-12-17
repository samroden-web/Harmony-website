const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

export default function PersonCard({ person }) {
  return (
    <article className="person">
      {person.photo ? (
        <img className="person-photo" src={person.photo} alt={`Photo of ${person.name}`} width="96" height="96" />
      ) : (
        <span className="person-initials" aria-hidden="true">
          {initials(person.name)}
        </span>
      )}
      <div>
        <h3 className="person-name">{person.name}</h3>
        <p className="person-role">{person.role}</p>
        {/* Sam, 16 Dec 2026: bios open on their first two sentences, with "Read
            more" for the rest, until headshots break the section up. */}
        {(() => {
          // Hand-written lead and more where given (17 Dec 2026); otherwise
          // the first two sentences.
          const parts = person.about.match(/[^.!?]+[.!?]+(\s|$)/g) || [person.about];
          const lead = person.lead || parts.slice(0, 2).join('').trim();
          const rest = person.lead ? person.more || '' : parts.slice(2).join('').trim();
          return (
            <>
              <p className="person-about">{lead}</p>
              {rest && (
                <details className="person-more">
                  <summary>Read more</summary>
                  <p className="person-about">{rest}</p>
                </details>
              )}
            </>
          );
        })()}
      </div>
    </article>
  );
}
