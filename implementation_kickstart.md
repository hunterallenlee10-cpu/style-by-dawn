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
- [x] Phase 5: Polish and QA: reveals, view transitions, the section 6 checklist, `npm run check` in both modes.
- [x] Phase 6: Reviews, Lighthouse, header check, final fixes, hand-back.

## Section 6 checklist
- [x] Every image has width and height (check item 4 on every page). CLS 0 to 0.004 on all four pages (Lighthouse mobile, both modes).
- [x] Nothing invisible at load; without JS every page shows all text, photos, tab panels, FAQ answers (native details) and links (probe: 0 hidden elements on all four pages).
- [x] No horizontal overflow at 320, 375, 414, 768, 1024, 1440 (check item 8, all pages).
- [x] Fixed elements are only the skip link (off-screen until focused), the header, the mobile bar, and the open dialog or menu.
- [x] Header and bar never cover a focused element (tab pass at 375 with smooth scroll off; the bar steps aside near the footer).
- [x] Focus rings: berry-deep with paper offset on light surfaces, bulb on pine.
- [x] Every tap target at least 44 by 44 (probe at 375 on all pages: 0 under). The company line keeps its exact markup; its hit area grows by inline padding in CSS only.
- [x] Keyboard pass: skip link lands on the first rail print; rail links, tabs (arrows, Home, End), tiles, dialog steps, FAQ, map button. Focus returns to the opener when the dialog closes.
- [x] 200% zoom at 1280 (640 CSS px) and 400% at 320 (320 CSS px): no overflow, nothing clipped.
- [x] Reduced motion: no tilt, no veil or wipe, scroll-behavior auto, no reveals.
- [x] Dialog: native showModal (focus trapped, background inert), Escape closes, focus returns, fixed frame, 305px wide at 320 with no inner overflow.
- [x] Every internal link and anchor resolves (check item 2); tel, sms and mailto from the facts file (item 6).
- [x] next/image AVIF or WebP with real `sizes`; first two rail prints eager with fetchPriority high; the rest lazy.
- [x] No photo above its natural width or printMax at 375, 768 and 1440 (check item 5).
- [x] Two font families through next/font with adjusted fallbacks.
- [x] JS budget: home first-load about 159 KB gzipped (the 39 KB legacy polyfill is `noModule` and never downloaded by current browsers; the dialog and map chunks load later). No motion library.
- [x] Mobile profile (Lighthouse 13.6 mobile): Performance 91 to 100, Accessibility 100, Best Practices 100 in both modes; SEO 100 in live (69 in demo is the intended noindex).
- [x] No console errors or hydration warnings (check, all pages).
- [x] Home at 375: 7,434px (was about 10,285px).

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

### Phase 5: polish and QA
- `scripts/check.mjs` rewritten to BUILD-SPEC 8.1 (277 lines): builds, starts on :3100, crawls the four pages and a 404, checks items 1 to 11 plus no photo twice per page, storefront placement, home length at 375 and console errors. `--live` also runs the live guard and `scripts/validate-jsonld.mjs` (now knows FAQPage).
- Demo: 162 of 162 checks pass. Live: 165 of 166; the one failure is the live guard, which correctly refuses while five facts are DRAFT (captionBasics, secondShop, logo, dawnPhoto, googleReviews). Those need Dawn; the rest of the live checks run on a QA build made with ALLOW_DRAFT_IN_LIVE=1.
- Fixed in this phase: footer "Visit" link and the company link were under 44px; the tab panels no longer take focus (they hold buttons); CSS reveals now applied to photos below the first viewport (New in, gifts, closing band, /new after the first row, the /meet-dawn Stiffany print).
- Screenshots in screenshots/phase5 (all pages at 1440 and 375, the dialog steps, the menu, first-viewport crops), viewed.

### Phase 6: reviews, Lighthouse, header check
- Review 1 (fresh subagent, award-juror brief): design 6.5, usability 7.0, creativity 7.5, content 6.0, weighted 6.8. Fixes applied:
  - "Something fun" now shows the zebra totes (18); the rail's sixth print is the green cardigan (09). Each rail caption names the tab it opens, with a down arrow.
  - Dialog: "See my message" stays in view at the bottom of step 3; the counter reads "Ready to send" on the message; each step starts scrolled to the top.
  - Stiffany: the veil text fades before the wipe; "Start over" wraps cleanly under the caption.
  - New in prints 400px tall (was 320), rows fill the wrap. `/new` is four equal columns on desktop (print 274px).
  - `/visit`: wider hours table and contact buttons; "a block off the square" now once on the page; rounder map box.
  - Proof strip call link reads "Or call (301) 461-3147" to screen readers.
  - The phone menu has its own "Hold it for me" (the bar is hidden while the menu is open).
  - The scrollbar gutter takes the backdrop colour while a dialog is open.
