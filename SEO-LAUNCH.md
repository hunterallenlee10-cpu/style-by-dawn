# SEO launch checklist: Style by Dawn

The site ships in **demo mode**: every page says `noindex, nofollow`, every response carries `X-Robots-Tag: noindex, nofollow`, `robots.txt` disallows everything, and `sitemap.xml` and `llms.txt` return 404. The footer line "Built and operated by Lee Enterprises Unlimited." is the same in both modes. Nothing below happens until Dawn says yes.

## 1. Before you flip the switch
- [ ] Clear every item in the `drafts` list in `content/facts.ts` (her logo file, her photo, the Google review link, the "basics" caption for photo 08, Style House). `npm run build` in live mode refuses to run while any remain, and `npm run check -- --live` reports them.
- [ ] Run `npm run check -- --live` and confirm it ends with every check passed.

## 2. Go live on Vercel
- [ ] In the Vercel project set `NEXT_PUBLIC_SITE_MODE=live` and `NEXT_PUBLIC_SITE_URL=https://<her domain>` (no trailing slash). Redeploy.
- [ ] Confirm on the live domain:
  - View source on `/`: `<meta name="robots" content="index, follow">`
  - `curl -sI https://<domain>/` shows **no** `X-Robots-Tag` header
  - `https://<domain>/sitemap.xml` lists `/`, `/new`, `/meet-dawn`, `/visit`
  - `https://<domain>/robots.txt` points to the sitemap
  - `https://<domain>/llms.txt` returns the Markdown summary
- [ ] Redirect the `*.vercel.app` address to the real domain (Vercel: Settings, Domains).

## 3. Point Google at it
- [ ] Google Business Profile: put the home page in the website field.
- [ ] Google Search Console: add the domain property, request indexing for `/`, submit the sitemap.
- [ ] Bing Webmaster Tools: import from Search Console or add the site, submit the same sitemap.
- [ ] Make sure the host's bot protection is not blocking Googlebot, Bingbot or AI search crawlers.

## 4. Make name, address and phone identical everywhere
Use exactly: **Style by Dawn, 22725 Duke Street, Leonardtown, MD 20650, (301) 461-3147**.
- [ ] Google Business Profile, Apple Business Connect, Bing Places
- [ ] Yelp (check its phone number matches)
- [ ] The Shepherd's Old Field Market vendor page
- [ ] Facebook (shopstylebydawn)

## 5. What the site already does in live mode
- One `h1` per page, unique titles and descriptions, self-referencing canonicals.
- JSON-LD: `ClothingStore` on `/` (address, hours, phone, email, map link, Facebook and Instagram, inside Shepherd's Old Field Market), `BreadcrumbList` on the three inner pages, `FAQPage` with only the two fully factual answers (where and hours). No rating or review markup: reviews appear only as plain attributed text.
- Open Graph and Twitter cards with the 1200x630 image.

## One honest line for Dawn
"The site is ready. Ranking from here depends mostly on your Google profile, Google reviews, consistent listings and links."
