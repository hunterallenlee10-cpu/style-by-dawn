import { HoldButton } from '@/components/hold/HoldButton';
import { captions } from '@/content/facts';
import { stiffanyItem } from '@/lib/hold';
import { StiffanyReveal } from './StiffanyReveal';

// Signature moment one (BUILD-SPEC 4.4 and 5.1). The one sage-tint band on the home page.
export function Stiffany() {
  return (
    <section id="stiffany" aria-labelledby="stiffany-title" className="bg-sage-tint">
      <div className="stiffany-grid wrap section">
        <div className="[grid-area:head]">
          <h2 id="stiffany-title" className="type-h2">Meet Stiffany.</h2>
          <p className="type-lede mt-4 measure">She lives at the front of the shop and gets dressed before anyone else.</p>
        </div>
        <div className="[grid-area:photo]">
          <StiffanyReveal />
        </div>
        <div className="[grid-area:quote]">
          <figure>
            <blockquote className="type-lede italic">&ldquo;{captions.stiffany}&rdquo;</blockquote>
            <figcaption className="type-small mt-1 text-ink-soft">From Dawn&apos;s Facebook post</figcaption>
          </figure>
          <HoldButton item={stiffanyItem} className="btn btn-primary mt-6">
            Hold Stiffany&apos;s look
          </HoldButton>
        </div>
      </div>
    </section>
  );
}
