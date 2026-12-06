'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// A real tablist (BUILD-SPEC 4.5). Every tab is also an anchor to its panel, and the html.js flag
// (set before first paint) decides the layout: without JS all panels stack, with JS they share one
// grid cell so the tallest reserves the height and switching never moves the page.
type Tab = { id: string; label: string };
const Ctx = createContext<string>('');

export function OccasionTabs({ tabs, initial, children }: { tabs: Tab[]; initial: string; children: React.ReactNode }) {
  const [active, setActive] = useState(initial);
  const list = useRef<HTMLDivElement>(null);

  const select = useCallback((id: string, focus = false) => {
    setActive(id);
    if (focus) document.getElementById(`tab-${id}`)?.focus();
  }, []);

  // Rail links (#town, #weekend ...) select the matching tab and bring the tabs into view
  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!tabs.some((t) => t.id === id)) return;
      setActive(id);
      requestAnimationFrame(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Slide the tab row sideways (phones) without a second vertical scroll, then bring the section in
        const tab = document.getElementById(`tab-${id}`);
        const row = list.current?.parentElement;
        if (tab && row) row.scrollLeft = Math.max(0, tab.offsetLeft - row.offsetLeft - 20);
        document.getElementById('occasions')?.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      });
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, [tabs]);

  const onKey = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === active);
    const next =
      e.key === 'ArrowRight' ? (i + 1) % tabs.length : e.key === 'ArrowLeft' ? (i - 1 + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    select(tabs[next].id, true);
  };

  return (
    <Ctx.Provider value={active}>
      <div className="tabs-scroll">
        <div ref={list} role="tablist" aria-label="Where are you headed?" className="flex w-max gap-2 py-1" onKeyDown={onKey}>
          {tabs.map((t) => (
            <a
              key={t.id}
              id={`tab-${t.id}`}
              href={`#${t.id}`}
              role="tab"
              aria-selected={active === t.id}
              aria-controls={t.id}
              tabIndex={active === t.id ? 0 : -1}
              className="chip"
              onClick={(e) => {
                e.preventDefault();
                select(t.id);
              }}
            >
              {t.label}
            </a>
          ))}
        </div>
      </div>
      <div className="tab-panels mt-5">{children}</div>
    </Ctx.Provider>
  );
}

export function TabPanel({ id, children, className = '' }: { id: string; children: React.ReactNode; className?: string }) {
  const active = useContext(Ctx) === id;
  return (
    <div id={id} role="tabpanel" aria-labelledby={`tab-${id}`} data-active={active || undefined} tabIndex={0} className={`tab-panel ${className}`}>
      {children}
    </div>
  );
}
