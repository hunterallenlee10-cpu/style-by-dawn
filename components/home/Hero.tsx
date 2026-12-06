import { MapPin } from 'lucide-react';
import { HoldButton } from '@/components/hold/HoldButton';
import { StatusText } from '@/components/ShopStatus';
import { StringLights } from '@/components/StringLights';
import { business, mapsDirectionsUrl } from '@/content/facts';
import { Rail } from './Rail';

// Headline and real clothes together on the first screen at every size (BUILD-SPEC 4.2).
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-5 pb-10 md:pt-10 lg:pt-12 lg:pb-14">
      <div className="wrap grid-12 items-end">
        <h1 id="hero-title" className="lg:col-span-8">
          <span className="caps block text-sage-ink max-md:text-[0.8125rem] max-md:tracking-[0.07em]">Women&apos;s boutique in Leonardtown, MD</span>
          <span className="sr-only">: </span>
          <span className="type-display mt-2 block whitespace-nowrap lg:mt-3">{business.tagline}</span>
        </h1>
        <p className="type-small hidden pb-3 text-right text-ink-soft lg:col-span-4 lg:block">
          <StatusText className="font-semibold text-ink" />
          <br />
          Inside {business.marketShort}, {business.address.street}
        </p>
      </div>
      <div className="wrap grid-12 mt-3 md:mt-5">
        <div className="lg:col-span-6">
          <p className="type-lede measure text-ink-soft">
            Women&apos;s fashion at affordable prices, styled by Dawn herself
            <span className="hidden md:inline">, inside {business.market} on Duke Street</span>.
          </p>
          <div className="mt-6 hidden flex-wrap gap-3 md:flex">
            <HoldButton>Hold it for me</HoldButton>
            <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <MapPin aria-hidden="true" className="size-4" strokeWidth={1.5} /> Get directions
            </a>
          </div>
        </div>
      </div>
      <div className="mt-5 md:mt-8">
        <div className="wrap hidden md:block" aria-hidden="true">
          <StringLights className="-mb-1 block h-auto w-full" />
        </div>
        <Rail />
      </div>
      <p className="wrap type-small mt-3 text-ink-soft lg:hidden">
        <StatusText className="font-semibold text-ink" />
        <span className="block max-md:hidden">Inside {business.marketShort}, {business.address.street}</span>
      </p>
    </section>
  );
}
