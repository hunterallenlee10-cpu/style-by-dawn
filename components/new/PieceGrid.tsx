import { HoldButton } from '@/components/hold/HoldButton';
import { Print } from '@/components/Print';
import { monthYear, piecesIn } from '@/content/pieces';
import type { Category } from '@/content/photos';
import { photos } from '@/content/photos';
import { pieceItem } from '@/lib/hold';
import { Filters } from './Filters';

const W = 274; // largest print width: a quarter of the 1240px wrap at lg (mat included), far under every printMax

// BUILD-SPEC 4.13: a contact sheet, four columns on desktop, two on phones
export function PieceGrid({ active }: { active: Category | 'all' }) {
  const list = piecesIn(active);
  return (
    <>
      <Filters active={active} count={list.length} />
      <ul className="piece-sheet mt-8">
        {list.map((p, i) => {
          const ph = photos[p.photo];
          const date = monthYear(p.postedOn);
          return (
            <li key={p.photo} className={i >= 4 ? 'reveal' : undefined}>
              <HoldButton item={pieceItem(p.photo)} className="tile" label={`Hold it: ${ph.caption}`}>
                <Print photo={ph} width={W} priority={i < 2} sizes={`(min-width: 1024px) ${W}px, (min-width: 768px) 246px, 46vw`} />
                <span className="caption flex flex-wrap justify-between gap-x-3">
                  <span>
                    {ph.caption}
                    {date ? <span className="block">{date}</span> : null}
                  </span>
                  <span className="tile-cta" aria-hidden="true">Hold it</span>
                </span>
              </HoldButton>
            </li>
          );
        })}
      </ul>
    </>
  );
}
