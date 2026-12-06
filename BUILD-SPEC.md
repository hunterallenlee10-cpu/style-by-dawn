# Build spec: Style by Dawn upgrade (style-by-dawn.vercel.app)

## 0. What this is

You are upgrading an existing Next.js demo site, already deployed on Vercel at https://style-by-dawn.vercel.app/ with four pages: `/`, `/new`, `/meet-dawn`, `/visit`. This is a refinement of the code in this repo, not a rebuild. Keep what works (routing, the hold request flow, the demo noindex setup, the facts already in the content files). Rebuild any section named below as weak.

The business: Style by Dawn, a women's boutique inside Shepherd's Old Field Market (SOF Market), 22725 Duke Street, Leonardtown, MD 20650. Owner: Dawn. Phone and text: (301) 461-3147. Email: mystylebydawn@gmail.com. Facebook: /shopstylebydawn. Hours: Tuesday to Saturday 10 AM to 7 PM, Sunday 11 AM to 5 PM, Monday closed. Dawn has run boutiques at SOF Market since it opened in 2016. Her mannequin is named Stiffany. Tagline: "Be your best you." Her stated aim: "Women's fashion at affordable prices to help you feel fabulous every day!" A second shop, Style House on Park Avenue, is mentioned in the current FAQ and Meet Dawn page.

These are the only confirmed facts. Anything else already in the repo (for example "Dawn grew up in St. Mary's County", the Instagram link, the piece names, the "a block off the square" line) must trace to a source noted in the facts file. If you cannot find its source in the repo, mark it DRAFT in the facts file so the live build blocks on it. Never invent reviews, ratings, prices, sizes, dates or history.

## 1. Diagnosis (ranked) and the target feeling

What holds the current site back, worst first:

1. Photos are shown bigger than they are. The sources are Facebook sized (264x330, 264x264, 264x352, 437x328, 448x448) with Dawn's watermark, and they render at 250 to 567 CSS pixels, so the clothes look soft. The layout was designed for large photography that does not exist.
2. The hero reads as a mock-up. A pink panel, a drawn rod and clip-art hangers, cards cut off at the edge. On a phone the first screen is mostly text; the clothes start low or below the fold.
3. One pattern repeated eleven times. Uppercase eyebrow label, serif heading, polaroid card with a pin dot and a caption pill, on alternating blush, off-white and sage bands. Nothing has more weight than anything else, and heading sizes are inconsistent (the Stiffany heading is roughly three times the "Since 2016" heading).
4. Dead space and misalignment. Empty half screens under the occasion buttons, the gifts collage, the closing band and on `/visit`. The occasion photo starts below its heading; on mobile it sits on a different left edge than the text.
5. The same three photos repeat. The storefront appears four times, the Stiffany dress and coat photo three times, the sherpa wall three times. The shop looks smaller than it is.
6. Visible unfinished parts. A dashed PLACEHOLDER box for Google reviews, a PLACEHOLDER box for Dawn's photo, a hand-drawn fake map.
7. Mobile chrome fights the content. A back-to-top circle floats over photos directly above the sticky bar; together they cover about 120px. The occasion pill row touches the left screen edge and clips "Weekend easy".
8. Small glitches that cost trust. The modal jumps height between steps and its progress bar does not match "Step 1 of 3". `/visit` marks Sunday as "Today" in berry after closing time. Some content is faded out until scrolled (a review quote sits at low opacity; a blank band shows above gifts on mobile).
9. The display serif is used at text sizes. Libre Caslon Display has hairline strokes; at 17 to 20px (quotes, FAQ questions, "Since 2016") it looks thin and grey.
10. Claims the site cannot keep and stiff SEO copy. "New this week" and "Look of the week" sit on static content (a 1776 to 2026 freedom tee is listed as new in December). Inner page h1s read like title tags ("Meet Dawn, owner of Style by Dawn in Leonardtown" over four lines). The header logo is a raster rectangle while the footer has a clean script wordmark.

Target feeling: a Leonardtown boutique site that makes Dawn say "I need this" within five seconds. It should feel like a small printed lookbook she made herself: editorial, warm, a little playful, unmistakably her shop (sage sign, barn wood walls, string lights, Stiffany at the front). Clothes on the first screen of every device. Nothing looks unfinished.

## 2. Finish the whole build in this session

Do all of it now. Ordinary obstacles (a failing build, a type error, a missing package, a layout that does not work at one width) are yours to solve. Do not end by listing leftovers. Stop to ask only if an action would be destructive, would need credentials, or would need a business fact you do not have (then mark it DRAFT and continue).

First actions, in order:

1. Save this entire prompt as `BUILD-SPEC.md` in the repo root.
2. Write a short `CLAUDE.md` (under 40 lines): project purpose, commands, the demo and live switch, the photo size rule, the facts file path, "no em dashes or double hyphens in copy", "real facts and real photos only".
3. Make sure git is initialised and the tree is clean; commit the starting state as "baseline before upgrade".
4. Write `implementation_kickstart.md`: the phases from section 10 as checkboxes. Tick them as you go and commit after each phase.
5. Print installed versions of Node, Next.js, React, Tailwind and the motion library. If the repo is already on Next.js 16, React 19 and Tailwind 4, leave it. If not, upgrade to current stable and handle the breaking changes: route `params` and `searchParams` are async and must be awaited; `middleware.ts` becomes `proxy.ts`; `next lint` is gone, so run ESLint directly with a flat config; Tailwind 4 defines tokens in CSS with `@theme` instead of a JS config. Run the build after the upgrade before touching design.
6. Read the existing content and facts files, the hold modal, the header, the layout and `next.config`. Find the existing demo and live switch and reuse it (if none exists as one variable, create `SITE_MODE` with values `demo` and `live`, default `demo`).
7. Run a script that prints every image in the repo with its natural width and height. Save the result as `content/photo-manifest.json`. Every layout decision about photos below depends on these numbers.

## 3. Art direction: "String Lights on Duke Street"

A printed lookbook on warm paper. Dawn's sage sign and script wordmark stay the brand anchors. Berry stays the one action colour. Two things are new: a deep pine green that gives the page one dark, evening moment (closing band and footer, like the shop lit up under its string lights), and a tiny bulb amber used only on that dark surface. Blush is demoted from a band colour to an occasional tint. Photos are treated as small prints laid on the page at their true size, never as big hero imagery.

