import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PieceGrid } from '@/components/new/PieceGrid';
import { PineStrip } from '@/components/PineStrip';
import { isCategory } from '@/content/pieces';
import { breadcrumb, JsonLd } from '@/lib/jsonld';
import { pageMeta, pages } from '@/lib/seo';
import { IS_LIVE } from '@/lib/site';

export const metadata: Metadata = pageMeta(pages.new.path, pages.new.title, pages.new.description);

async function Filtered({ searchParams }: { searchParams: Promise<{ c?: string | string[] }> }) {
  const { c } = await searchParams;
  return <PieceGrid active={isCategory(c) ? c : 'all'} />;
}

export default function NewPage({ searchParams }: { searchParams: Promise<{ c?: string | string[] }> }) {
  return (
    <>
      {IS_LIVE ? <JsonLd data={breadcrumb('/new', 'New in')} /> : null}
      <section aria-labelledby="new-title" className="wrap pt-10 pb-16 lg:pt-16 lg:pb-24">
        <h1 id="new-title" className="type-h1">New at Style by Dawn</h1>
        <p className="type-lede mt-5 measure">
          The latest pieces Dawn has posted from the shop inside Shepherd&apos;s Old Field Market in Leonardtown. See something you
          like? Ask her to hold it in your size.
        </p>
        <div className="mt-8">
          {/* The static shell shows every piece; a filtered link streams its own list into the same place */}
          <Suspense fallback={<PieceGrid active="all" />}>
            <Filtered searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
      <PineStrip />
    </>
  );
}
