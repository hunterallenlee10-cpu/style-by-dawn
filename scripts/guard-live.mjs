// Live-mode build guard (runs before `next build`). In live mode the build is refused while any DRAFT
// fact, DRAFT marker, PLACEHOLDER text or reserved slot remains. Demo builds pass straight through.
// ALLOW_DRAFT_IN_LIVE=1 lets a local QA build through (check and Lighthouse only). Never deploy that build.
import fs from 'node:fs';
import path from 'node:path';

if (process.env.NEXT_PUBLIC_SITE_MODE !== 'live') {
  console.log('guard-live: demo mode, nothing to check.');
  process.exit(0);
}
// Share previews and canonicals need the real address; without it they would point at localhost.
const url = process.env.NEXT_PUBLIC_SITE_URL || '';
const badUrl = !/^https:\/\//.test(url) || /localhost|127\.0\.0\.1/.test(url);
const hits = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(tsx?|css)$/.test(e.name)) {
      fs.readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
        if (/\bDRAFT\b|PLACEHOLDER/.test(line)) hits.push(`${p}:${i + 1}: ${line.trim().slice(0, 120)}`);
      });
    }
  }
};
['app', 'components', 'content', 'lib'].forEach(walk);
const facts = fs.readFileSync('content/facts.ts', 'utf8');
const drafts = [...facts.matchAll(/\{ id: '(\w+)', what: '([^']+)' \}/g)].map((m) => `${m[1]}: ${m[2]}`);
if (badUrl) hits.push(`NEXT_PUBLIC_SITE_URL must be the site's https address (now: "${url || 'unset'}").`);
if (!hits.length && !drafts.length) {
  console.log('guard-live: no DRAFT facts or markers. Live build allowed.');
  process.exit(0);
}
const report = `${drafts.length} DRAFT fact(s) Dawn still has to confirm:\n  ${drafts.join('\n  ')}\n${hits.length} problem(s) in the code or settings:\n  ${hits.join('\n  ')}`;
if (process.env.ALLOW_DRAFT_IN_LIVE === '1') {
  console.warn(`guard-live: ALLOW_DRAFT_IN_LIVE=1, local QA build only. Never deploy this build.\n${report}`);
  process.exit(0);
}
console.error(`guard-live: live build refused.\n${report}`);
process.exit(1);
