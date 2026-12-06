import type { Metadata } from 'next';
import { Print } from '@/components/Print';
import { ReservedSlot } from '@/components/ReservedSlot';
import { StringLights } from '@/components/StringLights';
import { Wordmark } from '@/components/Wordmark';
import { contrast, pairs, tokens } from '@/lib/contrast';
import { IS_LIVE } from '@/lib/site';

// Private design board (BUILD-SPEC 10.1). Not in the nav or the sitemap, noindex in both modes.
export const metadata: Metadata = { title: { absolute: 'Palette | Style by Dawn' }, robots: { index: false, follow: false } };

const type = [
  ['type-display', 'Display, Caslon 44 to 88', 'Be your best you.'],
  ['type-h1', 'H1, Caslon 36 to 64', 'See it on Stiffany.'],
  ['type-h2', 'H2, Caslon 28 to 44', 'Where are you headed?'],
  ['type-h3', 'H3, Instrument Sans 600, 22 to 28', 'A day in town'],
  ['type-lede', 'Lede, 18 to 21', "Women's fashion at affordable prices, styled by Dawn herself."],
  ['', 'Body, 16 to 17', 'Text Dawn and she will tell you what is in today.'],
  ['type-small', 'Small, 14', 'No. 03 Pink plaid shacket'],
] as const;

export default function PalettePage() {
  return (
    <div className="wrap section space-y-16">
      <h1 className="type-h1">Palette: String Lights on Duke Street</h1>

      <section aria-labelledby="sw">
        <h2 id="sw" className="type-h2">Colour tokens</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {Object.entries(tokens).map(([name, hex]) => (
            <li key={name}>
              <div className="h-16 rounded-card border border-line" style={{ background: `var(--color-${name})` }} />
              <p className="type-small mt-2">{name}</p>
              <p className="type-small text-ink-soft">{hex}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cp">
        <h2 id="cp" className="type-h2">Contrast pairs in use</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pairs.map(([fg, bg, use, min]) => {
            const c = contrast(tokens[fg], tokens[bg]);
            return (
              <li key={fg + bg} className="rounded-card border border-line p-4" style={{ background: tokens[bg], color: tokens[fg] }}>
                <p className="font-semibold">{fg} on {bg}</p>
                <p className="type-small">{c.toFixed(2)} : 1, {use}, needs {min}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="ty">
        <h2 id="ty" className="type-h2">Type scale</h2>
        <div className="mt-6 space-y-6">
          {type.map(([cls, label, sample]) => (
            <div key={label} className="grid gap-2 border-t border-line pt-4 lg:grid-cols-12">
              <p className="type-small text-ink-soft lg:col-span-3">{label}</p>
              <p className={`${cls} lg:col-span-9`}>{sample}</p>
            </div>
          ))}
          <p className="caps text-sage-ink">Caps label, three places only</p>
        </div>
      </section>

      <section aria-labelledby="bt" className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 id="bt" className="type-h2">Buttons and chips</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary">Hold it for me</button>
            <button type="button" className="btn btn-outline">Get directions</button>
            <a href="#bt" className="link tap">A text link</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" className="chip">S</button>
            <button type="button" className="chip" aria-pressed="true">M</button>
            <button type="button" className="chip" disabled>Closed</button>
          </div>
        </div>
        <div className="on-pine rounded-card bg-pine p-8 text-paper">
          <p className="type-h2">On pine</p>
          <p className="mt-2 text-on-dark-soft">Secondary text on pine.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn btn-primary">Hold it for me</button>
            <button type="button" className="btn btn-outline">Get directions</button>
          </div>
          <StringLights tone="pine" className="mt-8 w-full" />
        </div>
      </section>

      <section aria-labelledby="pr" className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="pr" className="type-h2">A print</h2>
          <p className="mt-4 text-ink-soft">True size or smaller: capped at half the natural width. Mat, keyline, grain, warmth.</p>
          <StringLights className="mt-8 w-full" />
        </div>
        <figure className="lg:col-span-4">
          <Print photo="06" width={320} sizes="320px" />
          <figcaption className="caption"><b>No. 03</b> Pink plaid shacket</figcaption>
        </figure>
        <div className="space-y-4 lg:col-span-4">
          {!IS_LIVE ? <ReservedSlot label="Reserved for Dawn: a photo of her in the shop" className="aspect-[4/5] w-full max-w-80" /> : null}
          <Wordmark className="h-16 w-auto text-ink" />
        </div>
      </section>
    </div>
  );
}
