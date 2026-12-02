// node scripts/contrast.mjs: WCAG contrast of the dark-only palette in src/styles/tokens.css (SPEC §4), including the
// floating glass nav composited over the brightest things it can float over (the sun, the glow's amber and coral).
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const rootStart = css.indexOf(':root {');
const root = css.slice(css.indexOf('{', rootStart) + 1, css.indexOf('\n}', rootStart));
const hex = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)].map((m) => [m[1], m[2]]));
const rgbaTok = Object.fromEntries(
  [...root.matchAll(/--([\w-]+):\s*rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)/g)].map((m) => [m[1], [+m[2], +m[3], +m[4], +m[5]]]),
);

const toRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = ([r, g, b]) => {
  const ch = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const over = ([r, g, b, a], bg) => [r * a + bg[0] * (1 - a), g * a + bg[1] * (1 - a), b * a + bg[2] * (1 - a)];

let fail = 0;
const check = (label, fg, bg, min) => {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${label.padEnd(40)} ${r.toFixed(2)} (min ${min})`);
};

console.log('palette');
const backgrounds = ['sky', 'water', 'water-near', 'lagoon', 'lagoon-deep', 'raised'];
for (const bg of backgrounds) {
  check(`text on ${bg}`, toRgb(hex.text), toRgb(hex[bg]), 4.5);
  check(`teal on ${bg}`, toRgb(hex.teal), toRgb(hex[bg]), 4.5);
  check(`amber on ${bg}`, toRgb(hex.amber), toRgb(hex[bg]), 4.5);
  check(`sun on ${bg}`, toRgb(hex.sun), toRgb(hex[bg]), 4.5);
}
for (const bg of ['lagoon', 'lagoon-deep', 'raised', 'sky']) check(`muted on ${bg}`, toRgb(hex.muted), toRgb(hex[bg]), 4.5);
for (const bg of ['sky', 'water', 'water-near']) check(`muted-sky on ${bg}`, toRgb(hex['muted-sky']), toRgb(hex[bg]), 4.5);
check('sky on amber (primary button)', toRgb(hex.sky), toRgb(hex.amber), 4.5);
check('text on teal-band (name over glow)', toRgb(hex.text), toRgb(hex['teal-band']), 3);

console.log('\nglass nav (fill composited over what can sit behind it; blur ignored, worst case)');
const fill = rgbaTok['glass-fill'];
const navText = rgbaTok['nav-text'];
for (const behind of ['sun', 'amber', 'coral', 'teal-band', 'sky', 'lagoon', 'lagoon-deep', 'text', 'paper']) {
  const glass = over(fill, toRgb(hex[behind]));
  check(`item text over ${behind}`, over(navText, glass), glass, 4.5);
  check(`active item text over ${behind}`, toRgb(hex.text), over(rgbaTok['glass-lens'], glass), 4.5);
}

process.exitCode = fail ? 1 : 0;
