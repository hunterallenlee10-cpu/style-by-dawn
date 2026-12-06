import { ArrowDown, ArrowUp, MessageCircle } from 'lucide-react';
import { HoldButton } from '@/components/hold/HoldButton';
import { Print } from '@/components/Print';
import { SeasonGate } from '@/components/SeasonGate';
import { occasions, type Occasion } from '@/content/looks';
import { photos } from '@/content/photos';
import { lookItem, smsLink } from '@/lib/hold';
import { IS_LIVE } from '@/lib/site';
import { OccasionTabs, TabPanel } from './OccasionTabs';

const PRINT_W = 400;

// A piece name inside a sentence: lower case first letter, except names (Merry & Bright, Muk Luks)
const inSentence = (s: string) => (/^(Merry|Muk)/.test(s) ? s : s[0].toLowerCase() + s.slice(1));

function textLine(o: Occasion) {
  return smsLink(`Hi Dawn, I saw the ${o.lookName} look on your website (${o.look.pieces.map(inSentence).join(', ')}). Could you tell me more?`);
}

function LookPrint({ o }: { o: Occasion }) {
  return (
    <Print photo={o.look.photo} width={PRINT_W} sizes={`(min-width: 1024px) ${PRINT_W}px, 232px`} />
  );
}

// The right column: the look's print, or a link to where the page already shows it (no photo twice)
function Aside({ o }: { o: Occasion }) {
  if (!o.seeAbove) return <LookPrint o={o} />;
  const Arrow = o.seeAbove.href === '#stiffany' ? ArrowUp : ArrowDown;
  const link = (
    <div className="flex flex-col justify-between gap-6 rounded-print bg-paper-deep p-6 shadow-print lg:aspect-[4/5] lg:max-w-[418px] lg:p-9">
      <p className="type-h1 max-w-[12ch]">{o.seeAbove.line}</p>
      <a href={o.seeAbove.href} className="link tap type-lede gap-2 self-start">
        {o.seeAbove.label}
        <Arrow aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </a>
    </div>
  );
  // The gifts module leaves after the season; then the holiday panel shows its own print again
  return o.seeAbove.href === '#gifts' ? <SeasonGate fallback={<LookPrint o={o} />}>{link}</SeasonGate> : link;
}

// BUILD-SPEC 4.5. Left: tabs, title, Dawn's note, pieces, buttons. Right: the print, top aligned with the tabs.
export function Occasions() {
  const tabs = occasions.map((o) => ({ id: o.id, label: o.label }));
  return (
    <section id="occasions" aria-labelledby="occasions-title" className="wrap section">
      <h2 id="occasions-title" className="type-h2">Where are you headed?</h2>
      <p className="type-lede mt-3 text-ink-soft">Pick the plan. Dawn already put the outfit together.</p>
      <div className="mt-8">
        <OccasionTabs tabs={tabs} initial="town">
          {occasions.map((o) => {
            const note = o.look.note && !(IS_LIVE && o.look.draft) ? o.look.note : null;
            return (
              <TabPanel key={o.id} id={o.id} className="grid-12 gap-y-8">
                <div className="lg:col-span-6">
                  <h3 className="type-h3">{o.title}</h3>
                  {note ? (
                    <figure className="mt-4 measure">
                      <blockquote className="type-lede">&ldquo;{note}&rdquo;</blockquote>
                      <figcaption className="type-small mt-1 text-ink-soft">From Dawn&apos;s Facebook posts</figcaption>
                    </figure>
                  ) : null}
                  <ul className="mt-5 space-y-1.5 border-l border-line pl-4">
                    {o.look.pieces.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <HoldButton item={lookItem(o)}>Hold this look for me</HoldButton>
                    <a href={textLine(o)} className="btn btn-outline">
                      <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.5} /> Text Dawn about it
                    </a>
                  </div>
                </div>
                <div className="occ-aside max-w-[250px] lg:max-w-none lg:col-span-5 lg:col-start-8" data-photo={o.seeAbove ? undefined : photos[o.look.photo].id}>
                  <Aside o={o} />
                </div>
              </TabPanel>
            );
          })}
        </OccasionTabs>
      </div>
    </section>
  );
}
