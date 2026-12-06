# Implementation kickstart: Style by Dawn upgrade ("String Lights on Duke Street")

The brief is `BUILD-SPEC.md`. The log of the previous build is kept in `docs/previous-build-log.md`.

## Versions (printed at the start)
- Node 22.23.5, Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.5. No motion library installed (CSS only).
- Already on Next 16, React 19 and Tailwind 4, so no upgrade (BUILD-SPEC 2.5).

## Phases (BUILD-SPEC section 10)
- [x] Phase 1: Foundations. Facts and content files, photo manifest, `@theme` tokens, type scale, `Print` and `ReservedSlot`, the mode switch, the private `/palette` route.
- [x] Phase 2: Header, home hero and lookbook rail, mobile sticky bar. First viewport at 375x667 and 1440x800.
- [ ] Phase 3: Remaining home sections in page order, the dialog and the hours function.
- [ ] Phase 4: Inner pages: `/new`, `/visit`, `/meet-dawn`, the 404 page.
- [ ] Phase 5: Polish and QA: reveals, view transitions, the section 6 checklist, `npm run check` in both modes.
- [ ] Phase 6: Reviews, Lighthouse, header check, final fixes, hand-back.

## Section 6 checklist
(ticked in Phase 5)

## Log

### Phase 1: foundations
- Branch merged with `main` first so the baseline matches the deployed site (main had the footer credit line "Built and operated by Lee Enterprises Unlimited." with its link; it is kept word for word).
- Photo manifest (`content/photo-manifest.json`): the 21 photos are 853 to 1268px wide, not the 264 to 448px the brief assumed. A detail test (downscale, upscale, compare) shows almost no detail above about 0.6 of their width, so they behave like phone shots resized up. Rule used: CSS width never above the natural width (spec) and, stricter, never above `printMax` = half the natural width, so a 2x screen draws one file pixel per device pixel. Every photo goes through `components/Print.tsx`.
- Facts moved to `content/facts.ts` (source beside each). Sources checked for the items the brief questioned: "grew up in St. Mary's County" (BayNet), Instagram (IG bio), "a block off the square" (FB posts), piece names (Hunter's photo map, kept in `docs/previous-build-spec.md`). Five DRAFT facts in a `drafts` list: captionBasics, secondShop, logo, dawnPhoto, googleReviews.
- Collections: `content/photos.ts`, `content/looks.ts`, `content/pieces.ts`, `content/seasonal.ts`. Hold logic in `lib/hold.ts`. Shared hours function `lib/hours.ts`, 7 unit tests pass (`npm run test:hours`).
- Tokens, type scale, radius, shadow and easing in `app/globals.css` `@theme`. All 28 spec contrast pairs verified with `lib/contrast.ts`; six extra pairs (hover text, focus rings, outline buttons on sage-tint) computed and added to BUILD-SPEC 3.1 first.
- `/palette` built and viewed (screenshots/phase1/palette-1440.png): swatches, every pair with its ratio, the seven type steps, buttons and chips on paper and pine, a print, the reserved slot, both string-light tones. Matches section 3.
- Demo mode: robots.txt disallows everything; sitemap.xml and llms.txt return 404; X-Robots-Tag on every path. Live build guard reads the `drafts` list.

### Phase 2: header, hero, rail, sticky bar
- Header: the footer's SVG wordmark (generated from the sign's two fonts, no raster plaque), nav centre with berry underline and `aria-current`, one berry button. Fixed, 72px, 64px after scroll by transform (nothing below moves). Phones: 56px, wordmark and "Menu".
- Mobile menu: native `<dialog>` full-height panel, links at text-h2, live status, call, text, directions. Tested: focus inside on open, Escape closes and returns focus to Menu, navigation closes it.
- Hero: one h1 ("Women's boutique in Leonardtown, MD" caps label, hidden colon, "Be your best you." at text-display). Status line on the client only. Buttons on md and up; phones rely on the sticky bar.
- Rail: six true-size prints (240px tall on desktop, 212px on phones, all well under printMax), fixed tilts from the content file, native scroll with snap, prev and next, mouse-only drag with a 6px threshold, scroll-timeline progress line. String lights above it.
- Screenshots viewed (screenshots/phase2). Found and fixed: fifth print cut off with no peek of the sixth at 1440 (rail height 264 to 240); the h1 label wrapped to two lines at 375 (13px, tighter tracking on phones). First viewports: 1440x800 shows the whole rail and captions; 375x667 shows 212px of photo.
- Hold dialog written now because the hero buttons open it: fixed 560 x min(600px, 90dvh) frame, bottom sheet at 88dvh on phones, three segments that match the counter.
