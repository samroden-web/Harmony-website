import PhotoHero from '@/components/PhotoHero';
import Icon from '@/components/Icon';
import RoleFinder from '@/components/RoleFinder';
import MailForm from '@/components/MailForm';
import { ROLES, ALL_ROLES_NEED } from '@/data/vacancies';
import { CV_FORM } from '@/data/forms';
import { CONTACT, SITE } from '@/data/site';
import { HOMES } from '@/data/homes';

const TOWNS = [...new Set(HOMES.map((h) => h.town))];
const join = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

export const metadata = {
  title: 'Careers',
  description: `Care jobs in small children’s homes and 16+ supported accommodation in ${join(TOWNS)}. Training from day one and a route to management.`,
};

// Rebuilt 16 Dec 2026 with Nusrat and Lyndsay's careers content: stats, the
// training route, support around staff, a day on shift, the career path, the
// role finder, FAQs, the CV form and the application form download.
// "c. 50 staff" and the placement figures are theirs, pending evidence.
// Abacus Psychology is not named (Sam, 16 Dec 2026).

const STATS = [
  { big: String(SITE.founded), label: 'the year we started caring for children in Staffordshire' },
  { big: 'c. 50', label: 'staff working across our service' },
  { big: String(HOMES.length), label: 'homes across Staffordshire, and growing' },
  { big: '3', label: 'children at most in each home, so you get time with every child' },
];

const TRAINING = [
  { title: 'Induction', text: 'Our homes, our children, safeguarding and how we work' },
  { title: 'Specialist training', text: 'Trauma and attachment, self-harm, regulation, neurodiversity' },
  { title: 'Level 3 Diploma', text: 'Residential Childcare, fully supported' },
  { title: 'Level 5', text: 'Leadership and Management, as you step up' },
];

const SUPPORT = [
  { icon: 'mind', title: 'Clinical psychology', text: 'A clinical team works with every children’s home, with a formulation for each child.' },
  { icon: 'calendar', title: 'Monthly reflective practice', text: 'Protected time with your team and a psychologist.' },
  { icon: 'chat', title: 'Debriefs after hard moments', text: 'We stop, reflect and look after each other.' },
  { icon: 'team', title: 'Regular supervision', text: 'One-to-one time on your work, wellbeing and growth.' },
  { icon: 'home', title: 'A small, stable team', text: 'The same colleagues, so you know who has your back.' },
];

const DAY = [
  { title: 'Morning', text: 'Breakfast together and the school run, with a calm start to the day.' },
  { title: 'Daytime', text: 'Appointments, meetings with social workers and schools, and keeping records up to date.' },
  { title: 'After school', text: 'Football in the garden, a trip to Cannock Chase, clubs and homework.' },
  { title: 'Evening', text: 'Dinner around the table, time to talk, and a settled bedtime.' },
];

const PATH = [
  { title: 'Residential Care Worker', text: 'Induction, then your Level 3.' },
  { title: 'Senior Care Worker', text: 'Lead shifts and guide the team.' },
  { title: 'Deputy Manager', text: 'Help run the home and start your Level 5.' },
  { title: 'Registered Manager', text: 'Lead your own home and team.' },
];

const APPLY = [
  {
    title: 'Complete our application form',
    text: 'Download the form, type into the shaded fields or print it, and email it with your CV.',
  },
  { title: 'Send it to us', text: `Email your form and CV to ${CONTACT.careers.email}, or call us for an informal chat first.` },
  { title: 'Interview', text: 'Meet us, see a home and ask us anything. Bring original certificates for your qualifications.' },
  {
    title: 'Safer recruitment checks',
    text: 'Enhanced DBS with Children’s Barred List check, references, and a full employment history with any gaps explained.',
  },
  { title: 'Induction', text: 'Start with full training and support from an experienced team.' },
];

const FAQS = [
  {
    q: 'Do I need experience?',
    a: 'Not for our Residential Care Worker role. Experience of working with children or young people helps, but the right attitude matters most. Senior and Deputy roles need residential childcare experience.',
  },
  {
    q: 'Do I need a qualification?',
    a: 'No. If you don’t have a Level 3 in residential childcare, we’ll support you to work towards one. Managers are supported through a Level 5.',
  },
  {
    q: 'What are the shifts like?',
    a: 'Most of our children’s homes work two days on, three days off. Deputy Managers work weekdays with some shifts and on-call, and our supported accommodation runs a rolling rota.',
  },
  { q: 'Do I need to drive?', a: 'A full UK driving licence is preferred, as staff drive children to school, appointments and activities.' },
  {
    q: 'What checks will you do?',
    a: 'Every offer is subject to safer recruitment checks: an enhanced DBS with a Children’s Barred List check, references, a full employment history with any gaps explained, and proof of your right to work in the UK.',
  },
];

