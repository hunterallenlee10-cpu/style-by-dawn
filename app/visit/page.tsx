import type { Metadata } from 'next';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { HoldButton } from '@/components/hold/HoldButton';
import { Print } from '@/components/Print';
import { StatusText } from '@/components/ShopStatus';
import { HoursTable } from '@/components/visit/HoursTable';
import { MapCard } from '@/components/visit/MapCard';
import { business, mapsDirectionsUrl } from '@/content/facts';
import { breadcrumb, JsonLd } from '@/lib/jsonld';
import { pageMeta, pages } from '@/lib/seo';
import { IS_LIVE } from '@/lib/site';

export const metadata: Metadata = pageMeta(pages.visit.path, pages.visit.title, pages.visit.description);

const icon = { 'aria-hidden': true, className: 'size-4', strokeWidth: 1.5 } as const;
const W = 480;

export default function VisitPage() {
  return (
    <>
      {IS_LIVE ? <JsonLd data={breadcrumb('/visit', 'Visit')} /> : null}
      <section aria-labelledby="visit-title" className="wrap pt-10 lg:pt-16">
        <h1 id="visit-title" className="type-h1">Visit Style by Dawn in Leonardtown</h1>
        <p className="type-lede mt-5 measure">
          Inside {business.market} at {business.addressLine}.
        </p>
        <p className="mt-4 font-semibold">
          <StatusText />
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <MapPin {...icon} /> Get directions
          </a>
          <HoldButton className="btn btn-outline">Ask Dawn to hold something</HoldButton>
        </div>
      </section>

      <div className="wrap grid-12 gap-y-12 py-14 lg:py-20">
        {/* Hours first in the source, so phones read status, hours, then the storefront */}
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <HoursTable />
          <div className="mt-8 grid max-w-md grid-cols-3 gap-3">
            <a href={business.phoneHref} className="btn btn-outline btn-sm px-2">
              <Phone {...icon} /> Call
            </a>
            <a href={business.smsHref} className="btn btn-outline btn-sm px-2">
              <MessageCircle {...icon} /> Text
            </a>
            <a href={`mailto:${business.email}`} className="btn btn-outline btn-sm px-2">
              <Mail {...icon} /> Email
            </a>
          </div>
          <p className="type-small mt-3 text-ink-soft">
            {business.phoneDisplay} · {business.email}
          </p>
        </div>
        <div className="lg:col-span-5 lg:row-start-1">
          <figure>
            <Print photo="02" width={W} sizes={`(min-width: 768px) ${W}px, calc(100vw - 40px)`} />
            <figcaption className="caption">Come on in, the door is open.</figcaption>
          </figure>
          <h2 className="type-h3 mt-8">Getting here</h2>
          <p className="mt-2 measure">
            {business.market} is on Duke Street in Leonardtown, {business.nearby}. Style by Dawn is inside.
          </p>
        </div>
      </div>

      <div className="wrap pb-16 lg:pb-24">
        <MapCard />
      </div>
    </>
  );
}
