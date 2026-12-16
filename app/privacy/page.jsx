import PageHero from '@/components/PageHero';
import { SITE, CONTACT } from '@/data/site';

export const metadata = {
  title: 'Privacy notice',
  description: 'How Harmony Childcare Residential Homes collects, uses and protects personal information, and your rights.',
};

// Drafted 5 Nov 2026 for sign-off (tracker: Privacy notice). ICO registration
// ZB552968 (certificate in Harmony Properties/The Hollies, valid to 31 May 2027;
// the register still shows the old Shrewsbury address).
export default function PrivacyPage() {
  return (
    <>
      <PageHero kicker="Privacy" title="Privacy notice" />
      <section className="section">
        <div className="wrap prose-block">
          <h2>Who we are</h2>
          <p>
            {SITE.legalName} (company number {SITE.companyNumber}), {SITE.registeredOffice}, is the data controller for the
            personal information described here. We are registered with the Information Commissioner’s Office, reference
            ZB552968. You can contact us about privacy at{' '}
            <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a>.
          </p>

          <h2>This website</h2>
          <p>
            This website does not use advertising cookies, analytics or tracking tools. Our hosting provider keeps
            short-term technical logs (such as IP addresses) to run the site securely.
          </p>
          <p>
            Our referral, contact and CV forms do not store anything on the website. When you press send, your own email
            app opens with your answers filled in, and nothing reaches us until you send that email. Referrers should use
            their secure work email and give initials rather than a child’s full name.
          </p>
          <p>Our 360° tours are hosted by Immoviewer, and open on their website.</p>

          <h2>Information we hold</h2>
          <ul className="tick-list">
            <li>
              <strong>Referrals:</strong> information about children and young people that local authorities send us so we
              can decide whether we can offer a place, and to care for them if we do.
            </li>
            <li>
              <strong>Children and young people in our care:</strong> the records we must keep under the Children’s Homes
              (England) Regulations 2015 and the rules for supported accommodation.
            </li>
            <li>
              <strong>Job applicants and staff:</strong> applications, references and the checks needed for safer
              recruitment, including DBS checks.
            </li>
            <li>
              <strong>Enquiries:</strong> your name, contact details and what you tell us when you call or email.
            </li>
          </ul>

          <h2>Why we use it</h2>
          <p>
            We use personal information to provide safe care, to meet our legal duties (including to Ofsted and placing
            local authorities), to recruit safely and to answer enquiries. Where we handle sensitive information, such as
            health information or information about children, we do so because the law requires or allows it for providing
            social care and keeping children safe.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We share information only where we need to: with placing local authorities, Ofsted, health and education
            services, the police where a child is at risk, and the companies that support our systems under contract. We do
            not sell personal information.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep information for as long as we need it and for the periods set by law. Children’s case records are kept
            for the periods the regulations require.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask to see the information we hold about you, and ask us to correct it, delete it or limit how we use
            it, subject to our legal duties. To make a request, email{' '}
            <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a>. If you are unhappy with how we have
            handled your information, you can complain to the Information Commissioner’s Office at{' '}
            <a href="https://ico.org.uk/make-a-complaint/" rel="noopener">
              ico.org.uk
            </a>
            .
          </p>
          <p className="small">Last updated December 2026.</p>
        </div>
      </section>
    </>
  );
}
