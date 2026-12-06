import Link from 'next/link';
import { HoldButton } from '@/components/hold/HoldButton';
import { Print, printWidth } from '@/components/Print';
import { homeNewIn } from '@/content/pieces';
import { photos } from '@/content/photos';
import { pieceItem } from '@/lib/hold';

const H = 320; // print height on desktop; widths follow each photo's shape
const MAT = 18;

// BUILD-SPEC 4.6. A contact sheet: two rows of three at true size on desktop, two columns on phones.
export function NewIn() {
  return (
    <section aria-labelledby="newin-title" className="wrap section">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 id="newin-title" className="type-h2">New on the racks.</h2>
        <p className="text-ink-soft">Tap a piece and Dawn will hold it for you.</p>
      </div>
      <ul className="contact-sheet mt-8">
        {homeNewIn.map((id) => {
          const ph = photos[id];
          const w = printWidth(ph, Math.round(H * (ph.width / ph.height)));
          return (
            <li key={id} className="reveal" style={{ '--w': `${w + MAT}px` } as React.CSSProperties}>
              <HoldButton item={pieceItem(id)} className="tile" label={`Hold it: ${ph.caption}`}>
                <Print photo={ph} width={w} sizes={`(min-width: 1024px) ${w}px, (min-width: 768px) 30vw, 46vw`} />
                <span className="caption flex flex-wrap justify-between gap-x-3">
                  <span>{ph.caption}</span>
                  <span className="tile-cta" aria-hidden="true">Hold it</span>
                </span>
              </HoldButton>
            </li>
          );
        })}
      </ul>
      <Link href="/new" className="btn btn-outline mt-10">
        See everything new
      </Link>
    </section>
  );
}
