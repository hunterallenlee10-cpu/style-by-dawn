'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { business, mapsDirectionsUrl } from '@/content/facts';
import { useHold } from './hold/HoldProvider';
import { navLinks } from './nav';
import { StatusText } from './ShopStatus';
import { Wordmark } from './Wordmark';

const icon = { 'aria-hidden': true, className: 'size-5 shrink-0 text-sage-ink', strokeWidth: 1.5 } as const;

// Phones only. A full-height native <dialog>: focus is trapped, Escape closes, navigation closes it.
export function MobileMenu({ pathname }: { pathname: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const hold = useHold();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.toggleAttribute('data-overlay', open);
    document.documentElement.toggleAttribute('data-menu', open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  // Close on navigation
  const [prev, setPrev] = useState(pathname);
  if (prev !== pathname) {
    setPrev(pathname);
    if (open) setOpen(false);
  }

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => button.current?.focus({ preventScroll: true }));
  };

  // The mobile bar is hidden while the menu is open, so the menu carries its own hold button
  const holdFromMenu = () => {
    setOpen(false);
    requestAnimationFrame(() => {
      button.current?.focus({ preventScroll: true });
      hold.open(null);
    });
  };

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="-mr-2 inline-flex min-h-11 min-w-11 items-center gap-2 rounded-pill px-3 font-semibold"
      >
        <Menu aria-hidden="true" className="size-5" strokeWidth={1.5} />
        Menu
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="menu-panel"
        onClose={() => setOpen(false)}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
      >
        <div className="flex h-full flex-col px-[var(--pad)] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <div className="flex h-14 items-center justify-between">
            <Wordmark className="h-10 w-auto text-ink" title="" />
            <button type="button" onClick={close} className="-mr-2 inline-flex min-h-11 items-center gap-2 rounded-pill px-3 font-semibold">
              <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
              Close
            </button>
          </div>
          <nav aria-label="Main">
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/" onClick={close} aria-current={pathname === '/' ? 'page' : undefined} className="type-h2 inline-flex min-h-14 items-center aria-[current=page]:text-berry">
                  Home
                </Link>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} aria-current={pathname === l.href ? 'page' : undefined} className="type-h2 inline-flex min-h-14 items-center aria-[current=page]:text-berry">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-1 border-t border-line pt-6">
            <p className="mb-3 font-semibold">
              <StatusText />
            </p>
            <button type="button" onClick={holdFromMenu} onPointerEnter={hold.preload} className="btn btn-primary mb-3 w-full">
              Hold it for me
            </button>
            <a href={business.phoneHref} className="flex min-h-12 items-center gap-3 font-medium">
              <Phone {...icon} /> Call {business.phoneDisplay}
            </a>
            <a href={business.smsHref} className="flex min-h-12 items-center gap-3 font-medium">
              <MessageCircle {...icon} /> Text Dawn
            </a>
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 font-medium">
              <MapPin {...icon} /> Get directions
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
