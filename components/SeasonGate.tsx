'use client';

import { useSyncExternalStore } from 'react';
import { seasonActive } from '@/content/seasonal';

// Seasonal content removes itself in the browser once its date has passed. The server always renders
// it while the build date is inside the season, so cached HTML only ever shows it for longer, never less.
const noop = () => () => {};
export function useSeason() {
  return useSyncExternalStore(noop, () => seasonActive(Date.now()), () => true);
}

export function SeasonGate({ children, fallback = null }: { children: React.ReactNode; fallback?: React.ReactNode }) {
  return useSeason() ? <>{children}</> : <>{fallback}</>;
}
