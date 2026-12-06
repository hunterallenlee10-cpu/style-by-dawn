# Style by Dawn (concept site)

Front-end-only demo site for Style by Dawn, a women's boutique inside Shepherd's Old Field Market, Leonardtown, MD. Built by Lee Enterprises Unlimited. Full brief: `BUILD-SPEC.md` (re-read the matching section at the start of each phase). Plan and log: `implementation_kickstart.md`.

## Stack
Next.js 16 (App Router), React 19, Tailwind CSS 4 (tokens in the `@theme` block of `app/globals.css`), `next/font` with Libre Caslon Display + Instrument Sans only, `lucide-react`, `@vercel/analytics`. No backend, no API keys, no motion library.

## Commands
- `npm run dev`: dev server on :3000
- `npm run build`: production build (live mode refuses to build while DRAFT facts or reserved slots remain)
- `npm run check`: builds, starts the production server, crawls every page and exits non-zero on any rule break. `npm run check -- --live` for live mode.
- `npm run lint`: ESLint flat config (`next lint` no longer exists)
- `npm run test:hours`: unit tests for the shared open/closed function
- `npm run shots`: full-page screenshots into `screenshots/`

## Demo and live switch
One variable: `NEXT_PUBLIC_SITE_MODE` = `demo` (default) or `live`, read only in `lib/site.ts`. `NEXT_PUBLIC_SITE_URL` sets canonicals. Demo: noindex meta, `X-Robots-Tag` on every response, no sitemap, no llms.txt, reserved slots allowed.

## Facts and content
- Facts: `content/facts.ts`. Every fact has its source beside it. Unsourced = `DRAFT`, which blocks the live build.
- Looks, pieces, rail, seasonal module: `content/looks.ts`. Photo sizes: `content/photo-manifest.json` (`npm run manifest`).

## Photo size rule
A photo never renders wider in CSS px than its natural width, and the design cap is half the natural width (`printMax` in the manifest) so 2x screens get one file pixel per device pixel. Always render photos through `components/Print.tsx`. Never crop or cover Dawn's watermark. No photo twice on a page; the storefront only on home (closing band) and `/visit`.

## Rules that never bend
- Real facts and real photos only: the 21 files in `public/images/`. No stock, no AI, no redrawn logos.
- Dawn's captions are quoted exactly, never rewritten.
- No em dashes or double hyphens in any copy.
- Footer line "Built and operated by Lee Enterprises Unlimited." stays exactly as it is, both modes.
- No file over 500 lines.
