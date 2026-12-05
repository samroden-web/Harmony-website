import PhotoHero from '@/components/PhotoHero';
import Icon from '@/components/Icon';
import { ROLES, ALL_ROLES_NEED } from '@/data/vacancies';
import { CONTACT } from '@/data/site';
import { HOMES } from '@/data/homes';

const TOWNS = [...new Set(HOMES.map((h) => h.town))];
const join = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

export const metadata = {
  title: 'Careers',
  description: `Work in a children’s home or 16+ supported accommodation in ${join(TOWNS)}. The roles we recruit for, the support we give and how to apply.`,
};

// Rebuilt 5 Dec 2026 (Sam: improve layout and design). Claims kept to what is
// already established: training and Level 3 / Level 5 support, supervision,
// small homes, and the monthly clinical reflective practice (data room 5.1),
// which supports staff as well as children. Pay stays "competitive" until
// ranges are agreed (tracker: Careers). No "no agency staff" claim.

const WHY = [
  {
    icon: 'home',
    title: 'Small homes',
    text: 'No more than three children in a shared home, so you get to know the children and your colleagues well.',
  },
  {
    icon: 'mind',
    title: 'Clinical support',
    text: 'Monthly reflective practice with a clinical psychologist, and reflective debriefs after difficult moments.',
  },
  {
    icon: 'grad',
    title: 'Training and qualifications',
    text: 'Training for every new starter, support towards a Level 3 in residential childcare, and Level 5 for managers.',
  },
  {
    icon: 'team',
    title: 'Supervision and progression',
    text: 'Regular supervision from your manager, and room to grow into senior and deputy roles.',
  },
];

const APPLY = [
  { title: 'Get in touch', text: 'Email your CV and a few lines about yourself, or call for an informal chat.' },
  { title: 'Interview', text: 'Meet us, hear about the homes and ask us anything.' },
  { title: 'Safer recruitment checks', text: 'Every offer is subject to the checks below before you start.' },
  { title: 'Induction', text: 'Training for every new starter, with support from an experienced team.' },
];

export default function CareersPage() {
  return (
    <>
      <PhotoHero
        kicker="Careers"
        title="Make a lasting difference to a child’s life"
        photo="/images/homes/oak-house/photo-8721.webp"
        alt="The dining room at Oak House, opening to the garden"
      >
        <p>
          Our homes need people who are steady, patient and kind, and who will show up for children who have been let down
          before. Experience helps, but the right attitude matters most.
        </p>
        <p className="cr-hero-contact">
          <a className="btn btn-primary" href={`mailto:${CONTACT.careers.email}`}>
            Email your CV
          </a>
          <a className="btn btn-secondary" href={`tel:${CONTACT.careers.tel}`}>
            Call {CONTACT.careers.phone}
          </a>
        </p>
      </PhotoHero>

      <section className="section section-tint" aria-labelledby="why-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="why-title">Why work at Harmony</h2>
          </div>
          <ul className="hw-pillars hw-pillars-4">
            {WHY.map((w) => (
              <li key={w.title}>
                <span className="ab-icon">
                  <Icon name={w.icon} />
                </span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="roles-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="roles-title">Roles we recruit for</h2>
            <p>We are always interested in hearing from good people for these roles. Pay is competitive for the area.</p>
          </div>
          <ul className="cr-roles">
            {ROLES.map((r) => (
              <li key={r.id}>
                <h3>{r.title}</h3>
                <ul className="cr-role-meta">
                  <li>{r.where}</li>
                  <li>{r.pattern}</li>
                </ul>
                <p>{r.about}</p>
                <ul className="tick-list tick-list-small">
                  {r.needs.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section care-band" aria-labelledby="apply-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="apply-title">How to apply</h2>
          </div>
          <ol className="hw-cycle">
            {APPLY.map((a, i) => (
              <li key={a.title}>
                <span className="hw-cycle-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
          <p className="cr-apply-contact">
            <a className="btn btn-primary" href={`mailto:${CONTACT.careers.email}`}>
              {CONTACT.careers.email}
            </a>
            <a className="btn btn-light" href={`tel:${CONTACT.careers.tel}`}>
              {CONTACT.careers.phone}
            </a>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="safer-title">
        <div className="wrap ab-split">
          <div>
            <h2 id="safer-title">Safer recruitment</h2>
            <p>Keeping children safe starts with who we employ. Every offer is subject to safer recruitment checks.</p>
            <p>We are committed to equal opportunities for our staff and for the children and young people in our care.</p>
          </div>
          <ul className="ab-needs">
            {ALL_ROLES_NEED.map((n) => (
              <li key={n}>{n}</li>
            ))}
            <li>References and a full employment history</li>
            <li>Proof of your right to work in the UK</li>
          </ul>
        </div>
      </section>
    </>
  );
}