### 3.1 Colour tokens (define in `@theme` as OKLCH with the hex in a comment)

| Role token | Hex | OKLCH | Use |
|:-|:-|:-|:-|
| paper | #FAF6F0 | oklch(97.5% 0.009 78) | page background, theme-color |
| paper-deep | #F2EADF | oklch(94.0% 0.017 76) | cards, photo mats, alternate surface |
| blush | #F1E3DF | oklch(92.6% 0.016 37) | one tinted surface at most per page |
| sage-tint | #DDE6DC | oklch(91.5% 0.016 143) | one soft band per page (Stiffany) |
| sage-plaque | #B7CBB9 | oklch(82.2% 0.033 148) | logo plaque colour, small accents |
| sage-ink | #3D5846 | oklch(43.3% 0.044 155) | labels, links on light, icons |
| pine | #22332A | oklch(30.3% 0.028 161) | closing band and footer background |
| pine-raised | #2E4337 | oklch(36.1% 0.034 159) | cards on pine |
| berry | #8E3A4E | oklch(46.8% 0.115 8) | primary button, active state |
| berry-deep | #732A3D | oklch(39.7% 0.104 7) | hover, pressed, focus ring on light |
| berry-tint | #F5E4E5 | oklch(93.3% 0.019 13) | selected chip background |
| ink | #2A211D | oklch(25.7% 0.016 45) | headings and body text |
| ink-soft | #5C4F48 | oklch(43.8% 0.021 50) | secondary text, captions |
| line | #E0D5C8 | oklch(87.8% 0.021 72) | decorative hairlines only |
| line-strong | #8A7B70 | oklch(59.3% 0.025 59) | input and chip borders (must reach 3:1) |
| on-dark-soft | #C9D6CB | oklch(86.3% 0.021 150) | secondary text on pine |
| bulb | #EDB95A | oklch(81.5% 0.127 80) | accents and focus ring on pine only |

No pure black or white anywhere; all neutrals carry a warm or sage tint. Proportions on any full page: about 62% paper, 14% paper-deep and sage-tint together, 10% pine, 8% ink (text), 4% berry, 2% bulb and blush. If a screenshot looks pink overall, blush is overused.

Contrast for every pair in use (target 4.5:1 for body text, 3:1 for large text and UI). Use only these pairs; if you need a new pair, compute it and add it here in BUILD-SPEC.md first.

- ink on paper 14.6, on paper-deep 13.2, on blush 12.6, on sage-tint 12.3, on sage-plaque 9.2, on berry-tint 12.8
- ink-soft on paper 7.3, on paper-deep 6.6, on blush 6.3, on sage-tint 6.2
- sage-ink on paper 7.3, on paper-deep 6.6, on blush 6.3, on sage-tint 6.1
- paper on berry 6.8 (button label), paper on berry-deep 9.2
- berry on paper 6.8, on paper-deep 6.2, on blush 5.9, on sage-tint 5.7 (links, active text)
- berry-deep on berry-tint 8.0 (selected chip)
- paper on pine 12.4, on pine-raised 9.9; on-dark-soft on pine 8.9, on pine-raised 7.1; bulb on pine 7.4
- line-strong on paper 3.8, on paper-deep 3.4 (UI borders)
- Added during the build (computed with `lib/contrast.ts`): berry-deep on paper 9.2, on paper-deep 8.3, on sage-tint 7.7, on blush 7.9 (hover text and the focus ring on light surfaces); line-strong on sage-tint 3.2 (outline buttons on the map card); bulb on pine-raised 5.9 (focus ring on cards on pine)
- line on paper 1.3 and bulb on paper 1.7 are decorative only. Never use them for text or for a border that carries meaning.

Disabled controls: never white on pale berry (the current "Pick a day to continue" button fails contrast). Use ink-soft text on paper-deep with a line-strong border.

### 3.2 Type

Keep the two families: Libre Caslon Display for display sizes and Instrument Sans for everything else, both through `next/font` with `display: swap` and subsets limited to Latin. Rule that fixes the thin grey serif problem: Caslon Display is only allowed at 28px and above. Quotes, FAQ questions and card titles smaller than that are set in Instrument Sans (quotes may use its italic). Do not add a third family.

Seven steps, fluid between 375 and about 1200px wide:

| Token | clamp() | Range | Family, weight, leading, tracking |
|:-|:-|:-|:-|
| text-display | clamp(2.75rem, 1.6rem + 5.2vw, 5.5rem) | 44 to 88px | Caslon, 400, 0.98, -0.01em |
| text-h1 | clamp(2.25rem, 1.55rem + 3.1vw, 4rem) | 36 to 64px | Caslon, 400, 1.04, -0.005em |
| text-h2 | clamp(1.75rem, 1.35rem + 1.8vw, 2.75rem) | 28 to 44px | Caslon, 400, 1.1 |
| text-h3 | clamp(1.375rem, 1.25rem + 0.55vw, 1.75rem) | 22 to 28px | Instrument Sans, 600, 1.2 |
| text-lede | clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem) | 18 to 21px | Instrument Sans, 400, 1.5 |
| text-body | clamp(1rem, 0.96rem + 0.18vw, 1.0625rem) | 16 to 17px | Instrument Sans, 400, 1.6 |
| text-small | 0.875rem | 14px | Instrument Sans, 500, 1.45 |

Every h2 on the site uses text-h2. Only the home headline uses text-display. Body line length stays between 45 and 72 characters. Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs. Uppercase tracked labels are allowed in exactly three places (see 4.0).

### 3.3 Space, radius, shadow, motion

- Spacing scale (rem): 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8. Section padding is one token: clamp(3.5rem, 2rem + 6vw, 7rem) top and bottom. No section may have more empty space below its last element than its section padding.
- Layout: 12 column grid, max content width 1240px, gutters 24px, page inline padding clamp(1.25rem, 4vw, 3rem). At 1440 the content fills the grid; no centred narrow columns floating in wide bands.
- Radius: 2px for photos (prints have square corners), 10px for cards and the dialog, 999px for chips and buttons. Nothing else.
- Shadow: `shadow-print` 0 1px 0 rgb(42 33 29 / 0.06), 0 10px 24px -14px rgb(42 33 29 / 0.28) for photo prints; `shadow-raised` 0 18px 40px -20px rgb(42 33 29 / 0.35) for the dialog and sticky bar. No other shadows.
- Motion: durations 120ms (press), 220ms (hover, chips), 420ms (panels, dialog), 700ms (the Stiffany reveal). Easings: `ease-out-soft` cubic-bezier(0.22, 1, 0.36, 1) for entrances, `ease-in-out-soft` cubic-bezier(0.65, 0, 0.35, 1) for moves. Animate only transform, opacity and clip-path.

