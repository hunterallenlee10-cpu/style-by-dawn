'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Map, MapPin } from 'lucide-react';
import { appleMapsUrl, business, mapsEmbedUrl, mapsPlaceUrl } from '@/content/facts';

const icon = { 'aria-hidden': true, className: 'size-4', strokeWidth: 1.5 } as const;

// BUILD-SPEC 4.15. A designed map card on sage-tint. Nothing from Google loads until
// "Show the map here" is pressed; the map then fills the same fixed 16:10 box, so nothing moves.
export function MapCard() {
  const [show, setShow] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  // The button goes away when the map appears, so focus moves to the map instead of falling to the page
  useEffect(() => {
    if (show) frame.current?.focus({ preventScroll: true });
  }, [show]);
  return (
    <section aria-labelledby="map-title" className="grid-12 gap-y-6 rounded-card bg-sage-tint p-5 sm:p-8 lg:p-10">
      <div className="lg:col-span-5 lg:self-center">
        <h2 id="map-title" className="type-h3">{business.addressLine}</h2>
        <p className="mt-2">Inside {business.market}.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mapsPlaceUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
            <ExternalLink {...icon} /> Open in Google Maps
          </a>
          <a href={appleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
            <ExternalLink {...icon} /> Open in Apple Maps
          </a>
        </div>
      </div>
      <div className="lg:col-span-7">
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-line-strong bg-paper-deep">
          {show ? (
            <iframe
              ref={frame}
              title={`Map of ${business.name} at ${business.addressLine}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block size-full border-0"
            />
          ) : (
            <div className="flex size-full flex-col items-center justify-center gap-3 p-4 text-center">
              <MapPin aria-hidden="true" className="size-8 text-berry" strokeWidth={1.5} />
              <p className="type-h3">{business.market}</p>
              <button type="button" onClick={() => setShow(true)} className="btn btn-outline btn-sm js-only">
                <Map {...icon} /> Show the map here
              </button>
              <p className="type-small text-ink-soft">The map loads from Google only when you ask for it.</p>
            </div>
          )}
        </div>
        <p className="type-small mt-2 min-h-5 text-ink-soft">{show ? 'This map is loaded from Google.' : ''}</p>
      </div>
    </section>
  );
}
