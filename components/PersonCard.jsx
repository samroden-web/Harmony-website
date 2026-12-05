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
        <p className="person-about">{person.about}</p>
      </div>
    </article>
  );
}
