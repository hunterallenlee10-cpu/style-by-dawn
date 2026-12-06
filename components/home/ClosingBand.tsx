import { MapPin } from 'lucide-react';
import { HoldButton } from '@/components/hold/HoldButton';
import { Print } from '@/components/Print';
import { StatusText } from '@/components/ShopStatus';
import { StringLights } from '@/components/StringLights';
import { business, mapsDirectionsUrl } from '@/content/facts';

const W = 437; // BUILD-SPEC 4.9: the storefront at 437px wide at most

// The pine band that flows straight into the pine footer. The storefront appears here and on /visit only.
export function ClosingBand() {
  return (
    <section aria-labelledby="closing-title" className="on-pine bg-pine text-paper">
      <div className="wrap section grid-12 items-center gap-y-10">
        <div className="lg:col-span-6">
          <h2 id="closing-title" className="type-h1 max-w-[14ch]">See it on Stiffany. Try it on with Dawn.</h2>
          <p className="mt-6">
            <StatusText />
          </p>
          <p className="mt-1 text-on-dark-soft">
            Inside {business.marketShort}, {business.addressLine}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <HoldButton>Hold it for me</HoldButton>
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} /> Get directions
            </a>
          </div>
        </div>
        <div className="reveal lg:col-span-5 lg:col-start-8">
          <StringLights tone="pine" className="mb-3 w-full max-w-[455px]" />
          <Print photo="01" width={W} light sizes={`(min-width: 768px) ${W}px, calc(100vw - 40px)`} />
        </div>
      </div>
    </section>
  );
}
