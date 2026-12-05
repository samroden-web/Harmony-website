import PageHero from '@/components/PageHero';
import { ROLES, ALL_ROLES_NEED } from '@/data/vacancies';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: 'Careers',
  description:
    'Work in a children’s home or supported accommodation in Rugeley or Stafford. The roles we recruit for, what we look for and how to apply.',
};

export default function CareersPage() {
  return (
    <>
      <PageHero kicker="Careers" title="Make a lasting difference to a child’s life">
        <p>
          Our homes need people who are steady, patient and kind, and who will show up for children who have been let down
          before. Experience helps, but the right attitude matters most.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div className="prose-block">
            <h2>Working at Harmony</h2>
            <p>
              Our homes are small, so you get to know the children and your colleagues well. Each home has its own
              Registered Manager and Deputy Manager, and you will have regular supervision and support.
            </p>
            <p>
              We train every new starter and support you to work towards a Level 3 qualification in residential childcare.
              Managers are supported to work towards Level 5. Training, supervision and promotion are open to everyone in
              the team.
            </p>
          </div>
          <div className="panel">
            <h2 className="panel-title">How to apply</h2>
            <p>Email your CV and a few lines about yourself, or call us for an informal chat.</p>
            <p>
              <a className="contact-email" href={`mailto:${CONTACT.careers.email}`}>
                {CONTACT.careers.email}
              </a>
            </p>
            <p>
              <a href={`tel:${CONTACT.careers.tel}`}>{CONTACT.careers.phone}</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="roles-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="roles-title">Roles we recruit for</h2>
            <p>We are always interested in hearing from good people for these roles. Pay is competitive for the area.</p>
          </div>
          <ul className="role-grid">
            {ROLES.map((r) => (
              <li key={r.id} className="card role">
                <h3>{r.title}</h3>
                <p className="role-meta">
                  {r.where} · {r.pattern}
                </p>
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

      <section className="section">
        <div className="wrap prose-block">
          <h2>Safer recruitment</h2>
          <p>
            Keeping children safe starts with who we employ. Every offer is subject to safer recruitment checks, including:
          </p>
          <ul className="tick-list">
            {ALL_ROLES_NEED.map((n) => (
              <li key={n}>{n}</li>
            ))}
            <li>References and a full employment history</li>
            <li>Proof of your right to work in the UK</li>
          </ul>
          <p>We are committed to equal opportunities for our staff and for the children and young people in our care.</p>
        </div>
      </section>
    </>
  );
}
