import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { clothingStore, JsonLd } from '@/lib/jsonld';
import { pageMeta, pages } from '@/lib/seo';
import { IS_LIVE } from '@/lib/site';

export const metadata: Metadata = pageMeta(pages.home.path, pages.home.title, pages.home.description);

export default function Home() {
  return (
    <>
      {IS_LIVE ? <JsonLd data={clothingStore()} /> : null}
      <Hero />
    </>
  );
}
