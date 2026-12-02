// node scripts/make-icons.mjs: renders the static brand images into public/ with Playwright:
//   og.png (1200×630), apple-touch-icon.png (180), icon-192.png, icon-512.png, favicon-32.png, favicon.ico (PNG-in-ICO)
// The look is the site's (SPEC §4, "sunset over the sea"): the OG image is a small sunset scene with the name in
// Archivo and the hero lede in Literata; the icons are public/favicon.svg, the nav's "R" home mark on --sky.
// Uses the self-hosted font files, so the output matches the site. Colours mirror src/styles/tokens.css.
// Re-run whenever the name, lede or palette changes, and commit the results.
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const font = async (p) => `data:font/woff2;base64,${(await readFile(p)).toString('base64')}`;
const archivo = await font('node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2');
const literata = await font('src/assets/fonts/literata-latin-400-normal.woff2');

const T = {
  sky: '#0E2620',
  water: '#0A1D18',
  waterNear: '#18322B',
  text: '#EDE8DC',
  mutedSky: '#A3B5AC',
  teal: '#4FB3A9',
  tealBand: '#2F8F86',
  amber: '#F2A65A',
  coral: '#E8805E',
  sun: '#F7C98B',
  sand: '#E3CFA6',
  foam: '#F6EEDF',
};
const NAME = 'Ronn Mathew Sino';
const LEDE = 'I work where technology meets business: tech consulting, data, AI and automation.';
const URL = 'ronnmath03.github.io';

