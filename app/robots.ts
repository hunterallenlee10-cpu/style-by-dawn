import type { MetadataRoute } from 'next';
import { absUrl, IS_LIVE } from '@/lib/site';

// Demo: everything disallowed (and every response also carries X-Robots-Tag: noindex, nofollow).
// Live: crawling allowed and the sitemap is listed.
export default function robots(): MetadataRoute.Robots {
  if (IS_LIVE) return { rules: [{ userAgent: '*', allow: '/', disallow: '/palette' }], sitemap: absUrl('/sitemap.xml') };
  return { rules: [{ userAgent: '*', disallow: '/' }] };
}
