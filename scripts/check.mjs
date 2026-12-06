// npm run check [-- --live] [-- --skip-build]   (BUILD-SPEC 8.1)
// Builds, starts the production server on :3100, crawls the four pages and the 404, and exits non-zero
// on any rule break. Facts are read from content/facts.ts itself (Node strips the types).
import { createRequire } from 'node:module';
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';

const { chromium } = createRequire(import.meta.url)('playwright');
const LIVE = process.argv.includes('--live');
const MODE = LIVE ? 'live' : 'demo';
const PORT = 3100;
const BASE = `http://localhost:${PORT}`;
const PAGES = ['/', '/new', '/meet-dawn', '/visit'];
const MISSING = '/this-page-is-not-on-the-rack';
const env = { ...process.env, NEXT_PUBLIC_SITE_MODE: MODE, NEXT_PUBLIC_SITE_URL: BASE };
const { business, hours, captions } = await import('../content/facts.ts');

const results = [];
const check = (item, name, ok, detail = '') => {
  results.push({ item, name, ok: !!ok, detail });
  console.log(`${ok ? '  ok  ' : '  FAIL'} [${item}] ${name}${detail ? `: ${detail}` : ''}`);
};
const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });

console.log(`\nnpm run check, ${MODE} mode\n`);

// 0. Live guard (BUILD-SPEC 7: the live build fails while any DRAFT, PLACEHOLDER or reserved slot remains)
if (LIVE) {
  let guard = '';
  let ok = true;
  try {
    guard = sh('node', ['scripts/guard-live.mjs']);
  } catch (e) {
    ok = false;
    guard = String(e.stderr || e.stdout).trim();
  }
  check(9, 'live guard: no DRAFT facts or markers', ok, ok ? '' : `\n${guard.split('\n').map((l) => '         ' + l).join('\n')}`);
}

// Build and start. In live mode with drafts left, a QA build is made with ALLOW_DRAFT_IN_LIVE=1 so the
// remaining checks still run; the guard failure above keeps the exit code non-zero.
if (!process.argv.includes('--skip-build')) {
  console.log('  building ...');
  try {
    sh('npx', ['next', 'build'], { env: { ...env, ALLOW_DRAFT_IN_LIVE: '1' }, maxBuffer: 64 << 20 });
  } catch (e) {
    console.error(String(e.stdout).slice(-3000), String(e.stderr).slice(-3000));
    check(0, 'build', false);
    process.exit(1);
  }
}
const server = spawn('npx', ['next', 'start', '-p', String(PORT)], { env, stdio: 'ignore', detached: true });
const stop = () => {
  try {
    process.kill(-server.pid);
  } catch {}
};
process.on('exit', stop);
for (let i = 0; i < 60; i++) {
  try {
    if ((await fetch(BASE + '/robots.txt')).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 500));
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const consoleErrors = [];
page.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)/.test(m.text()) && consoleErrors.push(`${page.url()}: ${m.text()}`));
page.on('pageerror', (e) => consoleErrors.push(`${page.url()}: ${e}`));

const seen = { titles: new Map(), descs: new Map() };
const links = new Set();
const anchors = [];
const htmlCache = new Map();
const getHtml = async (path) => {
  if (!htmlCache.has(path)) {
    const r = await fetch(BASE + path);
    htmlCache.set(path, { status: r.status, html: await r.text(), headers: r.headers });
  }
  return htmlCache.get(path);
};

