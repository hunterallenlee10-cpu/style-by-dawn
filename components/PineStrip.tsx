import { MapPin } from 'lucide-react';
import { HoldButton } from '@/components/hold/HoldButton';
import { StatusText } from '@/components/ShopStatus';
import { business, mapsDirectionsUrl } from '@/content/facts';

// The pine strip that ends /new and /meet-dawn and flows into the pine footer (BUILD-SPEC 4.13, 4.14)
export function PineStrip({ title = 'Come say hello.' }: { title?: string }) {
  return (
    <section aria-labelledby="strip-title" className="on-pine bg-pine text-paper">
      <div className="wrap grid-12 items-end gap-y-6 py-14 lg:py-16">
        <div className="lg:col-span-7">
          <h2 id="strip-title" className="type-h2">{title}</h2>
          <p className="mt-4">
            <StatusText />
          </p>
          <p className="mt-1 text-on-dark-soft">
            Inside {business.marketShort}, {business.addressLine}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <HoldButton>Hold it for me</HoldButton>
          <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} /> Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
