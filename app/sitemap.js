import { SITE } from '@/data/site';
import { HOMES } from '@/data/homes';

const PAGES = ['', '/about', '/our-homes', '/how-we-care', '/referrals', '/careers', '/documents', '/faqs', '/contact', '/safeguarding', '/complaints', '/privacy', '/accessibility'];

export default function sitemap() {
  return [...PAGES, ...HOMES.map((h) => `/our-homes/${h.slug}`)].map((p) => ({ url: `${SITE.url}${p}` }));
}
