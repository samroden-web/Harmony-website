import PageHero from '@/components/PageHero';
import { CONTACT } from '@/data/site';

export const metadata = {
  title: 'Accessibility',
  description: 'How we have made this website accessible, and how to ask for information in another format.',
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHero kicker="Accessibility" title="Accessibility statement" />
      <section className="section">
        <div className="wrap prose-block">
          <p>
            We want everyone to be able to use this website, including people who use screen readers, keyboard navigation
            or magnification. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
          </p>
          <h2>What we have done</h2>
          <ul className="tick-list">
            <li>Text and background colours are checked for contrast</li>
            <li>Every image has a text description, or is marked as decorative</li>
            <li>The site works with a keyboard alone, with a visible focus outline</li>
            <li>Headings are in a logical order, and pages work on small screens and when zoomed in</li>
            <li>No information is only available in a picture or a download: each home’s fact sheet repeats what is on its web page</li>
          </ul>
          <h2>Other formats</h2>
          <p>
            If you need information from this website in another format, such as large print or easy read, or our
            children’s guides in a different format, email{' '}
            <a href={`mailto:${CONTACT.general.email}`}>{CONTACT.general.email}</a>.
          </p>
          <h2>Tell us about a problem</h2>
          <p>
            If something on the site does not work for you, please email us and tell us the page and what went wrong. We
            will fix it as soon as we can.
          </p>
          <p className="small">Last reviewed December 2026.</p>
        </div>
      </section>
    </>
  );
}
