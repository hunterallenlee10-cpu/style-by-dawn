'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { Print } from '@/components/Print';
import { occasionById, rail } from '@/content/looks';
import { photos } from '@/content/photos';

// Print heights in CSS px. Widths follow each photo's own shape, always far under its printMax.
const H_DESKTOP = 240;
const H_PHONE = 212;
const MAT = 18;

// The lookbook rail (BUILD-SPEC 5.2). Native horizontal scrolling with snap; buttons that move one
// print; drag to scroll on mouse only, with a 6px threshold so a click still follows the link.
export function Rail() {
  const scroller = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: boolean; id: number } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const on = () => setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    on();
    el.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      el.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const items = [...el.querySelectorAll<HTMLElement>('[data-rail-item]')];
    // Positions relative to the first print, which rests at scrollLeft 0. (Reading scroll-padding back
    // is unreliable: Chrome can return the unresolved max() expression, which parses as NaN.)
    const lefts = items.map((i) => i.offsetLeft - items[0].offsetLeft);
    const now = el.scrollLeft;
    const target = dir === 1 ? lefts.find((l) => l > now + 4) : [...lefts].reverse().find((l) => l < now - 4);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: target ?? (dir === 1 ? el.scrollWidth : 0), behavior: reduce ? 'auto' : 'smooth' });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: scroller.current!.scrollLeft, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const el = scroller.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) {
      d.moved = true;
      el.setPointerCapture(d.id);
      el.dataset.dragging = '';
    }
    el.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    const el = scroller.current;
    drag.current = null;
    if (!d || !el || !d.moved) return;
    suppressClick.current = true;
    delete el.dataset.dragging;
    if (el.hasPointerCapture(d.id)) el.releasePointerCapture(d.id);
  };

  return (
    <div className="rail-scope relative">
      <div
        ref={scroller}
        role="region"
        aria-label="Lookbook: six looks from the shop"
        className="rail"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        <ol className="flex w-max items-start gap-5 py-3 md:gap-6">
          {rail.map((r, i) => {
            const ph = photos[r.photo];
            const ratio = ph.width / ph.height;
            const wD = Math.round(H_DESKTOP * ratio);
            const wP = Math.round(H_PHONE * ratio);
            return (
              <li
                key={r.photo}
                data-rail-item
                className="rail-item"
                style={{ '--w-d': `${wD + MAT}px`, '--w-p': `${wP + MAT}px`, '--tilt': `${r.tilt}deg` } as React.CSSProperties}
              >
                <a href={`#${r.occasion}`} className="rail-link block rounded-print">
                  <Print
                    photo={ph}
                    width={wD}
                    sizes={`(min-width: 768px) ${wD}px, ${wP}px`}
                    priority={i < 2}
                    className="rail-print"
                  />
                  <span className="caption block">
                    <b>No. {String(i + 1).padStart(2, '0')}</b> {r.name}
                    <span className="flex items-center gap-1 font-normal">
                      More for {occasionById(r.occasion).phrase}
                      <ArrowDown aria-hidden="true" className="size-3.5" strokeWidth={1.5} />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="wrap mt-2 hidden items-center gap-4 md:flex">
        <div className="rail-progress h-px flex-1 bg-line" aria-hidden="true">
          <span className="block h-full bg-ink" />
        </div>
        <div className="flex gap-2">
          <button type="button" className="chip size-11 p-0" onClick={() => step(-1)} disabled={edges.start} aria-label="Previous look">
            <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
          <button type="button" className="chip size-11 p-0" onClick={() => step(1)} disabled={edges.end} aria-label="Next look">
            <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