for (const path of [...PAGES, MISSING]) {
  console.log(`\n${path}`);
  const res = await page.goto(BASE + path, { waitUntil: 'networkidle' });
  check(2, 'status', path === MISSING ? res.status() === 404 : res.status() === 200, String(res.status()));
  const d = await page.evaluate(() => {
    const vis = (el) => !el.closest('dialog:not([open])') && el.checkVisibility();
    const heads = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(vis).map((h) => [Number(h.tagName[1]), h.textContent.trim()]);
    const meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content ?? null;
    const alts = [...document.querySelectorAll('img')].map((i) => i.getAttribute('alt') ?? '');
    const labels = [...document.querySelectorAll('[aria-label],[title]')].map((e) => (e.getAttribute('aria-label') || '') + ' ' + (e.getAttribute('title') || ''));
    return {
      heads,
      footerH2: document.querySelectorAll('footer h2').length,
      dialogHeadsInOutline: [...document.querySelectorAll('dialog h1, dialog h2, dialog h3')].filter((h) => h.checkVisibility()).length,
      title: document.title,
      desc: meta('description'),
      robots: meta('robots'),
      text: document.body.innerText,
      all: document.body.textContent,
      extra: [document.title, meta('description') || '', ...alts, ...labels].join('\n'),
      imgs: [...document.querySelectorAll('img')].map((i) => ({
        src: i.currentSrc || i.src,
        alt: i.getAttribute('alt'),
        decorative: i.getAttribute('alt') === '' && !!i.closest('[aria-hidden="true"],[role="presentation"]'),
        w: i.getAttribute('width'),
        h: i.getAttribute('height'),
      })),
      hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
      footer: document.getElementById('site-footer')?.innerText ?? '',
      company: [...document.querySelectorAll('#site-footer a')].find((a) => a.textContent.trim() === 'Lee Enterprises Unlimited')?.href ?? null,
      reserved: document.querySelectorAll('[data-reserved-slot]').length,
      jsonld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent)),
      photoIds: [...document.querySelectorAll('img')].map((i) => decodeURIComponent(i.currentSrc || i.src).match(/\/images\/(\d\d)-/)?.[1]).filter(Boolean),
    };
  });

  // 1. Headings
  const h1s = d.heads.filter(([l]) => l === 1).length;
  check(1, 'exactly one h1', h1s === 1, `${h1s}`);
  const skips = d.heads.filter(([l], i) => i > 0 && l > d.heads[i - 1][0] + 1).map(([l, t]) => `h${l} "${t}"`);
  check(1, 'no skipped heading levels', !skips.length, skips.join(', '));
  check(1, 'no h2 in the footer', d.footerH2 === 0);
  check(1, 'no dialog heading in the closed-page outline', d.dialogHeadsInOutline === 0);

  // 3. Dashes in rendered text, alt text, labels, title and description
  const dash = (d.text + '\n' + d.extra).split('\n').filter((l) => /—|--/.test(l));
  check(3, 'no em dash or double hyphen', !dash.length, dash.slice(0, 3).join(' | '));

  // 4. Images
  const badImg = d.imgs.filter((i) => i.alt === null || (i.alt === '' && !i.decorative) || !i.w || !i.h).map((i) => i.src.slice(-60));
  check(4, `every img has alt, width and height (${d.imgs.length})`, !badImg.length, badImg.join(', '));

  // Photos: none twice on a page; the storefronts only on home and /visit (CLAUDE.md photo rule)
  const dup = d.photoIds.filter((id, i) => d.photoIds.indexOf(id) !== i);
  check(5, 'no photo twice on the page', !dup.length, dup.join(', '));
  const store = d.photoIds.filter((id) => id === '01' || id === '02');
  check(5, 'storefront only on home and /visit', !store.length || path === '/' || path === '/visit', store.join(', '));

  // 6. Contact values, address and hours text
  const bad6 = d.hrefs.filter(
    (h) =>
      (h.startsWith('tel:') && h !== business.phoneHref) ||
      (h.startsWith('sms:') && !(h === business.smsHref || h.startsWith(business.smsHref + '?&body='))) ||
      (h.startsWith('mailto:') && !(h === `mailto:${business.email}` || h.startsWith(`mailto:${business.email}?`))),
  );
  check(6, 'tel, sms and mailto match the facts file', !bad6.length, bad6.join(', '));
  const addrBad = [...d.text.matchAll(/22725[^\n]{0,40}/g)].map((m) => m[0]).filter((s) => !s.startsWith(business.address.street));
  check(6, 'address text matches', !addrBad.length && (path !== '/visit' || d.text.includes(business.addressLine)), addrBad.join(' | '));
  const labels = new Set(hours.map((h) => h.label));
  const ranges = [...d.text.matchAll(/\d{1,2} [AP]M to \d{1,2} [AP]M/g)].map((m) => m[0]).filter((r) => !labels.has(r));
  check(6, 'hours text matches', !ranges.length, ranges.join(', '));
  if (path === '/visit') {
    const missing = hours.filter((h) => !d.text.includes(h.day) || !d.text.includes(h.label)).map((h) => h.day);
    check(6, 'every day and its hours on /visit', !missing.length, missing.join(', '));
  }
  if (path === '/') {
    const quoted = Object.entries(captions).filter(([, c]) => d.all.includes(c)).map(([k]) => k);
    check(6, "Dawn's captions quoted exactly where shown", quoted.length >= 2, quoted.join(', '));
  }

  // 7. Title and description
  if (path !== MISSING) {
    check(7, 'title present, 60 or fewer', d.title && d.title.length <= 60, `${d.title.length}: ${d.title}`);
    check(7, 'description present, 160 or fewer', d.desc && d.desc.length <= 160, `${d.desc?.length}`);
    check(7, 'title and description unique', !seen.titles.has(d.title) && !seen.descs.has(d.desc));
    seen.titles.set(d.title, path);
    seen.descs.set(d.desc, path);
  }

  // 9. Mode signals on the page
  if (LIVE) {
    if (path === MISSING) check(9, '404 page stays noindex', /noindex/.test(d.robots || ''), d.robots);
    else check(9, 'robots meta allows indexing', !/noindex/.test(d.robots || ''), d.robots);
    check(9, 'no reserved slot, PLACEHOLDER or DRAFT', !d.reserved && !/PLACEHOLDER|\bDRAFT\b/.test(d.text), `${d.reserved} slot(s)`);
    const types = d.jsonld.map((j) => j['@type']);
    if (path === '/') {
      const store = d.jsonld.find((j) => j['@type'] === 'ClothingStore');
      check(9, 'ClothingStore on home without rating or review', store && !JSON.stringify(store).match(/aggregateRating|"review/), types.join(', '));
    } else if (path !== MISSING) check(9, 'BreadcrumbList', types.includes('BreadcrumbList'), types.join(', '));
  } else {
    check(9, 'noindex meta', /noindex/.test(d.robots || ''), d.robots);
    check(9, 'no JSON-LD in demo', !d.jsonld.length);
  }

  // 10. Footer company line, word for word, with its link
  check(10, 'footer line exact', d.footer.includes('Built and operated by Lee Enterprises Unlimited.') && /leeenterprisesunlimited\.com/.test(d.company || ''));

  d.hrefs.forEach((h) => {
    if (/^(https?:|tel:|sms:|mailto:)/.test(h)) return;
    const [p, hash] = h.split('#');
    const target = p === '' ? path : p;
    if (target === MISSING) return; // in-page links on the 404 page itself
    links.add(target);
    if (hash) anchors.push({ from: path, target, hash });
  });
}

// 5 and 8. Widths: no photo wider than natural (or printMax), no horizontal overflow
console.log('\nwidths');
for (const w of [320, 375, 414, 768, 1024, 1440]) {
  await page.setViewportSize({ width: w, height: 900 });
  for (const path of PAGES) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    const r = await page.evaluate(() => ({
      over: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      wide: [...document.querySelectorAll('img[data-natural-width]')]
        .map((i) => ({ w: i.getBoundingClientRect().width, n: +i.dataset.naturalWidth, m: +i.dataset.printMax, s: i.src.slice(-40) }))
        .filter((x) => x.w > x.n + 0.5 || x.w > x.m + 0.5),
      height: document.documentElement.scrollHeight,
    }));
    check(8, `no overflow at ${w} ${path}`, !r.over, r.over ? `${r.sw} > ${r.cw}` : '');
    if ([375, 768, 1440].includes(w)) check(5, `no photo above natural width or printMax at ${w} ${path}`, !r.wide.length, r.wide.map((x) => `${x.s} ${Math.round(x.w)}px`).join(', '));
    if (w === 375 && path === '/') check(5, 'home under 7,500px at 375', r.height < 7500, `${r.height}px`);
  }
}

