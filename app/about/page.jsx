import Link from 'next/link';
import PageHero from '@/components/PageHero';
import PersonCard from '@/components/PersonCard';
import CtaBand from '@/components/CtaBand';
import { PEOPLE } from '@/data/people';
import { SITE } from '@/data/site';

export const metadata = {
  title: 'About us',
  description:
    'Harmony Childcare Residential Homes runs small children’s homes and 16+ supported accommodation in Staffordshire. Our values, our purpose and our team.',
};

// Values rewritten from the old About page in plain English (InSynch audit:
// "be a little less formal"). Same substance, nothing added.
const VALUES = [
  {
    title: 'Every child is more than their difficulties',
    text: 'We see the whole child: their interests, strengths and hopes, not only the reasons they came into care.',
  },
  {
    title: 'Education matters',
    text: 'Every child has the right to an education, and we help each one attend, settle and make progress.',
  },
  {
    title: 'Good role models',
    text: 'Our staff show children what healthy routines, respect and kindness look like, every day.',
  },
  {
    title: 'Skills for life',
    text: 'From cooking a meal to managing money, we help young people build the skills they will need as adults.',
  },
  {
    title: 'Children have a voice',
    text: 'Children help shape how their home is run, know their rights and know how to raise a concern.',
  },
  {
    title: 'Family and belonging',
    text: 'We help children stay in touch with the people who matter to them, in line with their care plan.',
  },
];

export default function AboutPage() {
  const leadership = PEOPLE.filter((p) => p.group === 'leadership');
  const managers = PEOPLE.filter((p) => p.group === 'managers');
  return (
    <>
      <PageHero kicker="About us" title="Small homes, built around each child">
        <p>
          Harmony Childcare Residential Homes cares for children and young people who cannot live with their families. We
          run small children’s homes for children aged 8 to 18, and supported accommodation for young people aged 16 to 18
          who are looked after or leaving care. All of our homes are in {SITE.region}.
        </p>
      </PageHero>

      <section className="section">
        <div className="wrap prose-block">
          <h2>Who we care for</h2>
          <p>
            Most of the children we look after have had a difficult start in life. Many have experienced trauma, loss or
            several placement moves, and some find it hard to manage their feelings and behaviour. Some also have learning
            needs.
          </p>
          <p>
            We offer medium and long-term homes. Because each children’s home has no more than three children, we can take
            care over who lives together, and every child gets the time and attention they need.
          </p>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="values-title">What we believe</h2>
          </div>
          <ul className="card-grid">
            {VALUES.map((v) => (
              <li key={v.title} className="card">
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="our-team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="team-title">Our team</h2>
            <p>
              Each children’s home has a Registered Manager, a Deputy Manager and its own permanent care team, supported by
              our central team.
            </p>
          </div>
          <h3 className="sub-head">Leadership</h3>
          <div className="people-grid">
            {leadership.map((p) => (
              <PersonCard key={p.id} person={p} />
            ))}
          </div>
          <h3 className="sub-head">Registered Managers</h3>
          <div className="people-grid">
            {managers.map((p) => (
              <PersonCard key={p.id} person={p} />
            ))}
          </div>
          <p>
            Want to join us? <Link href="/careers">See our roles</Link>.
          </p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap prose-block">
          <h2>Registration</h2>
          <p>
            {SITE.legalName} (company number {SITE.companyNumber}) is the registered provider for each of our homes. Our
            children’s homes are registered with Ofsted under the Children’s Homes (England) Regulations 2015, and Brook
            House is registered as supported accommodation. You can read each home’s latest Ofsted position on our{' '}
            <Link href="/documents">Ofsted reports page</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
