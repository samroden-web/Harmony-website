import { SITE } from '@/data/site';

// Closed to search engines until SITE_LIVE=true (set at domain switch-over).
export default function robots() {
  return SITE.live
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE.url}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
