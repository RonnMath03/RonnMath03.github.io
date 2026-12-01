// node scripts/contrast.mjs — WCAG contrast of the palette in src/styles/tokens.css (both themes).
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const block = (sel) => {
  const i = css.indexOf(sel);
  const body = css.slice(css.indexOf('{', i) + 1, css.indexOf('}', i));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
};
const themes = { dark: block(":root[data-theme='dark']"), light: block(":root[data-theme='light']") };

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// [foreground, background, minimum] — 4.5 for body text, 3 for large text / UI.
const pairs = [
  ['text', 'bg', 4.5], ['text', 'surface', 4.5], ['text', 'surface-2', 4.5],
  ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['muted', 'surface-2', 4.5],
  ['teal', 'bg', 4.5], ['teal', 'surface', 4.5],
  ['amber', 'bg', 4.5], ['amber', 'surface', 4.5], ['amber', 'surface-2', 4.5],
  ['coral', 'bg', 3], ['bg', 'teal', 4.5], ['line', 'bg', 1],
];
let fail = 0;
for (const [name, t] of Object.entries(themes)) {
  console.log(`\n${name}`);
  for (const [fg, bg, min] of pairs) {
    const r = ratio(t[fg], t[bg]);
    const ok = r >= min;
    if (!ok) fail++;
    console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${fg.padEnd(9)} on ${bg.padEnd(9)} ${r.toFixed(2)} (min ${min})`);
  }
}
process.exitCode = fail ? 1 : 0;
