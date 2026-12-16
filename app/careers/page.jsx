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
// Later 16 Dec: cut from 9 sections to 6 in their order (Sam agreed): why us
// (stats, training and support together), a day on shift, career path, roles,
// then one Apply section (three ways to apply, CV form, FAQs folded, safer
// recruitment in one line). Nothing removed, just less to scroll.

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

const AFTER = 'After you apply: an informal chat, an interview at one of our homes (bring original certificates), safer recruitment checks, then a full induction.';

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
            <h2 id="why-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">Why work at Harmony</span> An experienced provider that invests in the people who care
            </h2>
            <p>
              Since {SITE.founded} we have cared for children with some of the most complex needs in residential care. Great
              care depends on great teams, so we keep homes small, put clinical expertise behind every team, and train and
              promote our own people.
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
          <div className="cr-why-cols">
            <div>
              <h3 className="cr-sub">Training from day one</h3>
              <ol className="cr-train">
                {TRAINING.map((t, i) => (
                  <li key={t.title}>
                    <span className="rf-strip-num" aria-hidden="true">{i + 1}</span>
                    <div>
                      <strong>{t.title}</strong>
                      <span>{t.text}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="cr-sub">You’ll never face the hard days alone</h3>
              <ul className="cr-support-list">
                {SUPPORT.map((s) => (
                  <li key={s.title}>
                    <span className="ab-icon">
                      <Icon name={s.icon} />
                    </span>
                    <div>
                      <strong>{s.title}</strong>
                      <span>{s.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="day-title">
        <div className="wrap ab-split">
          <div>
            <h2 id="day-title" className="bv-title">
              <span className="oc-tag oc-tag-dark oc-tag-stack">No two days are the same</span> Small homes where you really make a difference
            </h2>
            <p>
              Our homes are ordinary family houses with no more than three children. That means time to cook together, help
              with homework and really get to know each child. Because children stay with us, you see the change you help
              make.
            </p>
          </div>
          <ul className="cr-day">
            {DAY.map((d) => (
              <li key={d.title}>
                <strong>{d.title}</strong>
                <span>{d.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="path-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="path-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">Where you could go</span> Start with us. Grow with us.
            </h2>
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
            <h2 id="roles-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">Roles we recruit for</span> Find your role
            </h2>
            <p>Experience helps, but the right attitude matters most. Pay is competitive for the area.</p>
          </div>
          <RoleFinder roles={ROLES} />
        </div>
      </section>

      <section className="section section-tint" id="apply-cv" aria-labelledby="apply-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="apply-title" className="bv-title">
              <span className="oc-tag oc-tag-dark">Apply</span> Ready to make a lasting difference?
            </h2>
          </div>
          <ul className="cr-ways">
            <li>
              <h3>Fill in our application form</h3>
              <p>Type into it or print it, then email it with your CV.</p>
              <a className="btn btn-primary" href={FORM} download>
                Download the form (PDF)
              </a>
            </li>
            <li>
              <h3>Send us your CV</h3>
              <p>The quickest way. Use the short form below and attach your CV.</p>
              <a className="btn btn-secondary" href="#cv-title">
                Send your CV
              </a>
            </li>
            <li>
              <h3>Call for a chat</h3>
              <p>Not sure which role suits you? Talk to us first.</p>
              <a className="btn btn-ghost" href={`tel:${CONTACT.careers.tel}`}>
                {CONTACT.careers.phone}
              </a>
            </li>
          </ul>
          <div className="ab-split cr-cv">
            <div>
              <h3 id="cv-title" className="cr-sub">Send us your CV</h3>
              <p>Fill in a few details and your email will open ready to send. Attach your CV and we’ll call you.</p>
              <h3 className="cr-sub">Common questions</h3>
              <div className="cr-faqs">
                {FAQS.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
              <p className="small cr-after">{AFTER}</p>
            </div>
            <MailForm to={CONTACT.careers.email} {...CV_FORM} />
          </div>
          <p className="cr-safer">
            <strong>Safer recruitment:</strong> every offer depends on {ALL_ROLES_NEED.map((n) => n.charAt(0).toLowerCase() + n.slice(1)).join('; ')}. We are committed to equal opportunities.
          </p>
        </div>
      </section>
    </>
  );
}
