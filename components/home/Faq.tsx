import { Plus } from 'lucide-react';
import { business, hoursSummary, secondShop } from '@/content/facts';
import { faqPage, JsonLd } from '@/lib/jsonld';
import { IS_LIVE } from '@/lib/site';

// Answers use only facts from content/facts.ts. `factual` answers go into FAQPage JSON-LD (live only).
type Faq = { q: string; a: string; factual: boolean };

export const faqs: Faq[] = [
  { q: 'Where is Style by Dawn?', a: `Inside ${business.market} at ${business.addressLine}, ${business.nearby}.`, factual: true },
  { q: 'What are your hours?', a: hoursSummary, factual: true },
  {
    q: 'What sizes do you carry?',
    a: `Sizes change with every delivery. Text Dawn at ${business.phoneDisplay} with the piece you like and she will tell you what is in today.`,
    factual: false,
  },
  {
    q: 'Can I shop online?',
    a: 'Everything is in the shop. Text Dawn about any piece you see here and she can hold it for you.',
    factual: false,
  },
  {
    q: 'What does it cost?',
    a: `Dawn's aim is women's fashion at affordable prices. Text her about any piece and she will tell you the price.`,
    factual: false,
  },
  // DRAFT: secondShop. Hidden in live mode until Dawn confirms
  ...(IS_LIVE
    ? []
    : [{ q: 'Do you have a second shop?', a: `Dawn also has ${secondShop.name}, inside ${secondShop.inside}.`, factual: false }]),
];

// BUILD-SPEC 4.9. Native details and summary, so it works without JavaScript.
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="wrap section grid-12 gap-y-8">
      <div className="lg:col-span-4">
        <h2 id="faq-title" className="type-h2">Questions, answered.</h2>
        <p className="mt-4 text-ink-soft">
          Anything else?{' '}
          <a href={business.smsHref} className="link tap">
            Text Dawn at {business.phoneDisplay}
          </a>
          .
        </p>
      </div>
      <ul className="border-t border-line lg:col-span-7 lg:col-start-6">
        {faqs.map((f) => (
          <li key={f.q} className="border-b border-line">
            <details className="group">
              <summary className="type-h3 flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden="true" className="size-5 shrink-0 text-berry transition-transform duration-200 group-open:rotate-45" strokeWidth={1.5} />
              </summary>
              <p className="measure pb-6">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
      {IS_LIVE ? <JsonLd data={faqPage(faqs.filter((f) => f.factual))} /> : null}
    </section>
  );
}
