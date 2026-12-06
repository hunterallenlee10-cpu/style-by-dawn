import { MessageCircle, Phone } from 'lucide-react';
import { business, reviews } from '@/content/facts';

// A slim strip between hairlines (BUILD-SPEC 4.3): history, one real review, and Dawn's number.
export function ProofStrip() {
  const j = reviews.jessica;
  return (
    <section aria-label="About the shop" className="wrap">
      <div className="grid-12 gap-y-6 border-y border-line py-8 lg:py-10">
        <p className="type-h3 lg:col-span-4 lg:pr-8">At {business.market} since it opened in {business.sinceYear}.</p>
        <figure className="lg:col-span-5 lg:pr-6">
          <blockquote className="type-lede italic">&ldquo;{j.excerpt}&rdquo;</blockquote>
          <figcaption className="type-small mt-2 text-ink-soft">
            {j.name}, via Facebook, {j.date}.{' '}
            <a href={business.facebookReviews} target="_blank" rel="noopener noreferrer" className="link tap">
              Read it on Facebook
            </a>
          </figcaption>
        </figure>
        <div className="flex flex-wrap gap-x-5 lg:col-span-3 lg:block">
          <a href={business.smsHref} className="flex min-h-11 items-center gap-2 font-semibold text-berry hover:text-berry-deep">
            <MessageCircle aria-hidden="true" className="size-5" strokeWidth={1.5} /> Text Dawn: {business.phoneDisplay}
          </a>
          <a href={business.phoneHref} aria-label={`Or call ${business.phoneDisplay}`} className="flex min-h-11 items-center gap-2 font-medium text-ink hover:text-berry">
            <Phone aria-hidden="true" className="size-5 text-sage-ink" strokeWidth={1.5} />
            <span className="max-lg:hidden">Or call</span>
            <span className="lg:hidden">Call</span>
            <span className="max-lg:sr-only">{business.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