- Kept as the brief asks (explained in the hand-back): demo reserved slots, the default tab, linked Dinner and Holiday panels, five sizes plus Not sure, the dialog wording, the Stiffany auto-reveal, the veil stopping above the watermark, FAQ questions at h3, the footer sign line, review dates as known.
- After the fixes: home at 375 is 7,454px; demo check 162 of 162. Screenshots in screenshots/phase6, viewed.
- Review 2 (fresh subagent, same brief plus a fact audit): design 7.5, usability 7.0, creativity 6.5, content 6.0, weighted 7.0. All quotes checked exact. Fixes applied:
  - Rail captions now say where they lead ("More for a day in town") instead of implying the same outfit.
  - Dialog step 3: "Pick a day first" sits with the button in the sticky footer, so it is always in view on a phone.
  - Dinner out and Holiday season panels: the empty right column is now a print-sized type plate ("Stiffany has it on." / "It is all in the gifts.") with the link.
  - `/visit`: the map box shows a pin and the market name before the map loads; the "Today" tag and bold row go quiet after closing time (BUILD-SPEC 4.11).
  - Prefilled texts: "the day in town look", "pull a few pieces for an easy weekend"; piece names keep their capitals (Merry & Bright, Muk Luks).
  - FAQ sizes answer no longer claims "Sizes change with every delivery" (unsourced, mine).
  - Live guard also refuses a live build without an https `NEXT_PUBLIC_SITE_URL`, so share previews never point at localhost.
  - Footer year: build year in the HTML, current year in the browser.
  - Phone first screen: the status line clears the sticky bar (the address moves to md and up there).
  - Stiffany captions share one centre line. Screenshots hide scrollbars (no gutter strip); the menu's gutter is paper.
- Kept, with the reason in the hand-back: copy the brief gives word for word (Stiffany line, occasion sub, gifts line, proof strip, "Three steps, one whole look.", door caption, /new h1 and lede), the hold flow and S to XL size chips (brief), the reserved slots (demo only), the sign line "Be your best you!" in the footer (quoted from the sign).
- Demo check after the fixes: 162 of 162. Screenshots in screenshots/phase6b, viewed.
- Lighthouse mobile, first run (demo): home Performance 84 (simulated LCP 3.5s against 0.29s observed: 550 KB of below-fold photos started before the first paint and shared the simulated bandwidth), tile buttons failed label-content-name-mismatch, one /meet-dawn caption failed contrast mid-reveal. Fixes: New in and gifts use `content-visibility: auto` with measured placeholder heights (their photos wait until the visitor comes near); tile buttons take their name from their content (alt, caption, "Hold it"); the scroll reveal moves only, it no longer fades.
- Lighthouse mobile, final:

| Mode | Page | Perf | A11y | Best Pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| demo | / | 91 | 100 | 100 | 69 | 3.3 s | 0 | 110 ms |
| demo | /new | 99 | 100 | 100 | 69 | 0.9 s | 0 | 110 ms |
| demo | /meet-dawn | 100 | 100 | 100 | 69 | 0.9 s | 0 | 80 ms |
| demo | /visit | 100 | 100 | 100 | 69 | 0.8 s | 0.004 | 60 ms |
| live | / | 93 | 100 | 100 | 100 | 3.2 s | 0 | 70 ms |
| live | /new | 99 | 100 | 100 | 100 | 0.9 s | 0 | 140 ms |
| live | /meet-dawn | 100 | 100 | 100 | 100 | 0.9 s | 0 | 70 ms |
| live | /visit | 100 | 100 | 100 | 100 | 0.8 s | 0.004 | 70 ms |

- Headers (curl -sI on the production server): demo sends `X-Robots-Tag: noindex, nofollow` on /, an image, robots.txt, sitemap.xml (404), llms.txt (404) and a 404 page. Live (QA build with `NEXT_PUBLIC_SITE_URL=https://style-by-dawn.vercel.app`) sends no X-Robots-Tag on any of them; sitemap.xml and llms.txt return 200.
- `npm run check`: demo 162 of 162. `npm run check -- --live`: 165 of 166; the one failure is the live guard refusing the five DRAFT facts, as it should.
- Before and after, home at 375x667 (phone emulation, same script against the deployed site and this build): scroll length 10,283px to 7,459px; JS at load 183 KB to 176 KB transferred (11 files to 9); requests at load 20 to 24 (the first rail prints and two font files now load up front); after scrolling the whole page 38 requests and 740 KB to 42 requests and 702 KB.
- Rescore after the review 2 fixes (a third fresh juror, same brief, no fact audit): design 7.0, usability 7.0, creativity 7.5, content 7.5, weighted 7.2. It found a real bug: the rail's "Next look" did nothing at 1024 to 1440 (Chrome returned the unresolved `max()` scroll padding, which parsed as NaN). Fixed (positions now measured from the first print; verified at 1024, 1280, 1440), plus: the Stiffany "Step 2: add the coat" caption spacing, focus moves to the map when it loads, closed day chips are dashed so they read as unavailable, the reserved slots' wordmark no longer clips, the dialog footer hides on the desktop message step (the number is already there), and the phone menu shows the wordmark. Demo check 162 of 162; screenshots in screenshots/phase6b, viewed.
- Not reaching 8.0: what keeps the jurors near 7 is mostly what the brief fixes on purpose: prints capped at half their file width (the photos are phone shots), two occasion panels that link instead of repeating a photo, the reserved slots for Dawn's photo and Google link, sms links on desktop, the five-chip size list and the auto Stiffany reveal. Those need Dawn's photos and answers, not code.
