'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { categories } from '@/content/pieces';
import type { Category } from '@/content/photos';

// Filters are links with a query string, so they work without JS. With JS the page swaps in place:
// no scroll jump, the chips and the header stay where they are.
export function Filters({ active, count }: { active: Category | 'all'; count: number }) {
  const router = useRouter();
  const [, start] = useTransition();
  return (
    <>
      <div className="tabs-scroll" role="group" aria-label="Filter the pieces">
        <div className="flex w-max gap-2 py-1 lg:w-auto lg:flex-wrap">
          {categories.map((c) => {
            const href = c.id === 'all' ? '/new' : `/new?c=${c.id}`;
            return (
              <Link
                key={c.id}
                href={href}
                role="button"
                aria-pressed={active === c.id}
                className="chip"
                scroll={false}
                onClick={(e) => {
                  e.preventDefault();
                  start(() => router.replace(href, { scroll: false }));
                }}
              >
                {c.label}
              </Link>
            );
          })}
        </div>
      </div>
      <p role="status" aria-live="polite" className="type-small mt-4 text-ink-soft">
        Showing {count} {count === 1 ? 'piece' : 'pieces'}
      </p>
    </>
  );
}
