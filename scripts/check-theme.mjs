// node scripts/check-theme.mjs — smoke test for the theme bootstrap, toggle and mobile menu.
// Run `npm run build` first. Starts `astro preview` itself and stops it when done.
import { execFileSync, spawn } from 'node:child_process';
import { chromium } from 'playwright';

const PORT = 4330;
const BASE = `http://127.0.0.1:${PORT}/`;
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

let failed = 0;
const expect = (label, actual, wanted) => {
  const ok = actual === wanted;
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}: ${actual}${ok ? '' : ` (wanted ${wanted})`}`);
};

let up = false;
for (let i = 0; i < 100 && !up; i++) {
  try {
    up = (await fetch(BASE)).ok;
  } catch {}
  if (!up) await new Promise((r) => setTimeout(r, 300));
}
if (!up) {
  stop();
  throw new Error(`Preview server did not start at ${BASE}`);
}

const browser = await chromium.launch();
try {
  // 1. First visit follows prefers-color-scheme, and the theme is set before any paint.
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ colorScheme: scheme });
    const page = await ctx.newPage();
    // Read the attribute as soon as <body> exists, i.e. before first paint.
    await ctx.addInitScript(() => {
      new MutationObserver((_, obs) => {
        if (document.body) {
          window.__themeAtBody = document.documentElement.dataset.theme;
          obs.disconnect();
        }
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto(BASE);
    expect(`first visit (${scheme}) theme before body`, await page.evaluate(() => window.__themeAtBody), scheme);
    await ctx.close();
  }

  // 2. Toggle switches, persists, and survives reload.
  const ctx = await browser.newContext({ colorScheme: 'dark', viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE);
  await page.click('[data-theme-toggle]');
  expect('after toggle', await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  expect('saved', await page.evaluate(() => localStorage.getItem('theme')), 'light');
  expect('aria-pressed', await page.getAttribute('[data-theme-toggle]', 'aria-pressed'), 'true');
  expect('theme-color meta', await page.getAttribute('meta[name="theme-color"]', 'content'), '#f5f0e6');
  await page.reload();
  expect('after reload', await page.evaluate(() => document.documentElement.dataset.theme), 'light');
  await ctx.close();

  // 3. Mobile menu opens, closes on Escape and returns focus.
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const m = await mctx.newPage();
  await m.goto(BASE);
  await m.click('[data-menu-btn]');
  expect('menu open', await m.isVisible('#mobile-menu'), true);
  expect('aria-expanded', await m.getAttribute('[data-menu-btn]', 'aria-expanded'), 'true');
  await m.keyboard.press('Escape');
  expect('menu closed on Esc', await m.isVisible('#mobile-menu'), false);
  expect('focus back on button', await m.evaluate(() => document.activeElement?.hasAttribute('data-menu-btn')), true);
  await mctx.close();

  // 4. Contact email button copies the address and shows the "Copied" toast.
  const cctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const c = await cctx.newPage();
  await c.goto(BASE);
  await c.click('[data-copy-email]');
  await c.waitForTimeout(100);
  expect('email copied', await c.evaluate(() => navigator.clipboard.readText()), 'ronnmathewsino@gmail.com');
  expect('toast says Copied', await c.textContent('[data-toast]'), 'Copied');
  expect('stayed on page (no mailto navigation)', c.url().startsWith(BASE), true);
  await cctx.close();
} finally {
  await browser.close();
  stop();
}
process.exitCode = failed ? 1 : 0;
