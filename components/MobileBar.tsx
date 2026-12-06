'use client';

import { useEffect, useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { business, mapsDirectionsUrl } from '@/content/facts';
import { HoldButton } from './hold/HoldButton';

// Phones only: the one floating element. It steps aside while the dialog or menu is open (CSS, via
// html[data-overlay]), while the on-screen keyboard is up, and once the footer (same actions) is in view.
export function MobileBar() {
  const [footer, setFooter] = useState(false);
  const [keyboard, setKeyboard] = useState(false);

  useEffect(() => {
    const el = document.getElementById('site-footer');
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setFooter(e.isIntersecting), { rootMargin: '0px 0px -8px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const on = () => setKeyboard(window.innerHeight - vv.height > 150);
    vv.addEventListener('resize', on);
    return () => vv.removeEventListener('resize', on);
  }, []);

  const hidden = footer || keyboard;
  return (
    <div
      className="mobile-bar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper shadow-raised md:hidden"
      data-hidden={hidden || undefined}
      inert={hidden}
    >
      <div className="grid h-16 grid-cols-[1fr_1fr_1.35fr] items-center gap-2 px-3 pb-0">
        <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-11 flex-col items-center justify-center text-[0.8125rem] font-semibold leading-tight">
          <MapPin aria-hidden="true" className="mb-0.5 size-5 text-sage-ink" strokeWidth={1.5} />
          Directions
        </a>
        <a href={business.smsHref} className="flex min-h-11 flex-col items-center justify-center text-[0.8125rem] font-semibold leading-tight">
          <MessageCircle aria-hidden="true" className="mb-0.5 size-5 text-sage-ink" strokeWidth={1.5} />
          Text Dawn
        </a>
        <HoldButton className="btn btn-primary btn-sm w-full px-3">Hold it for me</HoldButton>
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </div>
  );
}
