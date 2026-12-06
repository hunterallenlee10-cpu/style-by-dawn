'use client';

import { useSyncExternalStore } from 'react';
import { hours, hoursShort, timeZone } from '@/content/facts';
import { shopStatus, type ShopStatus } from '@/lib/hours';

// The current minute, on the client only. The server (and cached HTML) never guesses the time:
// it renders the plain hours, and the live status replaces them after mount.
const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
};
export function useShopStatus(): ShopStatus | null {
  const minute = useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000), () => null);
  return minute === null ? null : shopStatus(hours, new Date(minute * 60_000), timeZone);
}

export function StatusText({ className = '', dot = true }: { className?: string; dot?: boolean }) {
  const s = useShopStatus();
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {dot ? (
        <span
          aria-hidden="true"
          className={`inline-block size-2 shrink-0 rounded-full ${s?.open ? 'bg-berry' : 'border border-current opacity-70'}`}
        />
      ) : null}
      <span>{s ? s.text : hoursShort}</span>
    </span>
  );
}