### 3.4 The photo rule (this fixes problem 1)

A photo is never rendered wider in CSS pixels than its natural pixel width from the manifest, at any viewport. A 264px wide photo gets a slot of at most 264px. Reason: these are small Facebook files and stretching them is what makes the current site look cheap. Enforce it in code: one `Print` component takes the manifest entry, sets `width` and `height`, caps `max-width` at the natural width, and passes a `sizes` value that matches the slot. `npm run check` fails if any rendered image exceeds its natural width at 375, 768 or 1440.

Design for small prints instead of fighting them:

- Print treatment: square corners, a 6 to 10px paper-deep mat, a 1px line keyline, `shadow-print`, and one shared fine grain overlay (a tiny inline SVG turbulence pattern at about 6% opacity, multiply blend) that hides softness. One mild warmth filter (for example saturate 0.96, contrast 1.03) evens out mixed white balance. No duotone on product photos; shoppers need true colours.
- Contact sheets: several true-size prints in a tight grid with 12px gaps read as an editorial lookbook and fill width without enlarging anything.
- Rails: horizontal strips of true-size prints.
- Watermarks stay. Never crop, blur, cover or retouch Dawn's watermark, and never crop a photo so that the watermark is cut in half.
- Never use a small photo as a background, never stretch, never use `object-fit: cover` on a slot larger than the file.
- No photo appears more than once on a page. The storefront photo is used once on home (closing band), once on `/visit`, and nowhere else.
- Remove every pin dot and caption pill. Captions are plain text-small under the print, in ink-soft, with a number where it helps ("No. 03 Pink plaid shacket").

## 4. Section by section

### 4.0 Global rules for sections

