# Style by Dawn: concept site

Front-end-only concept site for Style by Dawn, a women's boutique inside Shepherd's Old Field Market, Leonardtown, MD. Built by Lee Enterprises Unlimited. Ships in **demo mode** (noindex everywhere). Read `SEO-LAUNCH.md` before going live and `BUILD-SPEC.md` for the full brief.

## Run it
```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build (live mode refuses to build while DRAFT facts remain)
npm start
```

## Checks
```bash
npm run check                       # builds, serves on :3100, crawls every page, exits non-zero on any rule break
npm run check -- --live             # the same in live mode (also runs the live guard and the JSON-LD validator)
npm run check -- --skip-build       # reuse the last build
npm run test:hours                  # unit tests for the shared open/closed function
npm run shots -- <folder> / /new    # full-page screenshots at 1440 and 375 (SHOTS=all adds the dialog steps and menu)
node scripts/lighthouse.mjs <label> # Lighthouse against a running production server
```

## Launch switch
- `NEXT_PUBLIC_SITE_MODE` = `demo` (default) or `live`, read only in `lib/site.ts`
- `NEXT_PUBLIC_SITE_URL` = the real domain, used for canonicals, the sitemap and JSON-LD

## Where things live
- Facts, each with its source: `content/facts.ts`. Unconfirmed facts are in its `drafts` list and block a live build.
- Looks, rail and occasions: `content/looks.ts`. Pieces for /new: `content/pieces.ts`. Seasonal gifts: `content/seasonal.ts`.
- Photo sizes: `content/photo-manifest.json` (`npm run manifest`). Every photo renders through `components/Print.tsx`, never wider than half its natural width.
- Design tokens: the `@theme` block in `app/globals.css`; feature styles in `app/styles/features.css`.
- Photos: `public/images/` (her 21 Facebook photos).
- Plan, log and QA checklist: `implementation_kickstart.md`. Screenshots: `screenshots/`.
