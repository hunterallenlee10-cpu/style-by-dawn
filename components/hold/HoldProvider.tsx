'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { HoldItem } from '@/lib/hold';

type Ctx = { open: (item?: HoldItem | null) => void; preload: () => void };
const HoldCtx = createContext<Ctx | null>(null);

// The dialog's code stays out of the first load. It downloads when the page is idle, or the moment
// a Hold button is pressed, whichever comes first.
const load = () => import('./HoldDialog');
const HoldDialog = dynamic(load, { ssr: false });

export function HoldProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ open: boolean; item: HoldItem | null; key: number }>({ open: false, item: null, key: 0 });
  const [ready, setReady] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2500));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const id = idle(() => void load().then(() => setReady(true)), { timeout: 5000 });
    return () => cancel(id);
  }, []);

  const open = useCallback((item?: HoldItem | null) => {
    opener.current = document.activeElement as HTMLElement | null;
    setState((s) => ({ open: true, item: item ?? null, key: s.key + 1 }));
  }, []);
  const close = useCallback(() => {
    setState((s) => ({ ...s, open: false }));
    const el = opener.current;
    if (el && document.contains(el)) requestAnimationFrame(() => el.focus({ preventScroll: true }));
  }, []);

  // Close on navigation. Compared during render, no effect needed.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (state.open) setState({ ...state, open: false });
  }

  return (
    <HoldCtx.Provider value={{ open, preload: load }}>
      {children}
      {(ready || state.key > 0) && <HoldDialog key={state.key} open={state.open} item={state.item} onClose={close} />}
    </HoldCtx.Provider>
  );
}

export function useHold() {
  const ctx = useContext(HoldCtx);
  if (!ctx) throw new Error('useHold must be used inside HoldProvider');
  return ctx;
}
