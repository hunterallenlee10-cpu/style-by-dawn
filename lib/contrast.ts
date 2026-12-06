// WCAG 2 contrast from hex. Used by the private /palette board and scripts/contrast.mjs.
export const tokens = {
  paper: '#FAF6F0', 'paper-deep': '#F2EADF', blush: '#F1E3DF', 'sage-tint': '#DDE6DC', 'sage-plaque': '#B7CBB9',
  'sage-ink': '#3D5846', pine: '#22332A', 'pine-raised': '#2E4337', berry: '#8E3A4E', 'berry-deep': '#732A3D',
  'berry-tint': '#F5E4E5', ink: '#2A211D', 'ink-soft': '#5C4F48', line: '#E0D5C8', 'line-strong': '#8A7B70',
  'on-dark-soft': '#C9D6CB', bulb: '#EDB95A',
} as const;
export type Token = keyof typeof tokens;

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// The only pairs in use (BUILD-SPEC 3.1). [foreground, background, use, minimum]
export const pairs: [Token, Token, string, number][] = [
  ['ink', 'paper', 'text', 4.5], ['ink', 'paper-deep', 'text', 4.5], ['ink', 'blush', 'text', 4.5], ['ink', 'sage-tint', 'text', 4.5],
  ['ink', 'sage-plaque', 'text', 4.5], ['ink', 'berry-tint', 'text', 4.5],
  ['ink-soft', 'paper', 'text', 4.5], ['ink-soft', 'paper-deep', 'text', 4.5], ['ink-soft', 'blush', 'text', 4.5], ['ink-soft', 'sage-tint', 'text', 4.5],
  ['sage-ink', 'paper', 'text', 4.5], ['sage-ink', 'paper-deep', 'text', 4.5], ['sage-ink', 'blush', 'text', 4.5], ['sage-ink', 'sage-tint', 'text', 4.5],
  ['paper', 'berry', 'button label', 4.5], ['paper', 'berry-deep', 'button label', 4.5],
  ['berry', 'paper', 'link', 4.5], ['berry', 'paper-deep', 'link', 4.5], ['berry', 'blush', 'link', 4.5], ['berry', 'sage-tint', 'link', 4.5],
  ['berry-deep', 'berry-tint', 'selected chip', 4.5],
  ['paper', 'pine', 'text', 4.5], ['paper', 'pine-raised', 'text', 4.5], ['on-dark-soft', 'pine', 'text', 4.5], ['on-dark-soft', 'pine-raised', 'text', 4.5],
  ['bulb', 'pine', 'accent, focus', 3],
  ['line-strong', 'paper', 'UI border', 3], ['line-strong', 'paper-deep', 'UI border', 3],
  // Added during the build, recorded in BUILD-SPEC 3.1
  ['berry-deep', 'paper', 'hover, focus ring', 4.5], ['berry-deep', 'paper-deep', 'hover, focus ring', 4.5],
  ['berry-deep', 'sage-tint', 'focus ring', 3], ['berry-deep', 'blush', 'focus ring', 3],
  ['line-strong', 'sage-tint', 'UI border', 3], ['bulb', 'pine-raised', 'focus ring', 3],
];
