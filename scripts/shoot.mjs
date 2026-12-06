// Screenshots: node scripts/shoot.mjs <folder> [paths...]   (BASE env, default http://localhost:3000)
// Full page at 1440 and 375, first viewport crops of home at 1440x800 and 375x667.
// Extras with SHOTS=all: the dialog on every step and the open mobile menu.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const BASE = (process.env.BASE || 'http://localhost:3000').replace(/\/$/, '');
const out = `screenshots/${process.argv[2] || 'latest'}`;
const paths = process.argv.slice(3).length ? process.argv.slice(3) : ['/', '/new', '/meet-dawn', '/visit', '/does-not-exist'];
fs.mkdirSync(out, { recursive: true });
const name = (p) => (p === '/' ? 'home' : p.slice(1).replace(/\W+/g, '-'));
// Scrollbars hidden, as on phones and trackpad Macs; otherwise every shot shows an empty gutter strip
const browser = await chromium.launch({ args: ['--hide-scrollbars'] });

async function settle(page) {
  // A full-page capture does not scroll, so sections deferred with content-visibility would stay blank
  await page.addStyleTag({ content: '.defer-render { content-visibility: visible !important; }' });
  await page.evaluate(async () => {
    await document.fonts.ready;
    // walk the page so lazy images load, then return to the top
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(400);
}

for (const [w, h] of [[1440, 800], [375, 667]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await settle(page);
    if (p === '/') await page.screenshot({ path: `${out}/home-first-${w}x${h}.png` });
    await page.screenshot({ path: `${out}/${name(p)}-${w}.png`, fullPage: true });
    const len = await page.evaluate(() => document.documentElement.scrollHeight);
    console.log(`${p} @${w}: ${len}px tall`);
  }
  if (process.env.SHOTS === 'all') {
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await settle(page);
    if (w < 768) {
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${out}/menu-${w}.png` });
      await page.keyboard.press('Escape');
      await page.waitForTimeout(300);
    }
    // dialog, every step, opened from the generic button
    await page.locator(w < 768 ? '.mobile-bar [data-hold-open]' : 'header [data-hold-open]').first().click();
    await page.waitForSelector('dialog[open]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/dialog-1-${w}.png` });
    await page.locator('dialog[open] .chip').nth(1).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/dialog-2-${w}.png` });
    await page.locator('dialog[open] .chip', { hasText: /^M$/ }).first().click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/dialog-3-${w}.png` });
    await page.locator('dialog[open] [data-next]').click();
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${out}/dialog-3-error-${w}.png` });
    await page.locator('dialog[open] .chip:not([disabled])', { hasText: /day/ }).first().click();
    await page.locator('dialog[open] [data-next]').click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/dialog-4-message-${w}.png` });
  }
  await ctx.close();
}
await browser.close();
console.log(`Saved to ${out}/`);
