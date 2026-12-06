import type { Metadata } from 'next';
import Link from 'next/link';
import { business } from '@/content/facts';

export const metadata: Metadata = { title: { absolute: `Page not found | ${business.name}` }, robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="wrap section grid-12 min-h-[60vh] content-center">
      <div className="lg:col-span-7">
        <h1 id="nf-title" className="type-h1">This one&apos;s not on the rack.</h1>
        <p className="type-lede measure mt-6 text-ink-soft">
          The page you wanted has moved or never existed. The clothes are still here, inside {business.market} on Duke Street.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Back to the home page</Link>
          <Link href="/new" className="btn btn-outline">See everything new</Link>
        </div>
      </div>
    </section>
  );
}
