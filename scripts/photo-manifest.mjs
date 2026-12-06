// Prints every image in the repo with its natural size and writes content/photo-manifest.json.
// `printMax` is the design cap in CSS px: half the natural width, so a 2x screen draws one file
// pixel per device pixel and nothing is ever upscaled. The hard limit is the natural width itself.
// Run: npm run manifest
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const roots = ['public', 'app'];
const exts = /\.(jpe?g|png|webp|avif|gif|svg|ico)$/i;
const all = [];
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (exts.test(e.name)) all.push(p);
  }
};
roots.forEach(walk);

const photos = {};
console.log('file'.padEnd(64), 'width x height', 'KB');
for (const file of all.sort()) {
  let width = null;
  let height = null;
  try {
    const m = await sharp(file).metadata();
    width = m.width;
    height = m.height;
  } catch {
    // .ico and similar: size not needed for layout
  }
  const kb = Math.round(fs.statSync(file).size / 1024);
  console.log(file.padEnd(64), `${width}x${height}`.padEnd(14), kb);
  const m = file.match(/^public\/images\/((\d\d)-[^/]+\.jpg)$/);
  if (m) {
    photos[m[2]] = { file: m[1], src: `/images/${m[1]}`, width, height, printMax: Math.floor(width / 2), kb };
  }
}
const out = { generated: 'scripts/photo-manifest.mjs', rule: 'CSS width <= printMax (natural / 2); never above natural width', photos };
fs.writeFileSync('content/photo-manifest.json', JSON.stringify(out, null, 2) + '\n');
console.log(`\nWrote content/photo-manifest.json with ${Object.keys(photos).length} photos.`);
