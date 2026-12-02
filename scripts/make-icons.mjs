// node scripts/make-icons.mjs — renders the static brand images into public/ with Playwright:
//   og.png (1200×630), apple-touch-icon.png (180), icon-192.png, icon-512.png, favicon-32.png, favicon.ico (PNG-in-ICO)
// Uses the self-hosted Fontsource files, so the output matches the site's typography.
// Colours mirror the dark-theme tokens in src/styles/tokens.css (SPEC §4). Copy comes from site.ts values below.
// Re-run whenever the hero line, name or palette changes, and commit the results.
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const font = async (p) => `data:font/woff2;base64,${(await readFile(p)).toString('base64')}`;
const geist = await font('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2');
const mono = await font('node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2');
const serif = await font('node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2');

const T = {
  bg: '#0B1210',
  line: '#24332E',
  text: '#ECE6D8',
  muted: '#9AA69F',
  teal: '#2F9C95',
  amber: '#F2A65A',
  coral: '#E4734F',
};

// Deterministic waveform: sum of sines with a soft envelope, four offset layers (like the hero canvas, frozen).
function wavePath(w, mid, layer) {
  const pts = [];
  const amp = [66, 52, 40, 30][layer];
  const ph = layer * 0.9;
  for (let x = 0; x <= w; x += 4) {
    const t = x / w;
    const env = Math.sin(Math.PI * t) ** 0.8 * (0.55 + 0.45 * Math.sin(t * 5.1 + 1.3 + ph * 0.3));
    const y =
      mid +
      amp *
        env *
        (Math.sin(t * 19 + ph) * 0.6 + Math.sin(t * 41 + ph * 1.7) * 0.28 + Math.sin(t * 7.3 - ph) * 0.35);
    pts.push(`${x === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(2)}`);
  }
  return pts.join(' ');
}

const ogWave = [0, 1, 2, 3]
  .map(
    (l) =>
      `<path d="${wavePath(1200, 85, l)}" fill="none" stroke="url(#sun)" stroke-width="${[2.6, 1.8, 1.4, 1.1][l]}" opacity="${[1, 0.6, 0.38, 0.24][l]}" stroke-linecap="round"/>`,
  )
  .join('');

const fontCss = `
@font-face{font-family:Geist;src:url(${geist}) format('woff2');font-weight:100 900}
@font-face{font-family:'Geist Mono';src:url(${mono}) format('woff2');font-weight:100 900}
@font-face{font-family:'Instrument Serif';src:url(${serif}) format('woff2');font-style:italic}
*{margin:0;padding:0;box-sizing:border-box}
html,body{background:${T.bg}}
`;

const og = `<!doctype html><html><head><style>${fontCss}
body{width:1200px;height:630px;overflow:hidden;position:relative;color:${T.text};font-family:Geist}
.glow{position:absolute;inset:0;background:radial-gradient(900px 420px at 85% 105%, rgba(242,166,90,.10), transparent 70%),radial-gradient(800px 500px at 0% 0%, rgba(47,156,149,.10), transparent 65%)}
.wrap{position:absolute;left:88px;top:84px;right:88px}
.eyebrow{font-family:'Geist Mono';font-size:20px;letter-spacing:.08em;text-transform:uppercase;color:${T.muted}}
h1{margin-top:28px;font-weight:600;font-size:84px;line-height:1.02;letter-spacing:-.025em;max-width:900px}
h1 em{font-family:'Instrument Serif';font-weight:400;font-style:italic;letter-spacing:0;font-size:1.08em;background:linear-gradient(90deg,${T.teal},${T.amber} 65%,${T.coral});-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.06em}
.sub{margin-top:30px;font-size:28px;color:${T.muted};letter-spacing:-.005em}
.url{position:absolute;right:88px;top:90px;font-family:'Geist Mono';font-size:18px;letter-spacing:.06em;color:${T.muted}}
.mono{position:absolute;left:88px;bottom:44px;font-family:'Geist Mono';font-size:18px;letter-spacing:.08em;color:${T.muted};text-transform:uppercase}
svg{position:absolute;left:0;bottom:70px}
</style></head><body><div class="glow"></div>
<div class="wrap"><p class="eyebrow">Ronn Mathew Sino · Kochi, India</p>
<h1>Tech that <em>works</em> for the business.</h1>
<p class="sub">Tech consulting · Data · AI &amp; automation</p></div>
<svg width="1200" height="170" viewBox="0 0 1200 170"><defs><linearGradient id="sun" x1="0" x2="1"><stop offset="0" stop-color="${T.teal}"/><stop offset=".65" stop-color="${T.amber}"/><stop offset="1" stop-color="${T.coral}"/></linearGradient></defs>${ogWave}</svg>
<p class="mono">ronnmath03.github.io</p>
</body></html>`;

const favicon = await readFile('public/favicon.svg', 'utf8');
const icon = (size, pad) => `<!doctype html><html><head><style>${fontCss}
body{width:${size}px;height:${size}px;overflow:hidden;background:${pad ? T.bg : 'transparent'};display:grid;place-items:center}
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
