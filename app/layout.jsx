import '@fontsource-variable/nunito';
import './globals.css';
import Header from '@/components/Header';
import { HOMES } from '@/data/homes';
import Footer from '@/components/Footer';
import { SITE } from '@/data/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Harmony Childcare Residential Homes | Children’s homes in Staffordshire',
    template: '%s | Harmony Childcare Residential Homes',
  },
  description:
    'Small children’s homes and 16+ supported accommodation in Staffordshire, working with local authorities to give children a settled, caring home.',
  // Not indexed until the site moves to harmonycrh.co.uk (SITE_LIVE=true).
  robots: SITE.live ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: SITE.fullName, locale: 'en_GB', type: 'website' },
};

export const viewport = { themeColor: '#5A4A79' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header homes={HOMES.map((h) => ({ slug: h.slug, name: h.name, town: h.town }))} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
