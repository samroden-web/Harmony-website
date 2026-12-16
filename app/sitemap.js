import { SITE } from '@/data/site';
import { HOMES } from '@/data/homes';
import { ROLES } from '@/data/vacancies';

const PAGES = ['', '/about', '/our-homes', '/how-we-care', '/referrals', '/careers', '/documents', '/faqs', '/contact', '/safeguarding', '/complaints', '/privacy', '/accessibility'];

export default function sitemap() {
  return [...PAGES, ...HOMES.map((h) => `/our-homes/${h.slug}`), ...ROLES.map((r) => `/careers/${r.id}`)].map((p) => ({ url: `${SITE.url}${p}` }));
}
