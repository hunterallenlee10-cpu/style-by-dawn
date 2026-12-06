import { ReservedSlot } from '@/components/ReservedSlot';
import { business, reviews } from '@/content/facts';
import { IS_LIVE } from '@/lib/site';

const quotes = [
  { text: reviews.jessica.second, name: reviews.jessica.name, date: reviews.jessica.date },
  { text: reviews.delores.quote, name: reviews.delores.name, date: reviews.delores.date },
  { text: reviews.annmarie.quote, name: reviews.annmarie.name, date: reviews.annmarie.date },
];

// BUILD-SPEC 4.8. Plain attributed text, visible on load. No stars, no numbers, no review markup.
export function KindWords() {
  return (
    <section aria-labelledby="kind-title" className="bg-paper-deep">
      <div className="wrap section">
        <h2 id="kind-title" className="type-h2">What shoppers say.</h2>
        <ul className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-3 lg:gap-8">
          {quotes.map((q) => (
            <li key={q.name}>
              <figure className="border-t border-line-strong pt-5">
                <blockquote className="type-lede">&ldquo;{q.text}&rdquo;</blockquote>
                <figcaption className="type-small mt-3 text-ink-soft">
                  <span className="font-semibold text-ink">{q.name}</span>, via Facebook{q.date ? `, ${q.date}` : ''}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={business.facebookReviews} target="_blank" rel="noopener noreferrer" className="link tap font-semibold">
            See all recommendations on Facebook
          </a>
          {business.googleReviews ? (
            <a href={business.googleReviews} target="_blank" rel="noopener noreferrer" className="link tap font-semibold">
              Read or leave a Google review
            </a>
          ) : IS_LIVE ? null : (
            <ReservedSlot label="Reserved for Dawn: a link to her Google reviews." className="min-h-16 w-full max-w-md" />
          )}
        </div>
      </div>
    </section>
  );
}
