import type { Metadata } from 'next';
import Link from 'next/link';
import { PineStrip } from '@/components/PineStrip';
import { Print } from '@/components/Print';
import { ReservedSlot } from '@/components/ReservedSlot';
import { business, captions, reviews, secondShop } from '@/content/facts';
import { breadcrumb, JsonLd } from '@/lib/jsonld';
import { pageMeta, pages } from '@/lib/seo';
import { IS_LIVE } from '@/lib/site';

export const metadata: Metadata = pageMeta(pages.meet.path, pages.meet.title, pages.meet.description);

// Each step is backed by Dawn's own words or a real review
const steps = [
  { title: 'Tell her where you are headed.', quote: captions.boots, source: "From Dawn's Facebook posts" },
  {
    title: 'She pulls pieces and shows you ways to wear them.',
    quote: reviews.jessica.excerpt,
    source: `${reviews.jessica.name}, via Facebook, ${reviews.jessica.date}`,
  },
  { title: 'Walk out with the whole look.', quote: captions.cropCardi, source: "From Dawn's Facebook posts" },
];

export default function MeetDawnPage() {
  return (
    <>
      {IS_LIVE ? <JsonLd data={breadcrumb('/meet-dawn', 'Meet Dawn')} /> : null}
      <section aria-labelledby="meet-title" className="wrap grid-12 gap-y-10 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="lg:col-span-6">
          <h1 id="meet-title" className="type-h1">Meet Dawn, owner of Style by Dawn</h1>
          <p className="type-lede mt-5 measure">{business.historyLine}</p>
          <div className="mt-6 space-y-4 measure">
            <p>
              She grew up in {business.county}, and her shop is a block off the square in Leonardtown, inside {business.market} on
              Duke Street. Stop in and she will help you put the whole outfit together.
            </p>
            {/* DRAFT: secondShop. Confirm with Dawn before this shows in live mode */}
            {IS_LIVE ? null : (
              <p>
                She also has {secondShop.name}, inside {secondShop.inside} at {secondShop.address}.
              </p>
            )}
          </div>
          <figure className="mt-10 border-l-2 border-sage-plaque pl-5">
            <blockquote className="type-h2">&ldquo;{business.aim}&rdquo;</blockquote>
            <figcaption className="type-small mt-3 text-ink-soft">Dawn, on her Facebook page</figcaption>
          </figure>
        </div>
        {IS_LIVE ? null : (
          <ReservedSlot
            label="Reserved for Dawn: a photo of her in the shop."
            className="aspect-[4/5] w-full max-w-[320px] lg:col-span-4 lg:col-start-8 lg:self-start"
          />
        )}
      </section>

      <section aria-labelledby="how-title" className="wrap pb-14 lg:pb-20">
        <h2 id="how-title" className="type-h2">Three steps, one whole look.</h2>
        <ol className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line-strong pt-5">
              <span aria-hidden="true" className="font-display text-[3rem] leading-none text-berry">
                {i + 1}
              </span>
              <h3 className="type-h3 mt-3">{s.title}</h3>
              <figure className="mt-4">
                <blockquote>&ldquo;{s.quote}&rdquo;</blockquote>
                <figcaption className="type-small mt-2 text-ink-soft">{s.source}</figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="stiffany-title" className="bg-sage-tint">
        <div className="wrap grid-12 items-center gap-y-8 py-14 lg:py-20">
          <div className="lg:col-span-6">
            <h2 id="stiffany-title" className="type-h2">And Stiffany.</h2>
            <p className="type-lede mt-4 measure">
              {business.mannequin} is the mannequin at the front of the shop. Dawn dresses her in pieces from the shop, so you can see a whole
              look before you try it on.
            </p>
            <Link href="/#stiffany" className="link tap mt-4 font-semibold">
              Watch her get dressed on the home page
            </Link>
          </div>
          <figure className="reveal w-full max-w-[318px] lg:col-span-4 lg:col-start-8">
            <Print photo="04" width={300} sizes="300px" />
            <figcaption className="caption">Taupe ribbed midi, cream coat</figcaption>
          </figure>
        </div>
      </section>

      <PineStrip />
    </>
  );
}