- Uppercase labels: allowed only (a) inside the home h1, (b) as the step counter in the dialog, (c) as column headings in the footer. Delete all others (SINCE 2016, SHOP BY OCCASION, PICK THE PLAN, DAWN'S NOTE, THE PIECES, LOOK OF THE WEEK, NEW THIS WEEK, FOR THE HOLIDAYS, KIND WORDS, GOOD TO KNOW, THE OWNER, VISIT AND CONTACT). Headings carry the section on their own.
- Bands: home uses paper for most sections, sage-tint once (Stiffany), paper-deep once (kind words), pine once (closing band, flowing into the footer). No alternating stripes.
- Time claims: "New this week" and "Look of the week" become "New in" and "Stiffany's look" unless a piece has a real `postedOn` date in the content file. Where a date exists show it as month and year. Nav label becomes "New in" (URL stays `/new`).
- The green dash line ("New this week: holiday snapbacks...") is removed from the hero and from `/new`. Its content can live in the lede.

### 4.1 Header

- Replace the raster plaque with the clean script wordmark already used in the footer. Search the repo for that asset; if it is an SVG, reuse it; if it is a transparent PNG, use it at or below its natural size. If only the raster plaque exists, rebuild the plaque in CSS (sage-plaque rectangle, 1px sage-ink inner keyline, 2px radius) with the transparent wordmark inside, so header and footer share one mark. Do not redraw or auto-trace the script lettering. Add "ask Dawn for the logo file" to the hand-back if no vector exists.
- Desktop: wordmark left, nav (New in, Meet Dawn, Visit) centre, one berry button "Hold it for me" right. "Get directions" leaves the header because the hero and the Visit page carry it. Height 72px, 64px after scroll, with a hairline in `line`. Active page marked with a berry underline and `aria-current`.
- Mobile (below 768): wordmark left, menu button right (44px target, labelled "Menu"). The menu is a full-height panel with the three links at text-h2, the open or closed status, phone and directions. It traps focus, closes on Escape and on navigation.
- Skip link "Skip to content" as the first focusable element.

### 4.2 Home hero (rebuild)

Purpose: headline and real clothes together on the first screen at every size.

Markup: one h1 containing two block spans, a small label "Women's boutique in Leonardtown, MD", a visually hidden colon and space, then "Be your best you." in text-display. Read aloud and in the outline it becomes "Women's boutique in Leonardtown, MD: Be your best you." This fixes the current jammed h1.

Lede (text-lede, one paragraph): "Women's fashion at affordable prices, styled by Dawn herself, inside Shepherd's Old Field Market on Duke Street."

Status line (text-small, computed on the client, see 4.11): for example "Open now until 7 PM" or "Closed now. Opens Tuesday at 10 AM", then "Inside SOF Market, 22725 Duke Street".

1440 layout: headline block spans columns 1 to 7, lede and buttons in columns 1 to 5 beneath it, with the status line right-aligned in columns 9 to 12 on the headline baseline. Buttons: "Hold it for me" (berry, opens the dialog) and "Get directions" (outline, opens the Google Maps directions link in a new tab). Directly under, across the full grid width, the lookbook rail (signature moment two, section 5.2): five true-size prints visible plus a peek of the sixth. The top of the rail must sit above the fold at 1440x800. Remove the pink panel, the rod and the hanger drawings.

One decorative motif replaces them: a thin sagging wire with five or six small bulbs drawn as one inline SVG above the rail (line colour on paper, bulb colour dots), echoing the shop's real string lights. It appears here and once more on the pine closing band, nowhere else. Look at it in the screenshots; if it reads as clip art, delete it and keep a plain hairline.

375 layout: header 56px, h1 (label on one line, headline on one line at 44 to 46px), lede trimmed to two lines, then the rail immediately. The hero buttons are not repeated on mobile because the sticky bar (4.10) carries the same actions. At 375x667 at least 180px of rail photo must be visible above the sticky bar on first paint. Status line sits under the rail.

LCP: the h1 text should be the LCP element. The first two rail images are `priority` with `fetchPriority="high"`; the rest lazy.

### 4.3 Proof strip (replaces the "Since 2016" band)

A slim strip on paper with hairlines above and below, not a full band. Three cells at 1440 (4 columns each), stacked at 375:

1. "At Shepherd's Old Field Market since it opened in 2016." (text-h3)
2. The short quote in Instrument Sans italic at text-lede: "Dawn actually helped me so much! She helped me pick out some amazing outfits, and showed me different ways to wear the items." with "Jessica R., via Facebook, April 2019" and the "Read it on Facebook" link.
3. Text Dawn: (301) 461-3147 as a real `sms:` link plus a `tel:` link, 44px targets.

The storefront card leaves this spot. This also fixes the mobile issue where the info rows were stranded below the storefront card.

### 4.4 Stiffany (signature moment one)

Sage-tint band. Heading (text-h2): "Meet Stiffany." Copy: "She lives at the front of the shop and gets dressed before anyone else." Then Dawn's line as a quote: "Stiffany is ready to head out in style!" with "From Dawn's Facebook post". Button: "Hold Stiffany's look" (opens the dialog with this look preselected, landing on the size step).

1440: text in columns 1 to 5, the dressing reveal in columns 7 to 12, both vertically centred, the photo top aligned to the heading cap height. 375: heading, one line of copy, the reveal, then quote and button. Full spec in 5.1. The photo is at its true size, so the band is shorter than today; that is intended.

### 4.5 "Where are you headed?" (occasion picker)

Heading (text-h2): "Where are you headed?" Sub: "Pick the plan. Dawn already put the outfit together." Tabs: Dinner out, A day in town, Weekend easy, Holiday season, Something fun. Build as a proper tablist (arrow keys move, `aria-selected`, panels labelled). Each tab is also a real anchor so rail links work without JS. Without JS all five panels render stacked.

Because Dinner out is the same outfit as Stiffany's current look, do not show that photo twice on the page: the Dinner out panel shows the pieces list and a text link "See it on Stiffany, above" instead of a photo, and the default selected tab is "A day in town".

1440: a two column block with tops aligned. Left (columns 1 to 6): tabs, then the panel title (text-h3), Dawn's note where one exists (plain quote, source line "From Dawn's Facebook posts"), the pieces as a simple list without dashes or a label, then the buttons "Hold this look for me" (dialog, look preselected) and "Text Dawn about it" (`sms:` with a prefilled line naming the look). Right (columns 8 to 12): one print at true size, top aligned with the tablist. If a look has several photos, show up to three small thumbnail buttons (72px, 44px minimum target) under the print that swap it. Delete the rotated stacked pile; watermark fragments peek out from under it and the "Next look" control falls off the screen.

375: the tab scroller gets inline padding equal to the page padding plus matching `scroll-padding-inline`, so the first pill never touches the screen edge and the last pill can scroll fully into view; add a soft edge fade on the trailing side only. Photo sits on the same left edge as the text. No gap larger than 24px between tabs and panel.

Reserve panel height (CSS grid stacking all panels in one cell, only the active one visible) so switching tabs never shifts the page.

### 4.6 "New in" (home)

Heading: "New on the racks." Right-aligned sub on the heading baseline: "Tap a piece and Dawn will hold it for you."

1440: a contact sheet, six prints in one row or two rows of three depending on natural widths, each at true size, 16px gaps, the sheet left aligned to the grid, plain captions beneath. The whole tile is one button that opens the dialog with that piece preselected; on hover the print lifts 2px and "Hold it" appears in the caption row; on focus the same with a visible ring. 375: two columns of prints at true size or smaller, captions under each.

Choose six pieces that do not appear elsewhere on the home page. Leave the freedom tee out of the home selection in December; it stays on `/new` under Graphic tees. End with one outline button: "See everything new" linking to `/new`. No blank space below it beyond section padding.

### 4.7 Gifts (seasonal, compact)

A compact module on paper, not a band, controlled by a `seasonal` entry in the content file with a `showUntil` date so it removes itself after the holidays. Heading: "Gifts she'll actually wear." Copy: "Sherpa quarter zips, buffalo check backpacks, slipper boots and Merry & Bright caps, all at the shop now." Button: "Hold a gift for me" (dialog, "A gift" preselected).

1440: heading and copy in columns 1 to 5; in columns 6 to 12 a tidy row of up to three true-size prints with 16px gaps, tops aligned, no rotation, no overlap. This closes the empty gap in the middle and the blank lower third. 375: heading, copy, button, then the prints as a short snap row. Use gift photos not already used in "New in".

### 4.8 Kind words

Paper-deep surface. Heading: "What shoppers say." Three quotes with equal weight in three columns at 1440 (stacked at 375), each in Instrument Sans at text-lede with name, "via Facebook" and month and year exactly as known:

- Jessica R., April 2019: "The clothes are all superb, amazing, boutique quality, but affordable prices!" (her second paragraph; the first is already in the proof strip, so nothing repeats)
- De'Lores R., November 2018: "Great clothes and affordable check her out!"
- AnnMarie A. (no date known; show none): "Beautiful Apparel! Friendly Customer Service!"

Then "See all recommendations on Facebook". Quotes are plain text and visible on load. No stars, no rating numbers, no review schema. Remove the oversized pale quotation mark.

The dashed PLACEHOLDER box goes. In demo mode render one quiet reserved slot instead (see 4.12) reading "Reserved for Dawn: a link to her Google reviews." In live mode, if the Google review URL exists in the facts file, show a text button "Read or leave a Google review"; if it does not, the slot is absent and nothing breaks.

### 4.9 FAQ and closing band

FAQ on paper. Heading: "Questions, answered." 1440: heading and "Anything else? Text Dawn at (301) 461-3147." in columns 1 to 4, questions in columns 6 to 12. Questions in Instrument Sans 600 at text-h3 size (not Caslon). Use native `details` and `summary` so it works without JS; the plus rotates to a cross; each summary row is at least 48px tall. Keep the six existing questions. Answers must contain only facts from the facts file. "What sizes do you carry?" and "What does it cost?" must not state sizes or prices that are not confirmed; if the current answers do, rewrite them to "Text Dawn and she will tell you what is in today" style wording and add the facts to the Ask Dawn list. Add FAQPage JSON-LD only for answers that are fully factual.

Closing band on pine, flowing straight into the pine footer with a single hairline between them. Heading (text-h1, paper): "See it on Stiffany. Try it on with Dawn." Under it: today's status, the address, and the buttons "Hold it for me" (berry) and "Get directions" (outline in paper). 1440: text in columns 1 to 6, the storefront photo in columns 8 to 12 at its true size (437px wide at most) as a print with a paper mat, the string light motif above it in bulb. 375: heading, buttons, then the photo. Section padding only; the current blank space below is removed.

Footer on pine: script wordmark (light version, or the transparent mark on a sage-plaque plaque if no light version exists), "Be your best you!", the phone number as a large `tel:` link, "Text Dawn" and the email as links with 44px targets. Columns Visit, Hours, Pages, Follow along use small uppercase labels that are not heading elements (use a `p` or `h3` inside a `nav` or `section` with an `aria-label`; they must not be h2). Show Facebook. Show Instagram only if a real handle is in the facts file. Bottom line: "© 2026 Style by Dawn. Women's boutique in Leonardtown, St. Mary's County, Maryland." and the existing company line "Built and operated by Lee Enterprises Unlimited." Leave that line exactly as it is now (same wording, same link, both modes); Hunter has decided it stays, so do not reword, remove or replace it. Add a plain "Back to top" text link here.

### 4.10 Floating layers

- Delete the floating back-to-top button on every breakpoint.
- Mobile only (below 768): one sticky bottom bar, 64px plus the safe-area inset, paper background, hairline top, `shadow-raised`. Three actions: Directions, Text Dawn, and the berry "Hold it for me". Each at least 44px tall.
- The bar hides while the dialog or the menu is open, while the on-screen keyboard is open, and when the footer enters the viewport (the footer has the same actions).
- `body` gets bottom padding equal to the bar height, and `html` gets `scroll-padding-bottom` of the bar height plus 16px and `scroll-padding-top` of the header height plus 16px, so a focused element is never under the bar or the header.
- Desktop has no floating elements other than the sticky header.

### 4.11 "Hold it for me" dialog and hours logic

Use the native `dialog` element with `showModal()` (focus trap, Escape, inert background), return focus to the opener on close, label it with its visible title, and lock background scroll without layout shift (`scrollbar-gutter: stable`).

Size never jumps: desktop 560px wide with a fixed height (about 600px, or min(600px, 90dvh)); the header and footer of the dialog are fixed and the step body scrolls if needed. Mobile: a bottom sheet with a fixed height of about 88dvh. Steps cross-fade inside the fixed frame.

Header: title "Ask Dawn to hold it" (an `h2` inside the dialog only while open; because the dialog is not rendered into the page outline when closed, it must not appear in the page's heading list), a step counter "Step 1 of 3", and a three segment progress bar that fills one, two, three segments. Step questions are `h3`. Remove the extra "HOLD IT FOR ME" label.

1. "What caught your eye?" Chips: Dinner out, A day in town, Weekend easy, Holiday season, Something fun, Something I saw on Facebook, A gift, "Not sure yet, help me pick". Drop the repeated word "look". If opened from a specific piece or look, show it as a small print with its caption and start on step 2.
2. "Your size" Chips: S, M, L, XL, Not sure. Do not add other sizes unless the facts file confirms them.
3. "When can you stop in?" Day chips for the next seven days in America/New_York time; days when the shop is closed, and today after closing time, are disabled with the reason in text ("Closed"). Plus "Not sure yet". Optional first name field with a visible label and a line-strong border.

The action button is always enabled; if no day is chosen, pressing it shows "Pick a day first" next to the chips and moves focus there. Reason: a disabled button with a pale label fails contrast and gives no feedback.

After step 3, the same frame shows the honest final panel: the exact message in a read-only box ("Hi Dawn, could you hold the [look or piece] for me in [size]? I can stop in [day]. [Name]"), and then:

- On touch devices: primary button "Text my request to Dawn" (an `sms:` link to +13014613147 with the body prefilled, using the form that works on both iOS and Android), with secondary "Copy message" and "Email instead".
- On desktop: primary "Copy message" (confirms with "Copied"), secondary "Email Dawn" (a `mailto:` with subject and body), and the number shown as text.
- Only after the visitor taps one of these, show: "Almost done. Send the text that just opened. Your hold is confirmed when Dawn replies." Never show a success state before that tap, and never claim the request was sent, because the site sends nothing itself.

Keep the line "Rather talk? Call or text (301) 461-3147" in the dialog footer.

Hours logic, one shared function used by the hero, the dialog, the closing band and `/visit`: compute in America/New_York from the hours in the facts file; return one of "Open now until 7 PM", "Opens today at 11 AM", "Closed now. Opens Tuesday at 10 AM". Render the hours table statically; add the status and the "Today" marker on the client after mount so cached HTML is never wrong. On `/visit`, when today's hours are over, the row keeps a neutral "Today" tag in ink-soft and the status line above the table says "Closed now. Opens Tuesday at 10 AM." The berry highlight is used only while the shop is open. Unit test the function for: Sunday 5:03 PM, Monday noon, Tuesday 9:59 AM, Saturday 6:59 PM, Saturday 7:00 PM.

### 4.12 Reserved slots (demo mode only)

One `ReservedSlot` component replaces every PLACEHOLDER box: paper-deep card, 1px sage-plaque keyline, the script wordmark at low opacity in a corner, a short line such as "Reserved for Dawn: a photo of her in the shop". It is sized like the thing it stands for and looks intentional. It renders only when the mode is `demo`. In `live` mode the component throws at build time if its real content is missing, and `npm run check` in live mode fails on any ReservedSlot, any "PLACEHOLDER" string and any DRAFT fact.

### 4.13 /new

- h1 (text-h1): "New at Style by Dawn". Lede: "The latest pieces Dawn has posted from the shop inside Shepherd's Old Field Market in Leonardtown. See something you like? Ask her to hold it in your size." One paragraph, no keyword repetition beyond that.
- Filter chips stay (All, Sweaters and cardigans, Jackets and vests, Dresses, Denim, Bags and hats, Cozy and gifts, Graphic tees), 44px tall, with `aria-pressed`, and a polite live region for "Showing 19 pieces". Filters work as links with a query string so they function without JS; filtering must not shift the header or chips.
- Grid: replace masonry with a contact sheet. CSS grid, columns sized to the print widths (about 264px), rows aligned by the top edge, captions under each print, row gap 40px. 1440: four columns. 375: two columns (prints scale down, never up).
- Each tile is one button (opens the dialog with that piece preselected). Remove the two full buttons per card. On hover or focus the caption row shows "Hold it". Inside the dialog's first panel add the secondary link "Text Dawn about this" so that path still exists.
- Where a real post date exists, show month and year in the caption.
- End with a pine strip repeating the status, address and two buttons, so the page does not stop at the grid.

### 4.14 /meet-dawn

- h1 (text-h1): "Meet Dawn, owner of Style by Dawn". Lede: "Dawn has run boutiques at Shepherd's Old Field Market in Leonardtown since it opened in 2016."
- 1440: text columns 1 to 6; columns 8 to 12 hold the ReservedSlot for Dawn's photo in demo mode (portrait ratio, about 320 by 400). Do not use the storefront photo here; it is already on home and `/visit`.
- Body: tidy the repeated "Dawn ... Dawn has" sentence into natural prose using only sourced facts. Her aim as the pull quote in Caslon at text-h2: "Women's fashion at affordable prices to help you feel fabulous every day!"
- "Three steps, one whole look." stays as a numbered three column row (1, 2, 3 in Caslon numerals, text in Instrument Sans), no cards, no pins.
- A short Stiffany paragraph with one small print that differs from the home Stiffany photo if another exists; otherwise text only with a link to the home section.
- Style House on Park Avenue: one sentence only if the facts file has a sourced description; otherwise leave the existing mention marked DRAFT.
- Close with the same pine strip as `/new`.

### 4.15 /visit

- h1 (text-h1): "Visit Style by Dawn in Leonardtown". Lede: "Inside Shepherd's Old Field Market at 22725 Duke Street, Leonardtown, MD 20650." Then the live status line and the buttons "Get directions" and "Ask Dawn to hold something".
- 1440: a two column block with no empty region. Left (columns 1 to 5): storefront print at true size with the caption "Come on in, the door is open.", and beneath it "Getting here": walking and parking notes only if sourced, otherwise omit. Right (columns 7 to 12): hours table (text-body, tabular numbers, one row per day) with the status logic from 4.11, then Call, Text and Email as three equal buttons.
- Map: delete the drawn street lines; invented street geometry is a false picture of the town. Replace with a designed map card on sage-tint: the address in text-h3, the buttons "Open in Google Maps" and "Open in Apple Maps", and a third button "Show the map here" that, only on click, swaps the card for a Google Maps embed `iframe` (titled, lazy, fixed 16:10 box so nothing shifts) with a one line note that the map is loaded from Google. Nothing from Google loads before that click.
- 375: status and buttons, hours, storefront print, map card, in that order.

## 5. Two signature moments, and only two

### 5.1 Stiffany gets dressed

First inspect the source. If the dress photo and the coat photo exist as two separate files, use them. If there is only the single side by side composite (one watermark across the seam), keep it whole and uncropped at its true size.

Behaviour with the composite: a paper-deep veil covers the "coat" half and carries the caption "Step 2: add the coat" and a button "Add the coat". Pressing it (or the section reaching the middle of the viewport once) wipes the veil away with a 700ms clip-path move, like sliding a coat off a hanger, and the caption changes to "Ready to head out". A small "Start over" text button resets it. With two separate files, cross-wipe one print over the other in the same frame instead.

Rules: the veil is added by script after hydration, so the HTML default (and the no-JS view) shows the full photo with both captions "Step 1: the dress" and "Step 2: add the coat". With `prefers-reduced-motion: reduce`, there is no veil or wipe; both steps show and the button is absent. The button is a real `button` with `aria-pressed`; the change is announced in a polite live region. The frame has fixed dimensions, so nothing shifts. No scroll hijacking; the reveal never blocks scrolling.

### 5.2 The lookbook rail

A horizontal rail of true-size prints under the hero headline. Each item is a link to its occasion panel anchor, with a caption like "No. 02 Pink plaid weather".

Build it on native scrolling: `overflow-x: auto`, `scroll-snap-type: x proximity`, inline padding and matching scroll padding, `overscroll-behavior-x: contain`. It works by touch, trackpad, shift and wheel, and keyboard (each item focusable, the rail a labelled region). Add previous and next buttons (44px) that scroll by one item and disable at the ends. On fine pointers add drag to scroll with a grab cursor (the normal system cursor, not a custom one), with a 6px threshold so a click still follows the link. The tactile detail: each print has a tiny fixed tilt (between minus 1.2 and 1.2 degrees, from a list, not random at runtime) and straightens with a 2px lift on hover or focus. A thin progress line under the rail shows position; where scroll-driven animations are supported drive it with a scroll timeline, otherwise hide it.

Fallbacks: without JS it is a plain scrollable row with working links. With reduced motion: no tilt change, smooth scrolling off. Vertical page scroll on phones must never be captured by the rail.

### 5.3 Quiet polish everywhere else

- Reveals: content is visible by default. Section reveals are CSS only, inside `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`: a 12px rise with opacity from 0.6 to 1, applied only to photos and secondary blocks. Never to an h1, h2, button, quote, price of entry content or anything in the first viewport. Delete the current JS reveal that leaves content faded.
- Page transitions: enable React view transitions through Next's flag if it is stable in the installed version: a 220ms cross-fade, header excluded. If it needs unstable settings or causes any flash, skip it.
- Buttons: 120ms press scale to 0.98, colour shift on hover. Links: underline offset grows on hover.
- The motion library, if kept, is imported from `motion/react` and loaded lazily only by the components that need it (the Stiffany reveal at most). Prefer CSS.
- No loaders or splash screens, no custom cursors, no scroll-jacking, no parallax on phones, no autoplaying carousels.

## 6. Glitch-proofing checklist (verify each line, then tick it in the plan file)

- Every image has width and height (or a fixed aspect box); CLS under 0.1 on every page.
- Nothing is invisible at load. With JavaScript disabled every page shows all text, photos, tab panels, FAQ answers and links.
- No horizontal overflow of the document at 320, 375, 414, 768, 1024 and 1440 (test `scrollWidth` equals `clientWidth` in a script).
- No overlapping fixed elements at any width; the only fixed elements are the header, the mobile bar and the open dialog or menu.
- The sticky bar and header never cover a focused element (tab through every page at 375 and confirm).
- Focus states visible on every interactive element: 2px berry-deep ring with a 2px paper offset on light surfaces, bulb ring on pine.
- Every tap target at least 44 by 44px, including footer links, inline phone and email links, chips, thumbnails and FAQ rows.
- Keyboard-only pass: header, menu, rail, tabs, tiles, dialog (all steps), FAQ, map card.
- 200% zoom at 1280 wide and 400% reflow at 320: nothing clipped or overlapping.
- Reduced-motion pass: no wipes, no tilts, no smooth scroll.
- Dialog: focus trapped, Escape closes, focus returns, background inert, no height jump, labelled, works at 320 wide and with the keyboard open.
- Every internal link and anchor resolves; every external link (Facebook, maps) opens the right place; `tel:`, `sms:` and `mailto:` use the facts file values.
- Images served as AVIF or WebP through `next/image` with a correct `sizes`; no image requested wider than its slot needs; hero rail's first two images preloaded; the rest lazy.
- No photo rendered above its natural width (section 3.4).
- Fonts: two families, `next/font`, no layout jump on swap (use size-adjusted fallbacks).
- JS budget: home first-load JS at or below 170 KB compressed, and never above the current 203 KB. Motion code is not in the initial bundle.
- Mobile profile (Lighthouse mobile throttling): LCP under 2.5s, CLS under 0.1, INP under 200ms (use Total Blocking Time under 200ms as the lab stand-in).
- No console errors or hydration warnings on any page.
- Home scroll length on a 375px phone drops from about 10,285px to under 7,500px.

## 7. SEO, demo mode and the launch switch

One variable, `SITE_MODE`, read in one config module. Everything below keys off it.

Demo mode (default):
- `X-Robots-Tag: noindex, nofollow` on every response: pages, images, fonts, `robots.txt`, the 404 page. Set it in `next.config` headers for all paths (and in `proxy.ts` only if something is not covered).
- `<meta name="robots" content="noindex, nofollow">` on every page.
- `robots.txt` disallows everything. No `sitemap.xml` route and no `llms.txt` (both return 404).
- Footer company line unchanged: "Built and operated by Lee Enterprises Unlimited."
- ReservedSlot components allowed.

Live mode (`SITE_MODE=live`):
- No X-Robots-Tag noindex, robots meta `index, follow`, canonical URLs on the production domain (one `SITE_URL` variable).
- `sitemap.xml` lists all four pages with last modified dates. `robots.txt` allows crawling and points to the sitemap.
- `llms.txt` in markdown: business name, one paragraph summary, address, hours, phone, email, and links to the four pages with one line each.
- JSON-LD: `ClothingStore` on the home page with name, URL, telephone, email, the full postal address, `openingHoursSpecification` for Tue to Sat and Sun, `sameAs` Facebook, an image, and `containedInPlace` naming Shepherd's Old Field Market. Add geo coordinates only if they are in the facts file. No `aggregateRating`, no `review` markup. `BreadcrumbList` on `/new`, `/meet-dawn` and `/visit`. `FAQPage` only as described in 4.9.
- The build fails if any ReservedSlot, PLACEHOLDER or DRAFT fact remains.
- The footer company line stays exactly the same as in demo mode.

Both modes: `lang="en"`, exactly one h1 per page, headings in order with no skipped levels, footer column labels not h2, the dialog title not in the page outline, descriptive link text, alt text on every image that says what is shown ("Stiffany the mannequin in a black ribbed midi dress with a leopard belt"), Open Graph and Twitter tags per page with the existing 1200x630 image.

Exact metadata:

| Page | Title | Meta description | h1 |
|:-|:-|:-|:-|
| `/` | Women's Boutique in Leonardtown, MD \| Style by Dawn | Style by Dawn is a women's boutique inside Shepherd's Old Field Market on Duke Street in Leonardtown, MD. Affordable fashion, styled by Dawn. | Women's boutique in Leonardtown, MD: Be your best you. |
| `/new` | New Arrivals \| Style by Dawn, Leonardtown Boutique | See the latest pieces Dawn has posted from her Leonardtown boutique: sweaters, jackets, dresses, denim, bags and gifts. Ask her to hold one. | New at Style by Dawn |
| `/meet-dawn` | Meet Dawn \| Style by Dawn, Leonardtown, MD | Dawn has run boutiques at Shepherd's Old Field Market in Leonardtown since it opened in 2016. Meet the owner of Style by Dawn and Stiffany. | Meet Dawn, owner of Style by Dawn |
| `/visit` | Visit Style by Dawn \| SOF Market, Duke St, Leonardtown | Find Style by Dawn at 22725 Duke Street, Leonardtown, MD 20650, inside SOF Market. Open Tue to Sat 10 AM to 7 PM, Sun 11 AM to 5 PM. | Visit Style by Dawn in Leonardtown |

Targets: Lighthouse SEO 100 in live mode. In demo mode SEO is expected near 69 because of noindex; that is correct, do not "fix" it. Performance, Accessibility and Best Practices 90 or higher on all four pages in both modes, mobile preset.

## 8. `npm run check`, screenshots, reviews, Lighthouse

### 8.1 The check script

Add `npm run check`. It builds, starts the production server, crawls the four pages plus the 404 and exits non-zero on any failure. It must test:

1. Exactly one h1 per page; no skipped heading levels; no h2 inside the footer; no dialog heading in the closed-page outline.
2. Every internal link and in-page anchor resolves (status 200, target id exists).
3. No em dash and no double hyphen in rendered text content, alt text, titles or meta descriptions (scan the rendered text, not CSS or source code).
4. Every `img` has non-empty alt (or is explicitly decorative), width and height.
5. No image is rendered wider than its natural width at 375, 768 and 1440 (headless browser measurement).
6. Every `tel:`, `sms:` and `mailto:` value, the address, and the hours text match the facts file exactly.
7. Title and meta description present, unique per page, title 60 characters or fewer, description 160 or fewer.
8. No document level horizontal overflow at 320, 375, 414, 768, 1024, 1440.
9. Mode checks. Demo: X-Robots-Tag present on a page, an image and `robots.txt`; noindex meta present; sitemap and llms.txt return 404. Live: none of the noindex signals; sitemap lists four URLs; llms.txt returns 200; BreadcrumbList on the three inner pages; ClothingStore on home without rating or review fields; zero ReservedSlot, PLACEHOLDER or DRAFT.
10. In both modes the footer of every page contains the exact line "Built and operated by Lee Enterprises Unlimited."
11. The hours function unit tests from 4.11 pass.

Run it in both modes and print the output.

### 8.2 Screenshots you must look at

After each of phases 2 to 5, capture full-page screenshots of every page at 1440 and 375 wide into `screenshots/` (plus the dialog on each step at both widths, the open mobile menu, and a first-viewport crop at 375x667 and 1440x800 of the home page). Open and view each image. Write down what looks wrong (spacing, alignment, soft photos, repeated photos, empty areas, anything overlapping) and fix it before moving on. A screenshot you did not open does not count.

### 8.3 Two independent reviews

After phase 5, start a fresh subagent with no context except the screenshots folder, the deployed or local URL and this brief: "Score this boutique site as an award juror, out of 10 in each of design (weight 40), usability (30), creativity (20), content (10). List every flaw you can see, worst first, with the page and viewport." Apply one round of fixes for everything it lists that is valid. Retake screenshots.

Then start a second fresh subagent with the same scoring brief plus a fact audit: every statement on every page is compared against the facts file; any claim without a source, any invented detail, any time claim that a static site cannot keep, is listed. Apply one round of fixes. Target a weighted score of 8.0 or higher from the second review. Print both score tables and the lists of what was fixed.

### 8.4 Lighthouse and header check

Run Lighthouse with the mobile preset on all four pages in demo mode and again in live mode (local production build is fine). Print a table: page, mode, Performance, Accessibility, Best Practices, SEO, LCP, CLS, TBT. Fix anything under target and rerun.

Print a header check for demo mode: the response headers of `/`, one image URL, `/robots.txt` and a missing URL, showing X-Robots-Tag on each (`curl -sI`). Print the same for live mode showing it absent.

## 9. Content and code hygiene

- One facts file (for example `content/facts.ts`) is the only source for name, address, phone, email, hours, links, reviews and DRAFT flags. Components import from it; no fact is typed twice.
- One content file per collection: looks, pieces (with category, caption, photo id, optional `postedOn`), seasonal module.
- No em dashes or double hyphens in any visible copy. Sentence case for headings. Plain words. Keep Dawn's own exclamation marks only inside her quotes.
- No competitor or other shop names besides Shepherd's Old Field Market and Style House on Park Avenue.
- Do not add stock photos, AI images, icons that imitate photos, or redrawn logos. Icons: one small outline set, 1.5px stroke, sage-ink or ink.
- Do not deploy to production or change Vercel settings unless the project is already wired to deploy on push; if it is, push only after all checks pass.

## 10. Phased build order (commit after each)

1. Foundations. Version check and any upgrade, facts and content files, photo manifest, `@theme` tokens, type scale, `Print` and `ReservedSlot` components, the mode switch. Build a private `/palette` route (excluded from nav, noindex in both modes, excluded from the sitemap) that shows the colour swatches with their contrast pairs, the type scale, buttons, chips, a print and the reserved slot. Screenshot it and check it against section 3 before going further.
2. Header, home hero and lookbook rail, mobile sticky bar. Check the first viewport at 375x667 and 1440x800.
3. Remaining home sections in page order, the dialog and the hours function.
4. Inner pages: `/new`, `/visit`, `/meet-dawn`, plus the 404 page in the same style.
5. Polish and QA: reveals, view transitions, the full section 6 checklist, `npm run check` in both modes.
6. Reviews, Lighthouse, header check, final fixes, hand-back.

Fallback for the hardest effect: if the Stiffany veil reveal cannot be made smooth and shift-free within two focused attempts, ship the static version (the whole photo at true size with the two step captions and the hold button) and say so in the hand-back. For the rail, if drag to scroll interferes with link clicks or vertical scrolling, remove the drag layer and keep native scroll with the two buttons.

## 11. Hand-back format

Reply with, in this order:

1. One paragraph: what changed and what the site now feels like.
2. Versions in use (Node, Next.js, React, Tailwind).
3. Before and after numbers: home scroll length at 375, first-load JS, request count.
4. The Lighthouse table for both modes.
5. `npm run check` output for both modes.
6. The header check output.
7. Both review score tables and the fixes made after each.
8. A list of every DRAFT fact and every ReservedSlot still present in demo mode (these are what Dawn must supply before launch).
9. Anything that used a fallback, and why.
10. The exact command or variable change that launches the site live.
11. Paths to the final screenshots.

## 12. Final checklist (all must be true before you hand back)

- [ ] BUILD-SPEC.md, CLAUDE.md and implementation_kickstart.md exist; every phase box is ticked; one commit per phase.
- [ ] Tokens match section 3; only listed contrast pairs are used.
- [ ] No photo above natural width; no photo repeated on a page; no pin dots, caption pills, hanger art or rotated stacks remain.
- [ ] Clothes visible in the first viewport at 375x667 and 1440x800.
- [ ] Only three kinds of uppercase label remain.
- [ ] One mobile sticky bar; no back-to-top float; nothing overlaps.
- [ ] Occasion tabs padded and aligned; no panel shift.
- [ ] Dialog: fixed size, three matching progress segments, honest final panel, success text only after a tap.
- [ ] `/visit`: correct open or closed status after hours; no drawn map; click-to-load map works.
- [ ] No PLACEHOLDER boxes; ReservedSlot only in demo; live build fails on leftovers.
- [ ] Header and footer use the same wordmark.
- [ ] Footer company line still reads "Built and operated by Lee Enterprises Unlimited." in both modes, untouched.
- [ ] One h1 per page with the exact text in section 7; titles and descriptions match.
- [ ] Demo mode hidden from search on every response; live mode fully indexable with sitemap, llms.txt and breadcrumbs.
- [ ] Section 6 checklist fully verified; Lighthouse targets met; both reviews done and fixes applied.
- [ ] Every statement on the site traces to the facts file.
