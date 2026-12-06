import type { Metadata } from 'next';
import { absUrl } from './site';

// Next merges metadata shallowly: a page's openGraph or twitter object replaces the layout's
// entirely, so every page carries the full set (image, card type, site name).
export const ogImage = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: "Style by Dawn, Be your best you. The shopfront inside Shepherd's Old Field Market",
};

// Title, description, self-referencing canonical, Open Graph and Twitter card for one page.
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absUrl(path) },
    openGraph: { type: 'website', siteName: 'Style by Dawn', locale: 'en_US', url: absUrl(path), title, description, images: [ogImage] },
    twitter: { card: 'summary_large_image', title, description, images: [ogImage.url] },
  };
}

export const pages = {
  home: {
    path: '/',
    title: "Women's Boutique in Leonardtown, MD | Style by Dawn",
    description:
      "Style by Dawn is a women's boutique inside Shepherd's Old Field Market on Duke Street in Leonardtown, MD. Affordable fashion, styled by Dawn.",
  },
  new: {
    path: '/new',
    title: 'New Arrivals | Style by Dawn, Leonardtown Boutique',
    description:
      'See the latest pieces Dawn has posted from her Leonardtown boutique: sweaters, jackets, dresses, denim, bags and gifts. Ask her to hold one.',
  },
  meet: {
    path: '/meet-dawn',
    title: 'Meet Dawn | Style by Dawn, Leonardtown, MD',
    description:
      "Dawn has run boutiques at Shepherd's Old Field Market in Leonardtown since it opened in 2016. Meet the owner of Style by Dawn and Stiffany.",
  },
  visit: {
    path: '/visit',
    title: 'Visit Style by Dawn | SOF Market, Duke St, Leonardtown',
    description:
      'Find Style by Dawn at 22725 Duke Street, Leonardtown, MD 20650, inside SOF Market. Open Tue to Sat 10 AM to 7 PM, Sun 11 AM to 5 PM.',
  },
} as const;

// Real last-modified dates for the sitemap. Update when a page's content changes.
export const lastModified = {
  '/': '2026-12-06',
  '/new': '2026-12-06',
  '/meet-dawn': '2026-12-06',
  '/visit': '2026-12-06',
} as const;
