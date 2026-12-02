// npm run shots [-- --phase N]
// Builds nothing: run `npm run build` first. Starts `astro preview` itself, screenshots every page
// at 390×844 and 1440×900 in dark and light, saves to .screenshots/phase-N/, then stops the server.
import { execFileSync, spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
const phaseIdx = args.indexOf('--phase');
const phase = phaseIdx >= 0 ? args[phaseIdx + 1] : (process.env.PHASE ?? '0');
const outDir = `.screenshots/phase-${phase}`;
const PORT = 4329;
const BASE = `http://127.0.0.1:${PORT}`;

// Add pages here as they are built.
const pages = [
  { name: 'home', path: '/' },
  { name: '404', path: '/404' },
  { name: 'wizex', path: '/work/wizex' },
  { name: 'kids-mart', path: '/work/kids-mart' },
  { name: 'domain-adaptation', path: '/work/domain-adaptation' },
];
const viewports = [
  { name: 'mobile', width: 390, height: 844 },
  { name: 'desktop', width: 1440, height: 900 },
];
const themes = ['dark', 'light'];

async function waitForServer(url, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Preview server did not start at ${url}`);
}

const server = spawn(
  process.execPath,
  ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
  { stdio: ['ignore', 'ignore', 'inherit'] },
);
// Astro's launcher re-spawns itself into a separate process and exits, so killing `server` alone leaves the
// preview listening. Stop whatever is listening on our port instead (lsof ships with macOS and most Linux).
let stopped = false;
const stop = () => {
  if (stopped) return;
  stopped = true;
  try {
    server.kill('SIGKILL');
  } catch {}
  try {
    const pids = execFileSync('lsof', ['-t', `-iTCP:${PORT}`, '-sTCP:LISTEN']).toString().split(/\s+/).filter(Boolean);
    for (const pid of pids) process.kill(Number(pid), 'SIGKILL');
  } catch {
    /* nothing listening */
  }
};
process.on('exit', stop);
process.on('SIGINT', () => {
  stop();
  process.exit(130);
});

let browser;
try {
  await waitForServer(BASE);
  await mkdir(outDir, { recursive: true });
  browser = await chromium.launch();

  for (const theme of themes) {
    for (const vp of viewports) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.name === 'mobile' ? 2 : 1,
        colorScheme: theme,
      });
      // Persisted choice wins over prefers-color-scheme, so set both.
      await context.addInitScript((t) => {
        try {
          localStorage.setItem('theme', t);
        } catch {}
      }, theme);
      const page = await context.newPage();

      for (const p of pages) {
        await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        // Let entrance animations (hero headline, waveform intro) finish before the first shot.
        await page.waitForTimeout(1800);
        const base = `${outDir}/${p.name}-${vp.name}-${theme}`;
        await page.screenshot({ path: `${base}.png` });
        // Full-page shots use reduced motion: a pinned, scrubbed sequence can't be captured in one tall image, and
        // the reduced-motion page is the designed final state of every animation (scripts/check-motion.mjs covers
        // the motion itself and saves mid-sequence shots to .screenshots/motion/).
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(BASE + p.path, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        // Scroll through once so lazy images load, then wait for them before the full-page shot.
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
          await Promise.all(
            [...document.images].map((img) =>
              img.complete
                ? null
                : new Promise((r) => {
                    img.addEventListener('load', r, { once: true });
                    img.addEventListener('error', r, { once: true });
                  }),
            ),
          );
          window.scrollTo(0, 0);
        });
        // Let count-ups and bar growth that the scroll triggered finish.
        await page.waitForTimeout(1600);
        await page.screenshot({ path: `${base}-full.png`, fullPage: true });
        // Slices of the full page at viewport height, for reviewing at real resolution.
        const height = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let i = 0, y = 0; y < height; i++, y += vp.height) {
          await page.screenshot({
            path: `${base}-full-${String(i).padStart(2, '0')}.png`,
            fullPage: true,
            clip: { x: 0, y, width: vp.width, height: Math.min(vp.height, height - y) },
          });
        }
        console.log(`saved ${base}.png`);
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        // Mobile menu, open (once per theme, on the home page).
        if (vp.name === 'mobile' && p.path === '/') {
          await page.click('[data-menu-btn]');
          await page.waitForTimeout(350);
          await page.screenshot({ path: `${base}-menu.png` });
          await page.keyboard.press('Escape');
        }
      }
      await context.close();
    }
  }
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  await browser?.close();
  stop();
}
