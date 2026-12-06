'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HoldButton } from './hold/HoldButton';
import { MobileMenu } from './MobileMenu';
import { navLinks } from './nav';
import { Wordmark } from './Wordmark';

// Fixed header: 72px, 64px once the page scrolls (a transform, so nothing below it moves).
// Phones: 56px, wordmark and Menu only.
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header
      data-scrolled={scrolled || undefined}
      className="site-header fixed inset-x-0 top-0 z-40 h-[var(--header-h)] border-b border-line bg-paper/95 backdrop-blur-sm"
    >
      <div className="site-header-inner wrap flex h-full items-center justify-between gap-6">
        <Link href="/" className="-my-1 inline-flex min-h-11 items-center rounded-print" aria-label="Style by Dawn, home">
          <Wordmark className="h-10 w-auto text-ink md:h-12" title="" />
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? 'page' : undefined}
                    className={`nav-link tap font-medium ${active ? 'text-berry' : 'text-ink hover:text-berry'}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden md:block">
          <HoldButton className="btn btn-primary btn-sm">Hold it for me</HoldButton>
        </div>
        <MobileMenu pathname={pathname} />
      </div>
    </header>
  );
}
