# Implementation kickstart: Style by Dawn upgrade ("String Lights on Duke Street")

The brief is `BUILD-SPEC.md`. The log of the previous build is kept in `docs/previous-build-log.md`.

## Versions (printed at the start)
- Node 22.23.5, Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.5. No motion library installed (CSS only).
- Already on Next 16, React 19 and Tailwind 4, so no upgrade (BUILD-SPEC 2.5).

## Phases (BUILD-SPEC section 10)
- [x] Phase 1: Foundations. Facts and content files, photo manifest, `@theme` tokens, type scale, `Print` and `ReservedSlot`, the mode switch, the private `/palette` route.
- [x] Phase 2: Header, home hero and lookbook rail, mobile sticky bar. First viewport at 375x667 and 1440x800.
- [x] Phase 3: Remaining home sections in page order, the dialog and the hours function.
- [x] Phase 4: Inner pages: `/new`, `/visit`, `/meet-dawn`, the 404 page.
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

### Phase 3: home sections, dialog, hours
- Page order: hero, proof strip, Stiffany (sage-tint), "Where are you headed?", "New on the racks.", gifts, "What shoppers say." (paper-deep), FAQ, closing band (pine) into the footer. No caps labels outside the three allowed places.
- Photos on home, none twice: rail 04 06 05 08 11 18; Stiffany 03; tabs 07 14 09 (Dinner out links to Stiffany above, Holiday season links to the gifts below and shows 15 again only once the gifts module has left); New in 12 10 17 21 19 20; gifts 15 16; closing band 01.
- Stiffany: static diptych without JS; with JS the coat half is veiled from the seam and stops above the watermark; "Add the coat" or scroll into the centre reveals it once; reduced motion skips the wipe.
- Occasion tabs: real tablist (arrows, Home, End, roving tabindex), every tab an anchor to its panel. With JS the panels share one grid cell, so switching never moves the page (all five measure the same height). Without JS all five stack and show. Rail links select the matching tab and scroll the section heading into view.
- New in: a contact sheet, two rows of three at 320px tall on desktop, two columns on phones. Each tile is one button that opens the dialog with the piece chosen.
- Gifts: `content/seasonal.ts` `showUntil` (1 Jan 2027); a client gate removes it after that date.
- Kind words: Jessica's second paragraph, De'Lores, AnnMarie (no date), Facebook link, demo reserved slot for the Google link.
- FAQ: native details. Sizes, cost and online answers state nothing unconfirmed (they point to a text). The second shop question is DRAFT and absent in live mode. FAQPage JSON-LD in live mode holds only the two fully factual answers (where, hours).
- Removed an unsourced line I had written ("Dawn answers her own phone") from the proof strip.
- Screenshots viewed (screenshots/phase3, every dialog step and the menu). Fixed: Stiffany text now top-aligned with the photo; the New in sheet wrapped unevenly (now flex rows of three); a blank paper strip under the footer on phones (the strip the hidden bar leaves is now pine); home at 375 was 8,081px, now 7,434px (section padding 48px on phones, footer columns two-up, smaller phone prints in gifts and tabs, the call link shortened to "Call" on phones); rail clicks used to land with the heading hidden.
- Checked: no console errors, no horizontal overflow at 320 to 1440, no-JS shows all panels and both Stiffany photos.
- `app/globals.css` passed 500 lines; feature blocks moved to `app/styles/features.css` (screenshot identical).

### Phase 4: inner pages
- Shared `components/PineStrip.tsx` ("Come say hello.", status, address, Hold it for me, Get directions) ends `/new` and `/meet-dawn` and flows into the footer.
- `/new`: exact h1 and lede; filter chips are `?c=` links (work without JS) with `aria-pressed`; with JS they swap in place (chips moved 0px in the test); polite "Showing N pieces". Contact sheet of 264px columns (four at 1440, two at 375). Each tile is one button; the dialog opens on the size step with the piece and its "Text Dawn about this" link. No dates shown (no `postedOn` is known). The static shell renders all 19; a filtered URL streams its list into the same place.
- `/visit`: exact h1 and lede, status, Get directions and Ask Dawn to hold something. Storefront photo 02 (01 stays on home) with "Come on in, the door is open."; "Getting here" uses only the sourced "a block off the square". Hours table Tuesday first, tabular numbers, a client-only Today marker. Call, Text, Email as three equal buttons. Map card on sage-tint: address, Open in Google Maps, Open in Apple Maps, and a fixed 16:10 box whose "Show the map here" loads the Google iframe in place (0 Google requests before the click, 0px height change after). Phone order: status and buttons, hours, storefront, map.
- `/meet-dawn`: exact h1 and lede; prose from sourced facts only (St. Mary's County, a block off the square); the aim as a Caslon pull quote; the three steps (Caslon numerals, sans text, each backed by her caption or Jessica's review; the DRAFT basics caption is not used); a Stiffany paragraph with photo 04 (home uses 03) and a link to the home section; demo reserved slot 320 by 400 for Dawn's photo; Style House sentence marked DRAFT and absent in live mode.
- BreadcrumbList JSON-LD on all three in live mode.
- Screenshots viewed (screenshots/phase4). Fixed: the map card left a large empty sage box at 1440 (now address and links beside the 16:10 map box); the Style House line sat alone (now inside the intro prose); the status line showed twice in a row on phones on /visit.
- Checked: one h1 per page, no console errors (only the expected 404 status on the 404 page), focus returns to the tile after the dialog closes, the bar hides when the footer is in view on short pages.
