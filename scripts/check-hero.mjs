// node scripts/check-hero.mjs — smoke test for the hero waveform (SPEC §5.1). Run `npm run build` first.
// Starts `astro preview` itself, checks drawing, pointer swell, scroll hand-off, off-screen pause, tab-hidden pause,
// reduced motion and frame time, saves a few interaction screenshots to .screenshots/hero/, then stops the server.
import { execFileSync, spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const PORT = 4333;
const BASE = `http://127.0.0.1:${PORT}`;
const outDir = '.screenshots/hero';

const server = spawn(
  process.execPath,
  ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
  { stdio: ['ignore', 'ignore', 'inherit'] },
);
const stop = () => {
  try {
    server.kill('SIGKILL');
  } catch {}
  try {
    const pids = execFileSync('lsof', ['-t', `-iTCP:${PORT}`, '-sTCP:LISTEN']).toString().split(/\s+/).filter(Boolean);
    for (const pid of pids) process.kill(Number(pid), 'SIGKILL');
  } catch {}
};
process.on('exit', stop);

let up = false;
for (let i = 0; i < 100 && !up; i++) {
  try {
    up = (await fetch(BASE)).ok;
  } catch {}
  if (!up) await new Promise((r) => setTimeout(r, 300));
}
if (!up) throw new Error(`Preview server did not start at ${BASE}`);
await mkdir(outDir, { recursive: true });

let pass = 0;
let fail = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`);
  ok ? pass++ : fail++;
};

// Counts requestAnimationFrame callbacks and measures frame gaps, without changing behaviour.
const instrument = () => {
  window.__raf = 0;
  const orig = window.requestAnimationFrame.bind(window);
  // Count only frames requested by the hero's own module. GSAP's ticker and ScrollTrigger (Signal → Value) keep their own,
  // intentionally always-on rAF loops, which say nothing about whether the waveform pauses.
  window.requestAnimationFrame = (cb) => {
    const fromHero = /Hero\.astro|hero-waveform/.test(new Error().stack || '');
    return orig((ts) => (fromHero && window.__raf++, cb(ts)));
  };
};

// Hash of the canvas's pixels in a horizontal band (cheap way to see whether it changed).
const canvasSig = (page) =>
  page.evaluate(() => {
    const c = document.querySelector('[data-hero-wave]');
    const ctx = c.getContext('2d');
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let sum = 0;
    let painted = 0;
    for (let i = 3; i < d.length; i += 4 * 7) {
      sum = (sum + d[i] * ((i / 4) % 997)) % 1e9;
      if (d[i] > 0) painted++;
    }
    return { sum, painted };
  });
const rafCount = (page) => page.evaluate(() => window.__raf);

const browser = await chromium.launch();
try {
  // ---------- desktop, normal motion ----------
  for (const theme of ['dark', 'light']) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: theme });
    await ctx.addInitScript(instrument);
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1800);

    const a = await canvasSig(page);
    await page.waitForTimeout(300);
    const b = await canvasSig(page);
    check(`[${theme}] canvas draws`, a.painted > 200, `${a.painted} painted samples`);
    check(`[${theme}] canvas animates when idle`, a.sum !== b.sum);

    const dims = await page.evaluate(() => {
      const c = document.querySelector('[data-hero-wave]');
      return { w: c.width, cssW: c.getBoundingClientRect().width, dpr: devicePixelRatio };
    });
    check(`[${theme}] backing store matches DPR`, Math.abs(dims.w - Math.round(dims.cssW * Math.min(dims.dpr, 2))) <= 1);

    // Pointer swell + spectrogram dots
    for (let x = 300; x <= 1100; x += 25) await page.mouse.move(x, 760, { steps: 1 });
    await page.waitForTimeout(120);
    await page.screenshot({ path: `${outDir}/desktop-${theme}-pointer.png` });
    const swelled = await page.evaluate(() => {
      const c = document.querySelector('[data-hero-wave]');
      const d = c.getContext('2d').getImageData(0, 0, c.width, Math.round(c.height * 0.35)).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 8) n++;
      return n;
    });
    check(`[${theme}] pointer swell reaches higher`, swelled > 50, `${swelled} px in top band`);

    // Frame time: average gap between rAF callbacks over ~1 s (headless, so only a rough signal).
    const gap = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const ts = [];
          const tick = (t) => {
            ts.push(t);
            if (ts.length < 61) requestAnimationFrame(tick);
            else resolve((ts[60] - ts[0]) / 60);
          };
          requestAnimationFrame(tick);
        }),
    );
    check(`[${theme}] ~60 fps while animating`, gap < 20, `${gap.toFixed(1)} ms/frame`);

    // Scroll hand-off: half-way through the hero the lines have calmed and converged.
    await page.mouse.move(1300, 120);
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 0.45));
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${outDir}/desktop-${theme}-scrolled.png` });

    // Off-screen pause
    await page.evaluate(() => window.scrollTo(0, window.innerHeight * 2.5));
    await page.waitForTimeout(300);
    const r1 = await rafCount(page);
    await page.waitForTimeout(500);
    const r2 = await rafCount(page);
    check(`[${theme}] rAF stops when hero is off-screen`, r2 - r1 <= 1, `${r2 - r1} frames in 500 ms`);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const r3 = await rafCount(page);
    await page.waitForTimeout(300);
    const r4 = await rafCount(page);
    check(`[${theme}] rAF resumes when hero is back`, r4 - r3 > 5, `${r4 - r3} frames in 300 ms`);

    // Theme toggle repaints with the other palette
    const before = await canvasSig(page);
    await page.click('[data-theme-toggle]');
    await page.waitForTimeout(300);
    const after = await canvasSig(page);
    check(`[${theme}] canvas follows theme toggle`, before.sum !== after.sum);
    await ctx.close();
  }

  // ---------- hidden tab ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(instrument);
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.waitForTimeout(100);
    const r1 = await rafCount(page);
    await page.waitForTimeout(500);
    const r2 = await rafCount(page);
    check('rAF stops when the tab is hidden', r2 - r1 <= 1, `${r2 - r1} frames`);
    await ctx.close();
  }

  // ---------- reduced motion ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    await ctx.addInitScript(instrument);
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(200);
    const a = await canvasSig(page);
    await page.mouse.move(700, 760);
    await page.mouse.move(800, 760);
    await page.waitForTimeout(400);
    const b = await canvasSig(page);
    check('reduced motion: waveform drawn', a.painted > 200);
    check('reduced motion: static (no change on pointer / time)', a.sum === b.sum);
    const raf = await rafCount(page);
    check('reduced motion: no rAF loop', raf <= 2, `${raf} frames`);
    const op = await page.evaluate(() => getComputedStyle(document.querySelector('#hero-title .w')).opacity);
    check('reduced motion: headline visible immediately', op === '1');
    await page.screenshot({ path: `${outDir}/desktop-reduced.png` });
    await ctx.close();
  }

  // ---------- phone, touch drag ----------
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 3,
      hasTouch: true,
      isMobile: true,
    });
    const page = await ctx.newPage();
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1800);
    const dims = await page.evaluate(() => {
      const c = document.querySelector('[data-hero-wave]');
      return { w: c.width, cssW: c.getBoundingClientRect().width };
    });
    check('phone: DPR capped at 2', dims.w === Math.round(dims.cssW * 2), `${dims.w}px for ${dims.cssW} css px`);
    // Painted pixels in the band above where the lines rest (top 50% of the canvas).
    const topBand = () => {
      const c = document.querySelector('[data-hero-wave]');
      const d = c.getContext('2d').getImageData(0, 0, c.width, Math.round(c.height * 0.5)).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i] > 8) n++;
      return n;
    };
    const idle = await page.evaluate(topBand);
    const cdp = await ctx.newCDPSession(page);
    const y = 760;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 60, y }] });
    for (let x = 60; x <= 330; x += 15) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] });
      await page.waitForTimeout(16);
    }
    await page.waitForTimeout(80);
    await page.screenshot({ path: `${outDir}/phone-touch.png` });
    const sw = await page.evaluate(topBand);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    check('phone: touch drag swells the wave', sw > idle * 1.5 + 20, `${idle} → ${sw} px above the resting band`);
    await ctx.close();
  }
} catch (err) {
  console.error(err);
  fail++;
} finally {
  await browser.close();
  stop();
}
console.log(`\n${pass}/${pass + fail} pass`);
process.exitCode = fail ? 1 : 0;
