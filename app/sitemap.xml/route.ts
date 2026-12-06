import { lastModified } from '@/lib/seo';
import { absUrl, IS_LIVE } from '@/lib/site';

// Demo mode: 404, there is no sitemap. Live mode: the four public pages with their real last-modified dates.
export function GET() {
  if (!IS_LIVE) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  const urls = (Object.keys(lastModified) as (keyof typeof lastModified)[])
    .map((path) => `  <url>\n    <loc>${absUrl(path)}</loc>\n    <lastmod>${lastModified[path]}</lastmod>\n  </url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
