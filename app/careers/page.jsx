import PhotoHero from '@/components/PhotoHero';
import Icon from '@/components/Icon';
import Photo from '@/components/Photo';
import { STAFF_QUOTES } from '@/data/staff-quotes';
import { AI_PHOTOS } from '@/data/ai-photos';
import RoleFinder from '@/components/RoleFinder';
import MailForm from '@/components/MailForm';
import { ROLES } from '@/data/vacancies';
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
// Later 16 Dec (Sam: wording had drifted from Nusrat's): their linking
// sentences restored to why us, training, support, small homes and the career
// path; their five "how to apply" steps replace our three cards. "Pay is
// competitive for the area" removed: not theirs and not sourced. "Lifelong
// links" is their wording, to confirm (HAR-010). Left out: Abacus by name, the
// 15 months / 70% figures (pending evidence), "within five working days".
// Design, later 16 Dec (Sam: some of their sections look better): borrowed
// their training and support panels (purple and yellow), the yellow day-on-
// shift band, the rising career staircase and role cards with an icon header.
// Kept ours: photo hero, inline titles, compact apply. Their house drawing and
// the children's photo were left out. Spacing kept tighter than theirs.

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

const STEPS = [
  { title: 'Complete our application form', text: 'Download the form, type into the shaded fields or print it.' },
  { title: 'Send it to us', text: 'Email your form and CV to us, or call us for an informal chat first.' },
  { title: 'Interview', text: 'Meet us, see a home and ask us anything. Bring original certificates for your qualifications.' },
  { title: 'Safer recruitment checks', text: 'Enhanced DBS with Children’s Barred List check, references, and a full employment history with any gaps explained.' },
  { title: 'Induction', text: 'Start with full training and support from an experienced team.' },
];

export default function CareersPage() {
  return (
    <>
      <PhotoHero
        kicker="Careers at Harmony"
        title="Build a career, not just a job"
        photo={AI_PHOTOS['willows-painting'].src}
        alt="Illustration: a member of staff and a child painting plant pots at the dining table at The Willows"
        ai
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
              promote our own people. When you join Harmony, you join a team that knows this work and will back you to do
              it well.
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
            <div className="cr-panel cr-panel-purple">
              <p className="cr-panel-kicker">Learn and grow</p>
              <h3 className="cr-panel-title">Training from day one, qualifications that last</h3>
              <p className="cr-sub-intro">
                You don’t need to arrive with all the answers. We give you a full induction, then the specialist training this
                work really needs, and we back you all the way to recognised qualifications.
              </p>
              <ol className="cr-timeline">
                {TRAINING.map((t, i) => (
                  <li key={t.title}>
                    <span className="cr-tl-num" aria-hidden="true">{i + 1}</span>
                    <strong>{t.title}</strong>
                    <span>{t.text}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="cr-panel cr-panel-yellow">
              <p className="cr-panel-kicker">Support around you</p>
              <h3 className="cr-panel-title">You’ll never face the hard days alone</h3>
              <p className="cr-sub-intro">This work can be tough. So we build support around our staff, not just our children.</p>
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

      <section className="section section-tight" aria-labelledby="day-title">
        <div className="wrap">
          <div className="cr-dayband">
            <div className="cr-day-head">
              <div>
                <h2 id="day-title" className="bv-title">
                  <span className="oc-tag oc-tag-dark oc-tag-stack">No two days are the same</span> Small homes where you really
                  make a difference
                </h2>
                <p>
                  Our homes are ordinary family houses with no more than three children. That means time to cook together, help
                  with homework, kick a ball in the garden and really get to know each child.
                </p>
                <p>
                  As a key worker you’re at the heart of a child’s plan. Because children stay with us, you see the change you
                  help make, and many keep in touch through our lifelong links.
                </p>
              </div>
              <figure className="cr-day-fig">
                {/* Sam, 17 Dec 2026: a real photo from The Willows replaces the AI image. */}
                <Photo
                  src="/images/homes/the-willows/life/cookies.webp"
                  alt="Homemade cookies, fresh out of the oven, at The Willows"
                  sizes="(max-width: 760px) 100vw, 40vw"
                  className="cr-day-photo"
                />
              </figure>
            </div>
            <h3 className="visually-hidden">A day on shift</h3>
            <ol className="cr-day-cards">
              {DAY.map((d) => (
                <li key={d.title}>
                  <span className="cr-day-when">{d.title}</span>
                  <span>{d.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Sam, 17 Dec 2026: staff in their own words (data/staff-quotes.js). */}
      <section className="section" aria-labelledby="team-title">
        <div className="wrap">
          <h2 id="team-title" className="bv-title">
            <span className="oc-tag oc-tag-dark">From our team</span> What it’s like to work here
          </h2>
          <ul className="pro-quotes cr-voices">
            {STAFF_QUOTES.map((q) => (
              <li key={q.id} className={q.featured ? 'cr-voice-featured' : undefined}>
                <figure>
                  <blockquote>
                    <p>{q.text}</p>
                  </blockquote>
                  <figcaption>
                    {q.photo ? (
                      <img className="cr-voice-photo" src={q.photo} alt="" width="48" height="48" />
                    ) : (
                      <span className="cr-voice-initial" aria-hidden="true">
                        {q.name[0]}
                      </span>
                    )}
                    <span>
                      {q.name}
                      <small>{q.where}</small>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section cr-pathband" aria-labelledby="path-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="path-title" className="bv-title">
              <span className="oc-tag">Where you could go</span> Start with us. Grow with us.
            </h2>
            <p>
              Many of our people start as care workers. With training, supervision and qualifications, there’s a real route to
              leading a home of your own.
            </p>
          </div>
          <ol className="cr-stairs">
            {PATH.map((p, i) => (
              <li key={p.title}>
                <span className="cr-step-tag">Step {i + 1}</span>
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
            <p>Experience helps, but the right attitude matters most. We’re always keen to hear from steady, patient and kind people.</p>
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
          <ol className="hw-cycle cr-steps">
            {STEPS.map((st, i) => (
              <li key={st.title}>
                <span className="hw-cycle-num" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
                {i === 0 && (
                  <a className="cr-step-link" href={FORM} download>
                    Download the form (PDF)
                  </a>
                )}
                {i === 1 && (
                  <>
                    <a className="cr-step-link" href={`mailto:${CONTACT.careers.email}`}>
                      Email us
                    </a>
                    <a className="cr-step-link" href={`tel:${CONTACT.careers.tel}`}>
                      {CONTACT.careers.phone}
                    </a>
                  </>
                )}
              </li>
            ))}
          </ol>
          <div className="ab-split cr-cv">
            <div>
              <h3 id="cv-title" className="cr-sub">Send us your CV</h3>
              <p>Quicker? Fill in a few details and your email will open ready to send. Attach your CV and we’ll call you.</p>
              <h3 className="cr-sub">Common questions</h3>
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
          <p className="cr-safer">
            We are committed to safer recruitment and to equal opportunities for our staff and for the children and young people
            in our care.
          </p>
        </div>
      </section>
    </>
  );
}
