'use client';

import { useEffect, useRef, useState } from 'react';
import { Print } from '@/components/Print';

// "Stiffany gets dressed" (BUILD-SPEC 5.1). Photo 03 is one diptych (dress, then dress and coat).
// The HTML and the no-JS view show the whole photo with both step captions. After hydration, unless
// the visitor prefers reduced motion, a paper veil covers the coat half (stopping above Dawn's
// watermark) and wipes away with a 700ms clip-path, on the button or once the section is centred.
type Mode = 'static' | 'veiled' | 'revealed';

export function StiffanyReveal() {
  const [mode, setMode] = useState<Mode>('static');
  const [auto, setAuto] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const startOver = useRef<HTMLButtonElement>(null);
  const addCoat = useRef<HTMLButtonElement>(null);
  const userActed = useRef(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = frame.current;
    if (!el) return;
    // A layout-free switch after hydration: the frame size is fixed, only the veil appears
    const raf = requestAnimationFrame(() => setMode('veiled'));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userActed.current) {
          setAuto(true);
          setMode('revealed');
          io.disconnect();
        }
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const reveal = () => {
    userActed.current = true;
    setAuto(false);
    setMode('revealed');
    requestAnimationFrame(() => startOver.current?.focus({ preventScroll: true }));
  };
  const reset = () => {
    userActed.current = true;
    setMode('veiled');
    requestAnimationFrame(() => addCoat.current?.focus({ preventScroll: true }));
  };

  const revealed = mode === 'revealed';
  return (
    <figure className="w-full max-w-[564px]">
      <div ref={frame} className="relative">
        <Print photo="03" width={546} sizes="(min-width: 1024px) 546px, calc(100vw - 2.5rem - 18px)" />
        {mode !== 'static' ? (
          <div
            className="stiffany-veil absolute flex flex-col items-center justify-center gap-3 bg-paper-deep p-4 text-center"
            data-revealed={revealed || undefined}
            inert={revealed}
            aria-hidden={revealed || undefined}
          >
            <p className="font-semibold">Step 2: add the coat</p>
            <button ref={addCoat} type="button" className="btn btn-primary btn-sm" aria-pressed={revealed} onClick={reveal}>
              Add the coat
            </button>
          </div>
        ) : null}
      </div>
      <figcaption className="caption mt-3 grid grid-cols-2 items-center gap-4">
        <span><b>Step 1:</b> the dress</span>
        <span className="flex flex-wrap items-center gap-x-3">
          {revealed ? <b>Ready to head out</b> : <span><b>Step 2:</b> add the coat</span>}
          {revealed ? (
            <button ref={startOver} type="button" onClick={reset} className="link tap min-h-11 font-semibold">
              Start over
            </button>
          ) : null}
        </span>
      </figcaption>
      <p className="sr-only" aria-live="polite">
        {revealed ? (auto ? '' : 'Coat added. Stiffany is ready to head out.') : ''}
      </p>
    </figure>
  );
}
