import Link from 'next/link';
import { business, hours, mapsDirectionsUrl } from '@/content/facts';
import { navLinks } from './nav';
import { Wordmark } from './Wordmark';
import { Year } from './Year';

const hourRows = [
  { days: 'Tuesday to Saturday', label: hours[2].label },
  { days: 'Sunday', label: hours[0].label },
  { days: 'Monday', label: hours[1].label },
];

// Column labels are small caps paragraphs inside labelled sections, never h2 (BUILD-SPEC 4.9)
function Col({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <section aria-label={label} className={className}>
      <p className="caps text-on-dark-soft">{label}</p>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="site-footer" className="on-pine border-t border-pine-raised bg-pine text-paper">
      <div className="wrap grid-12 gap-y-12 pt-16 pb-12 lg:pt-20">
        <div className="lg:col-span-4">
          <Wordmark className="h-20 w-auto text-paper" title="Style by Dawn" />
          <p className="mt-3 text-on-dark-soft">{business.signLine}</p>
          <a href={business.phoneHref} className="type-h2 mt-6 inline-flex min-h-11 items-center hover:text-bulb">
            {business.phoneDisplay}
          </a>
          <p className="mt-1 flex flex-wrap gap-x-6">
            <a href={business.smsHref} className="link tap">Text Dawn</a>
            <a href={`mailto:${business.email}`} className="link tap">{business.email}</a>
          </p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:col-span-8 lg:grid-cols-4 lg:gap-6">
          <Col label="Visit">
            <address className="not-italic text-on-dark-soft">
              Inside {business.market}
              <br />
              {business.address.street}
              <br />
              {business.address.city}, {business.address.region} {business.address.postalCode}
            </address>
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="link tap">Get directions</a>
          </Col>
          <Col label="Hours">
            <dl className="space-y-2 text-on-dark-soft">
              {hourRows.map((r) => (
                <div key={r.days}>
                  <dt className="text-paper">{r.days}</dt>
                  <dd>{r.label}</dd>
                </div>
              ))}
            </dl>
          </Col>
          <nav aria-label="Pages">
            <p className="caps text-on-dark-soft">Pages</p>
            <ul className="mt-2">
              <li><Link href="/" className="link tap no-underline hover:underline">Home</Link></li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link tap no-underline hover:underline">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <Col label="Follow along">
            <ul className="-mt-1">
              <li><a href={business.facebook} target="_blank" rel="noopener noreferrer" className="link tap no-underline hover:underline">Facebook</a></li>
              <li><a href={business.instagram} target="_blank" rel="noopener noreferrer" className="link tap no-underline hover:underline">Instagram</a></li>
            </ul>
          </Col>
        </div>
      </div>
      <div className="border-t border-pine-raised">
        <div className="wrap flex flex-col gap-1 py-6 type-small text-on-dark-soft lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <p>© <Year /> {business.name}. Women&apos;s boutique in Leonardtown, {business.county}, {business.state}.</p>
          <p>
            Built and operated by{" "}
            <a href="https://leeenterprisesunlimited.com" target="_blank" rel="noopener" className="underline underline-offset-4">
              Lee Enterprises Unlimited
            </a>
            .
          </p>
          <a href="#top" className="link tap">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