// 2. Internal links and anchors
console.log('\nlinks');
for (const l of links) {
  const r = await getHtml(l);
  check(2, `link ${l}`, r.status === 200, String(r.status));
}
const anchorKeys = new Set(anchors.map((a) => `${a.target}#${a.hash}`));
for (const k of anchorKeys) {
  const [t, hash] = k.split('#');
  const r = await getHtml(t);
  check(2, `anchor ${k}`, new RegExp(`id="${hash}"`).test(r.html));
}

// 9. Mode signals on responses
console.log('\nmode');
const head = async (p) => (await fetch(BASE + p)).headers.get('x-robots-tag');
const imgUrl = '/images/' + fs.readdirSync('public/images').find((f) => f.endsWith('.jpg'));
const nextImg = `/_next/image?url=${encodeURIComponent(imgUrl)}&w=640&q=75`;
const sitemap = await fetch(BASE + '/sitemap.xml');
const llms = await fetch(BASE + '/llms.txt');
if (LIVE) {
  for (const p of ['/', imgUrl, nextImg, '/robots.txt']) check(9, `no X-Robots-Tag on ${p.slice(0, 40)}`, !(await head(p)));
  const xml = await sitemap.text();
  check(9, 'sitemap lists four URLs', sitemap.status === 200 && (xml.match(/<loc>/g) || []).length === 4);
  check(9, 'llms.txt 200', llms.status === 200);
  try {
    sh('node', ['scripts/validate-jsonld.mjs', BASE]);
    check(9, 'JSON-LD blocks valid', true);
  } catch (e) {
    check(9, 'JSON-LD blocks valid', false, String(e.stdout).split('\n').filter((l) => /FAIL/.test(l)).join(' | '));
  }
} else {
  for (const p of ['/', imgUrl, nextImg, '/robots.txt', MISSING]) check(9, `X-Robots-Tag on ${p.slice(0, 40)}`, /noindex/.test((await head(p)) || ''));
  check(9, 'sitemap.xml 404', sitemap.status === 404, String(sitemap.status));
  check(9, 'llms.txt 404', llms.status === 404, String(llms.status));
  check(9, 'robots.txt disallows everything', /Disallow: \/\s*$/m.test(await (await fetch(BASE + '/robots.txt')).text()));
}

check(0, 'no console errors', !consoleErrors.length, consoleErrors.slice(0, 3).join(' | '));
await browser.close();

// 11. Hours unit tests
console.log('\nhours');
try {
  sh('node', ['--test', 'tests/hours.test.ts']);
  check(11, 'hours unit tests pass', true);
} catch (e) {
  check(11, 'hours unit tests pass', false, String(e.stdout).split('\n').filter((l) => /not ok|fail/.test(l)).join(' | '));
}

stop();
const failed = results.filter((r) => !r.ok);
console.log(`\n${MODE} mode: ${results.length - failed.length} of ${results.length} checks passed.`);
if (failed.length) {
  console.log('Failed:');
  failed.forEach((f) => console.log(`  [${f.item}] ${f.name}${f.detail ? `: ${f.detail.split('\n')[0]}` : ''}`));
}
process.exit(failed.length ? 1 : 0);
