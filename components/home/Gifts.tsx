import { HoldButton } from '@/components/hold/HoldButton';
import { Print } from '@/components/Print';
import { SeasonGate } from '@/components/SeasonGate';
import { seasonal } from '@/content/seasonal';
import { giftItem } from '@/lib/hold';

const W = 320;

// BUILD-SPEC 4.7. A compact module on paper that leaves on its own after the holidays.
export function Gifts() {
  return (
    <SeasonGate>
      <section id={seasonal.id} aria-labelledby="gifts-title" className="wrap section defer-render defer-gifts grid-12 gap-y-8 pt-0!">
        <div className="lg:col-span-5 lg:self-center">
          <h2 id="gifts-title" className="type-h2">{seasonal.heading}</h2>
          <p className="type-lede mt-4 measure">{seasonal.copy}</p>
          <HoldButton item={giftItem} className="btn btn-primary mt-6">
            Hold a gift for me
          </HoldButton>
        </div>
        <ul className="gift-row lg:col-span-7">
          {seasonal.photos.map((id) => (
            <li key={id} className="reveal">
              <Print photo={id} width={W} sizes={`(min-width: 1024px) ${W}px, 200px`} />
            </li>
          ))}
        </ul>
      </section>
    </SeasonGate>
  );
}