const FORM = '/documents/harmony-application-form.pdf';

export default function CareersPage() {
  return (
    <>
      <PhotoHero
        kicker="Careers at Harmony"
        title="Build a career, not just a job"
        photo="/images/homes/oak-house/photo-8721.webp"
        alt="The dining room at Oak House, opening to the garden"
      >
        <p>
          Help children who have had a difficult start feel safe, settled and cared for. We’ll train you, support you and
          help you grow.
        </p>
        <p className="cr-hero-contact">
          <a className="btn btn-primary" href="#roles-title">
            See our roles
          </a>
          <a className="btn btn-ghost" href={FORM} download>
            Download application form
          </a>
        </p>
        <p className="small">Now recruiting care workers in {join(TOWNS)}.</p>
      </PhotoHero>

      <section className="section section-tint" aria-labelledby="why-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Why work at Harmony</p>
            <h2 id="why-title">An experienced provider that invests in the people who care</h2>
            <p>
              Since {SITE.founded} we have cared for children and young people with some of the most complex needs in
              residential care, and we have learned that great care depends on great teams. So we keep our homes small, put
              clinical expertise behind every team, and train and promote our own people.
            </p>
          </div>
          <ul className="ab-facts cr-stats">
            {STATS.map((s) => (
              <li key={s.label}>
                <span className="ab-fact-big">{s.big}</span>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="learn-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Learn and grow</p>
            <h2 id="learn-title">Training from day one, qualifications that last</h2>
            <p>
              You don’t need to arrive with all the answers. We give you a full induction, then the specialist training this
              work really needs, and we back you all the way to recognised qualifications.
            </p>
          </div>
          <ol className="pw-list">
            {TRAINING.map((t, i) => (
              <li key={t.title} className="pw-stage">
                <span className="pw-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="pw-title">{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section care-band" aria-labelledby="support-title">
        <div className="wrap">
          <div className="section-head">
            <p className="care-kicker">Support around you</p>
            <h2 id="support-title">You’ll never face the hard days alone</h2>
            <p>This work can be tough. So we build support around our staff, not just our children.</p>
          </div>
          <ul className="cr-support">
            {SUPPORT.map((s) => (
              <li key={s.title}>
                <span className="ab-icon">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="matters-title">
        <div className="wrap ab-split">
          <div>
            <p className="kicker">Why it matters</p>
            <h2 id="matters-title">Small homes where you really make a difference</h2>
            <p>
              Our homes are ordinary family houses with no more than three children. That means time: to cook together, help
              with homework, kick a ball in the garden and really get to know each child.
            </p>
            <p>
              As a key worker you’re at the heart of a child’s plan. Because children stay with us, you see the change you
              help make, and many keep in touch through our lifelong links.
            </p>
          </div>
          <div>
            <h3 className="sub-head-plain">A day on shift</h3>
            <ul className="cr-day">
              {DAY.map((d) => (
                <li key={d.title}>
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="path-title">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Where you could go</p>
            <h2 id="path-title">Start with us. Grow with us.</h2>
            <p>
              Many of our people start as care workers. With training, supervision and qualifications, there’s a real route
              to leading a home of your own.
            </p>
          </div>
          <ol className="hw-cycle">
            {PATH.map((p, i) => (
              <li key={p.title}>
                <span className="hw-cycle-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="roles-title" id="roles">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Roles we recruit for</p>
            <h2 id="roles-title">Find your role</h2>
            <p>Experience helps, but the right attitude matters most. Pay is competitive for the area.</p>
          </div>
          <RoleFinder roles={ROLES} />
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="apply-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="apply-title">How to apply</h2>
          </div>
          <ol className="cr-apply">
            {APPLY.map((a, i) => (
              <li key={a.title}>
                <span className="hw-cycle-num" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="cr-apply-contact">
            <a className="btn btn-primary" href={FORM} download>
              Download application form (PDF)
            </a>
            <a className="btn btn-ghost" href={`mailto:${CONTACT.careers.email}`}>
              {CONTACT.careers.email}
            </a>
            <a className="btn btn-ghost" href={`tel:${CONTACT.careers.tel}`}>
              {CONTACT.careers.phone}
            </a>
          </p>
        </div>
      </section>

      <section className="section" id="apply-cv" aria-labelledby="cv-title">
        <div className="wrap ab-split cr-cv">
          <div>
            <h2 id="cv-title">Quicker: send us your CV</h2>
            <p>Fill in a few details and your email will open ready to send. Attach your CV and we’ll call you for an informal chat.</p>
            <h3 className="sub-head-plain">Common questions</h3>
            <div className="cr-faqs">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <MailForm to={CONTACT.careers.email} {...CV_FORM} />
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="safer-title">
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
          </ul>
        </div>
      </section>
    </>
  );
}
