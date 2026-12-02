// node scripts/check-case.mjs — smoke test for the case-study pages (SPEC §7, Phase 4). Run `npm run build` first.
// Starts `astro preview` itself; checks links, scroll-synced highlights + sticky stage, compare slider, counters,
// chart grow-in, video play/pause, reduced motion, overflow at 390px and console errors; saves interaction
// screenshots to .screenshots/case/; then stops the server.
import { execFileSync, spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const PORT = 4334;
const BASE = `http://127.0.0.1:${PORT}`;
const outDir = '.screenshots/case';
const SLUGS = ['wizex', 'kids-mart', 'domain-adaptation'];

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

// Prefer real Chrome (H.264 support for the demo video); fall back to Playwright's Chromium.
let browser;
let hasH264 = true;
try {
  browser = await chromium.launch({ channel: 'chrome' });
} catch {
  browser = await chromium.launch();
  hasH264 = false;
}

try {
  /* ---------------- Home links + pages load cleanly ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    const hrefs = await page.$$eval('a[href^="/work/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);
    check('home links to all three case studies', SLUGS.every((s) => hrefs.includes(`/work/${s}`)), hrefs.join(' '));
    check('home no longer says "coming soon"', !(await page.content()).includes('Full case study coming soon'));

    for (const s of SLUGS) {
      const res = await page.goto(`${BASE}/work/${s}`, { waitUntil: 'networkidle' });
      check(`/work/${s} → 200`, res?.status() === 200);
      const h1 = await page.textContent('h1');
      const navOk = (await page.$$('nav.case-nav a')).length === 2;
      check(`/work/${s} has h1 + prev/next`, !!h1 && navOk, h1 ?? '');
      const html = await page.content();
      check(`/work/${s} shows no TODO`, !/TODO/.test(await page.innerText('body')));
      check(`/work/${s} never links wizex.tech`, !html.includes('wizex.tech'));
    }
    check('no console / page errors', errors.length === 0, errors.join(' | '));
    await ctx.close();
  }

  /* ---------------- wizex desktop: sticky stage + scroll-synced highlights ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/work/wizex`, { waitUntil: 'networkidle' });
    const steps = await page.$$('[data-two-sides] [data-step]');
    const results = [];
    for (let i = 0; i < steps.length; i++) {
      await steps[i].evaluate((el) => {
        const r = el.getBoundingClientRect();
        window.scrollBy(0, r.top + 20 - window.innerHeight / 2);
      });
      await page.waitForTimeout(450);
      const st = await page.evaluate(() => {
        const on = [...document.querySelectorAll('[data-hl].on')].map((h) => h.dataset.hl);
        const stepOn = [...document.querySelectorAll('[data-step].on')].map((s) => s.dataset.step);
        const stage = document.querySelector('[data-two-sides] .stage').getBoundingClientRect();
        return { on, stepOn, stageTop: Math.round(stage.top), stageBottom: Math.round(stage.bottom) };
      });
      results.push(st);
      if (i === 2) await page.screenshot({ path: `${outDir}/wizex-two-sides-step3.png` });
    }
    const synced = results.every((r, i) => r.on.length === 2 && r.on.every((x) => x === String(i)) && r.stepOn.join() === String(i));
    check('two sides: each step lights the matching bubble in both views', synced, JSON.stringify(results.map((r) => r.on)));
    const pinned = results.slice(1).every((r) => r.stageTop >= 24 && r.stageBottom <= 900); // sticky at 32px: no top bar since Phase 6
    check('two sides: stage stays pinned in view while steps scroll', pinned, results.map((r) => `${r.stageTop}-${r.stageBottom}`).join(' '));

    // Counters land exactly on the real numbers.
    await page.locator('[data-counters]').first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    const nums = await page.$$eval('[data-counters] .n', (els) => els.map((e) => e.textContent.trim()));
    check('wizex counters end on SPEC numbers', nums.join('|') === '4 months|~20|16|₹11.7L|82%', nums.join('|'));
    await page.screenshot({ path: `${outDir}/wizex-results.png` });

    // Video: plays on screen, pauses off screen, button toggles.
    await page.locator('[data-video]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    const playing = await page.$eval('[data-video] video', (v) => !v.paused);
    if (hasH264) check('video autoplays (muted) when on screen', playing);
    else console.log('SKIP  video autoplay (Playwright Chromium has no H.264; install Chrome to test)');
    await page.screenshot({ path: `${outDir}/wizex-video.png` });
    if (playing) {
      await page.click('[data-video-toggle]');
      await page.waitForTimeout(200);
      const paused = await page.$eval('[data-video] video', (v) => v.paused);
      const label = await page.getAttribute('[data-video-toggle]', 'aria-label');
      check('video button pauses and relabels', paused && label === 'Play video', label ?? '');
      await page.click('[data-video-toggle]');
      await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(500);
      check('video pauses off screen', await page.$eval('[data-video] video', (v) => v.paused));
    }
    const preload = await page.$eval('[data-video] video', (v) => v.getAttribute('preload'));
    check('video is lazy (preload=none, no autoplay attribute)', preload === 'none' && !(await page.$('[data-video] video[autoplay]')));
    await ctx.close();
  }

  /* ---------------- domain-adaptation: chart, slider, counters ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/work/domain-adaptation`, { waitUntil: 'networkidle' });
    const armed = await page.$eval('[data-chart]', (c) => c.classList.contains('arm') && !c.classList.contains('is-in'));
    check('chart armed below the fold', armed);
    await page.locator('[data-chart]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1600);
    const grown = await page.$$eval('[data-chart] .bar', (bars) => bars.every((b) => getComputedStyle(b).transform === 'none'));
    check('chart bars grow to full height once in view', grown);
    const hn = await page.$eval('.hn', (e) => e.textContent.replace(/\s+/g, ''));
    check('headline counter ends on 53.9% → 65.5%', hn === '53.9%→65.5%', hn);
    // Tooltip on keyboard focus.
    await page.focus('[data-chart] .group:nth-child(4)');
    await page.waitForTimeout(250);
    const tipOpacity = await page.$eval('[data-chart] .group:nth-child(4) .tip', (t) => getComputedStyle(t).opacity);
    const tipText = await page.$eval('[data-chart] .group:nth-child(4) .tip', (t) => t.textContent.replace(/\s+/g, ' '));
    check('chart tooltip shows on focus with real values', tipOpacity === '1' && tipText.includes('48.18') && tipText.includes('63.64'), tipText.trim());
    await page.screenshot({ path: `${outDir}/domain-chart-tooltip.png` });

    const range = page.locator('[data-compare] input[type="range"]');
    await range.scrollIntoViewIfNeeded();
    await range.focus();
    for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowLeft');
    const pos = await page.$eval('[data-compare] .after', (a) => a.style.clipPath);
    check('compare slider moves with the keyboard', pos === 'inset(0px 0px 0px 30%)', pos);
    const box = await page.locator('[data-compare] .stage').boundingBox();
    await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2);
    await page.waitForTimeout(100);
    const pos2 = await page.$eval('[data-compare] input', (r) => Number(r.value));
    check('compare slider follows pointer', Math.abs(pos2 - 80) <= 3, `${pos2}%`);
    await page.screenshot({ path: `${outDir}/domain-compare.png` });
    await ctx.close();
  }

  /* ---------------- Reduced motion ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/work/domain-adaptation`, { waitUntil: 'networkidle' });
    check('reduced motion: chart never armed', !(await page.$eval('[data-chart]', (c) => c.classList.contains('arm'))));
    const hn = await page.$eval('.hn', (e) => e.textContent.replace(/\s+/g, ''));
    check('reduced motion: numbers show final values immediately', hn === '53.9%→65.5%', hn);
    await page.goto(`${BASE}/work/wizex`, { waitUntil: 'networkidle' });
    await page.locator('[data-video]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    check('reduced motion: video does not autoplay', await page.$eval('[data-video] video', (v) => v.paused));
    await page.screenshot({ path: `${outDir}/wizex-video-reduced.png` });
    await page.goto(`${BASE}/work/kids-mart`, { waitUntil: 'networkidle' });
    const anim = await page.$eval('.tracker .active .fill', (f) => getComputedStyle(f, '::before').animationName);
    check('reduced motion: tracker stripes static', anim === 'none', anim);
    await ctx.close();
  }

  /* ---------------- Phones: no sideways scroll, stacked two-sides ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
    const page = await ctx.newPage();
    for (const s of SLUGS) {
      await page.goto(`${BASE}/work/${s}`, { waitUntil: 'networkidle' });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      check(`390px /work/${s}: no horizontal overflow`, over <= 0, `${over}px`);
    }
    await page.goto(`${BASE}/work/wizex`, { waitUntil: 'networkidle' });
    const order = await page.evaluate(() => {
      const ph = document.querySelector('.side-phone').getBoundingClientRect().top;
      const ib = document.querySelector('.side-inbox').getBoundingClientRect().top;
      return ph < ib;
    });
    check('390px: phone view comes first', order);
    await ctx.close();
  }

  /* ---------------- Page transition opt-in ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/work/wizex`, { waitUntil: 'networkidle' });
    await page.click('nav.case-nav a[rel="next"]');
    await page.waitForURL('**/work/kids-mart');
    check('next link navigates (view transition opt-in is CSS only)', true);
    await ctx.close();
  }
} catch (e) {
  console.error(e);
  fail++;
} finally {
  await browser.close();
  stop();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exitCode = fail ? 1 : 0;
}