// The hero's waves, frozen: four layered lines across the sea, teal → amber → coral → teal along the width.
function wavePath(w, base, layer) {
  const pts = [];
  const amp = [11, 9.5, 8, 7][layer];
  const ph = layer * 0.9;
  const off = (layer - 1.5) * 7;
  for (let x = -4; x <= w + 4; x += 4) {
    const env = 0.45 + 0.55 * Math.sin((Math.PI * Math.min(w, Math.max(0, x))) / w) ** 0.8;
    const y = base + off + amp * env * (Math.sin((x / 520) * 6.283 * (1 + layer * 0.07) + ph) * 0.6 + Math.sin((x / 230) * 6.283 - ph * 1.3) * 0.28 + Math.sin((x / 90) * 6.283 + ph) * 0.12);
    pts.push(`${x === -4 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  return pts.join(' ');
}
const HORIZON = 360;
const SUN_X = 930;
const waves = [0, 1, 2, 3]
  .map((l) => `<path d="${wavePath(1200, 44, l)}" fill="none" stroke="url(#wave)" stroke-width="${[2.4, 1.7, 1.3, 1.2][l]}" opacity="${[0.95, 0.62, 0.4, 0.24][l]}" stroke-linecap="round"/>`)
  .join('');
// A fixed scatter of glints under the sun.
let seed = 4242;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const glints = Array.from({ length: 16 }, (_, i) => {
  const dy = 14 + (i / 15) ** 1.25 * 70;
  const half = 70 + dy * 0.7;
  const x = SUN_X + (rand() * 2 - 1) * half;
  const len = 6 + rand() * 14;
  return `<line x1="${(x - len / 2).toFixed(1)}" x2="${(x + len / 2).toFixed(1)}" y1="${dy.toFixed(1)}" y2="${dy.toFixed(1)}" stroke="${T.sun}" stroke-width="2" stroke-linecap="round" opacity="${(0.25 + rand() * 0.5).toFixed(2)}"/>`;
}).join('');

const fontCss = `
@font-face{font-family:Archivo;src:url(${archivo}) format('woff2');font-weight:100 900;font-stretch:62% 125%}
@font-face{font-family:Literata;src:url(${literata}) format('woff2');font-weight:400}
*{margin:0;padding:0;box-sizing:border-box}
`;

const og = `<!doctype html><html><head><style>${fontCss}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:${T.water};color:${T.text}}
.sky{position:absolute;left:0;right:0;top:0;height:${HORIZON + 4}px;background:linear-gradient(in oklch to bottom,${T.sky} 0%,${T.sky} 40%,${T.tealBand} 66%,${T.amber} 88%,${T.coral} 100%)}
.sun{position:absolute;left:${SUN_X - 110}px;top:${HORIZON - 110}px;width:220px;height:220px;border-radius:50%;background:${T.sun}}
.sea{position:absolute;left:0;right:0;top:${HORIZON}px;bottom:0;background:linear-gradient(in oklch to bottom,${T.waterNear} 0%,${T.water} 45%)}
.edge{position:absolute;left:0;right:0;top:${HORIZON}px;height:1.3px;background:${T.sun};opacity:.45}
svg.waves{position:absolute;left:0;top:${HORIZON}px}
.name{position:absolute;left:72px;top:64px;font-family:Archivo;font-weight:800;font-stretch:125%;font-size:84px;line-height:.92;letter-spacing:-.01em}
.lede{position:absolute;left:72px;top:${HORIZON + 110}px;width:640px;font-family:Literata;font-size:30px;line-height:1.3}
.url{position:absolute;right:72px;bottom:44px;font-family:Archivo;font-weight:600;font-stretch:110%;font-size:20px;color:${T.mutedSky}}
.shore{position:absolute;left:0;right:0;bottom:0;height:10px;background:${T.sand};opacity:.7}
.foam{position:absolute;left:0;right:0;bottom:12px;height:1px;background:${T.foam};opacity:.7}
</style></head><body>
<div class="sky"></div><div class="sun"></div><div class="sea"></div><div class="edge"></div>
<svg class="waves" width="1200" height="140" viewBox="0 0 1200 140"><defs><linearGradient id="wave" x1="0" x2="1">
<stop offset="0" stop-color="${T.teal}"/><stop offset=".46" stop-color="${T.amber}"/><stop offset=".8" stop-color="${T.coral}"/><stop offset="1" stop-color="${T.teal}"/></linearGradient></defs>${waves}${glints}</svg>
<p class="name">${NAME.replace(' Sino', '<br>Sino')}</p>
<p class="lede">${LEDE}</p>
<p class="url">${URL}</p>
<div class="foam"></div><div class="shore"></div>
</body></html>`;

const favicon = await readFile('public/favicon.svg', 'utf8');
const icon = (size, pad) => `<!doctype html><html><head><style>${fontCss}
body{width:${size}px;height:${size}px;overflow:hidden;background:${pad ? T.sky : 'transparent'};display:grid;place-items:center}
.i{width:${size - pad * 2}px;height:${size - pad * 2}px}.i svg{width:100%;height:100%;display:block}
</style></head><body><div class="i">${favicon}</div></body></html>`;

const browser = await chromium.launch();
async function shot(html, w, h, out, transparent = false) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.screenshot({ type: 'png', omitBackground: transparent });
  await writeFile(out, buf);
  await page.close();
  return buf;
}

await shot(og, 1200, 630, 'public/og.png');
// apple-touch-icon: iOS adds its own rounded mask, so fill the square edge to edge.
await shot(icon(180, 0).replace('rx="14"', 'rx="0"'), 180, 180, 'public/apple-touch-icon.png');
await shot(icon(192, 0), 192, 192, 'public/icon-192.png', true);
await shot(icon(512, 0), 512, 512, 'public/icon-512.png', true);
const png32 = await shot(icon(32, 0), 32, 32, 'public/favicon-32.png', true);

// favicon.ico with one embedded 32×32 PNG (supported by every browser that still asks for /favicon.ico).
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(1, 4); // count
header.writeUInt8(32, 6); // width
header.writeUInt8(32, 7); // height
header.writeUInt8(0, 8); // palette
header.writeUInt8(0, 9); // reserved
header.writeUInt16LE(1, 10); // planes
header.writeUInt16LE(32, 12); // bpp
header.writeUInt32LE(png32.length, 14); // size
header.writeUInt32LE(22, 18); // offset
await writeFile('public/favicon.ico', Buffer.concat([header, png32]));

await browser.close();
console.log('Wrote og.png, apple-touch-icon.png, icon-192.png, icon-512.png, favicon-32.png, favicon.ico');
