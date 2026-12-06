import type { Metadata } from 'next';
import { ClosingBand } from '@/components/home/ClosingBand';
import { Faq } from '@/components/home/Faq';
import { Gifts } from '@/components/home/Gifts';
import { Hero } from '@/components/home/Hero';
import { KindWords } from '@/components/home/KindWords';
import { NewIn } from '@/components/home/NewIn';
import { Occasions } from '@/components/home/Occasions';
import { ProofStrip } from '@/components/home/ProofStrip';
import { Stiffany } from '@/components/home/Stiffany';
import { clothingStore, JsonLd } from '@/lib/jsonld';
import { pageMeta, pages } from '@/lib/seo';
import { IS_LIVE } from '@/lib/site';

export const metadata: Metadata = pageMeta(pages.home.path, pages.home.title, pages.home.description);

export default function Home() {
  return (
    <>
      {IS_LIVE ? <JsonLd data={clothingStore()} /> : null}
      <Hero />
      <ProofStrip />
      <Stiffany />
      <Occasions />
      <NewIn />
      <Gifts />
      <KindWords />
      <Faq />
      <ClosingBand />
    </>
  );
}
