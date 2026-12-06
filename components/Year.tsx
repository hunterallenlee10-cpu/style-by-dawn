'use client';

import { useSyncExternalStore } from 'react';

const noop = () => () => {};

// The copyright year: the build year in the HTML, the visitor's current year once the page runs
export function Year() {
  return useSyncExternalStore(noop, () => String(new Date().getFullYear()), () => process.env.BUILD_YEAR ?? '');
}
