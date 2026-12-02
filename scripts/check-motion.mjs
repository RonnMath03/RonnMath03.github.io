// node scripts/check-motion.mjs: smoke test for Phase 3 motion (SPEC §5.2, rescoped 2 Dec). Run `npm run build` first.
// Starts `astro preview` itself and checks the pinned Signal → Value sequence (desktop), the vertical version (phone),
// reduced motion, the construction-tape marquee and the Build ↔ Run highlight. It also checks that the removed motion
// stays removed: no scroll reveals, no Lenis, no magnetic buttons, no nav hide-on-scroll, and GSAP only on the home page.
// Saves review screenshots to .screenshots/motion/, then stops the server.
import { execFileSync, spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium, devices } from 'playwright';

const PORT = 4335;
const BASE = `http://127.0.0.1:${PORT}`;
const outDir = '.screenshots/motion';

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
const wait = (page, ms) => page.waitForTimeout(ms);

const scrollTo = (page, y) => page.evaluate((y) => window.scrollTo(0, y), y);

const NODE_VALUES = ['10 scenes', '+11.6 points', '4 months', '~20', '₹11.7 lakh'];

const stvState = (page) =>
  page.evaluate(() => {
    const s = document.querySelector('[data-stv]');
    const op = (el) => Number(getComputedStyle(el).opacity);
    return {
      top: s.getBoundingClientRect().top,
      pinned: !!s.closest('.pin-spacer'),
      markers: [...s.querySelectorAll('[data-stv-marker]')].map(op),
      bodies: [...s.querySelectorAll('[data-stv-body]')].map(op),
      values: [...s.querySelectorAll('.value')].map((e) => e.textContent.trim()),
      rail: getComputedStyle(s.querySelector('[data-stv-rail]')).clipPath,
      tokens: [...s.querySelectorAll('[data-stv-token]')].map((t) => ({ o: op(t), tf: getComputedStyle(t).transform })),
      edges: [...s.querySelectorAll('[data-stv-edge]')].map((e) => {
        const tf = getComputedStyle(e).transform;
        return tf === 'none' ? 1 : new DOMMatrix(tf).d;
      }),
    };
  });

// Script URLs a page loads, so we can tell whether the GSAP chunk was fetched.
const trackScripts = (page) => {
  const urls = [];
  page.on('request', (r) => r.resourceType() === 'script' && urls.push(r.url()));
  return urls;
};
const loadsGsap = async (page, urls) => {
  for (const u of urls) {
    const body = await page.evaluate(async (u) => (await fetch(u)).text(), u);
    if (/ScrollTrigger/.test(body)) return true;
  }
  return false;
};

const browser = await chromium.launch();
try {
  /* ---------------------------------------------------------------- desktop */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    const scripts = trackScripts(page);
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await wait(page, 600);

    check('home: GSAP chunk loaded', await loadsGsap(page, scripts));
    const removed = await page.evaluate(() => ({
      lenis: document.documentElement.classList.contains('lenis') || !!document.querySelector('[data-lenis-prevent]'),
      motionClass: document.documentElement.classList.contains('motion'),
      reveal: document.querySelectorAll('[data-reveal],[data-reveal-stagger]').length,
      magnetic: document.querySelectorAll('[data-magnetic]').length,
    }));
    check('removed: no Lenis, reveals or magnetic buttons', !removed.lenis && !removed.motionClass && !removed.reveal && !removed.magnetic, JSON.stringify(removed));

    const font = await page.evaluate(async () => {
      await document.fonts.ready;
      const h = document.querySelector('#stv-title');
      return { family: getComputedStyle(h).fontFamily, loaded: document.fonts.check('600 46px "Literata Variable"') };
    });
    check('stv: heading set in Literata', /Literata/.test(font.family) && font.loaded, JSON.stringify(font));
    const style = await page.evaluate(() => {
      const s = document.querySelector('[data-stv]');
      const all = [s, ...s.querySelectorAll('*')].map((e) => getComputedStyle(e));
      return {
        mono: all.some((c) => /Mono/i.test(c.fontFamily)),
        upper: all.some((c) => c.textTransform === 'uppercase'),
        shadow: all.some((c) => c.boxShadow !== 'none' || c.textShadow !== 'none'),
        gradient: all.some((c) => /gradient/.test(c.backgroundImage)),
      };
    });
    check('stv: no mono, uppercase, glow or gradient', !style.mono && !style.upper && !style.shadow && !style.gradient, JSON.stringify(style));

    const stvTop = await page.evaluate(() => document.querySelector('[data-stv]').getBoundingClientRect().top + window.scrollY);
    await scrollTo(page, stvTop - 10);
    await wait(page, 900);
    let s = await stvState(page);
    check('desktop: section is pinned (pin-spacer)', s.pinned);
    check('desktop: steps hidden before the sequence starts', s.markers.every((o) => o < 0.05) && s.bodies.every((o) => o < 0.05), s.bodies.join(','));
    check('desktop: no dots before their edges exist', s.tokens.every((t) => t.o === 0), s.tokens.map((t) => t.o).join(','));
    await page.screenshot({ path: `${outDir}/stv-desktop-dark-0.png` });

    const pinLen = 900 * 2;
    const tops = [];
    for (const f of [0.3, 0.55, 1]) {
      await scrollTo(page, stvTop + pinLen * f);
      await wait(page, 1500);
      s = await stvState(page);
      tops.push(Math.round(s.top));
      await page.screenshot({ path: `${outDir}/stv-desktop-dark-${Math.round(f * 100)}.png` });
      if (f === 0.3) {
        check('desktop @30%: first steps in, later steps still hidden', s.bodies[0] > 0.95 && s.bodies[4] < 0.05, s.bodies.map((b) => b.toFixed(2)).join(','));
        check('desktop @30%: figures appear final (no counting)', s.values.join('|') === NODE_VALUES.join('|'), s.values.join('|'));
      }
      if (f === 0.55) {
        check('desktop @55%: dots travelling on finished edges', s.tokens.slice(0, 3).some((t) => t.o > 0.05), s.tokens.map((t) => t.o.toFixed(2)).join(','));
        check('desktop @55%: no dots on edges not drawn yet', s.tokens.slice(3).every((t) => t.o === 0));
      }
    }
    check('desktop: stays pinned at the top while scrubbing', tops.slice(0, 2).every((t) => Math.abs(t) <= 1), tops.join(','));
    check('desktop @100%: all steps visible', s.markers.every((o) => o > 0.95) && s.bodies.every((o) => o > 0.95));
    check('desktop @100%: rail drawn to the last step', /inset\(0% [0-9.e-]+% 0% 0%\)|inset\(0(px|%)\)/.test(s.rail), s.rail);

    // Dot speed: sample every dot over 400 ms and take the fastest (a dot may be waiting out its repeat delay).
    const xs = () => page.evaluate(() => [...document.querySelectorAll('[data-stv-token]')].map((t) => new DOMMatrix(getComputedStyle(t).transform).m41));
    const x1 = await xs();
    await wait(page, 400);
    const x2 = await xs();
    const speed = Math.max(...x1.map((x, i) => (x2[i] > x ? (x2[i] - x) / 0.4 : 0)));
    check('desktop: dots move slowly (≤ 100 px/s)', speed > 0 && speed <= 100, `${speed.toFixed(0)} px/s`);

    // Scrub back past step 3: its dot fades out where it is instead of vanishing.
    const dotOp = () => page.evaluate(() => Number(getComputedStyle(document.querySelectorAll('[data-stv-token]')[2]).opacity));
    await scrollTo(page, stvTop + pinLen * 0.55);
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelectorAll('[data-stv-token]')[2]).opacity) > 0.5, null, { timeout: 8000 });
    await scrollTo(page, stvTop + pinLen * 0.4);
    const samples = [];
    for (let k = 0; k < 40; k++) {
      samples.push(await dotOp());
      if (samples.at(-1) === 0) break;
      await wait(page, 16);
    }
    check('desktop: scrubbing back fades a dot out (no pop)', samples.some((o) => o > 0 && o < 0.8) && samples.at(-1) === 0, samples.map((o) => o.toFixed(2)).join(','));

    // Scrub back up: sequence reverses.
    await scrollTo(page, stvTop + pinLen * 0.1);
    await wait(page, 1500);
    s = await stvState(page);
    check('desktop: scrubbing back hides later steps again', s.bodies[4] < 0.05);

    // Dots pause when the section is off-screen.
    await scrollTo(page, stvTop + pinLen + 2500);
    await wait(page, 800);
    const t1 = await stvState(page);
    await wait(page, 500);
    const t2 = await stvState(page);
    check('desktop: dots paused off-screen', JSON.stringify(t1.tokens) === JSON.stringify(t2.tokens));

    // Frame time while scrubbing through the pinned section.
    await scrollTo(page, stvTop);
    await wait(page, 600);
    const ft = await page.evaluate(async (len) => {
      const gaps = [];
      let last = performance.now();
      let y = window.scrollY;
      const end = y + len;
      await new Promise((done) => {
        const step = (t) => {
          gaps.push(t - last);
          last = t;
          y += 18;
          window.scrollTo(0, y);
          if (y < end) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      });
      gaps.sort((a, b) => a - b);
      return { median: gaps[Math.floor(gaps.length / 2)], p95: gaps[Math.floor(gaps.length * 0.95)] };
    }, pinLen);
    check('desktop: scrubbing frame time', ft.median < 20, `median ${ft.median.toFixed(1)} ms, p95 ${ft.p95.toFixed(1)} ms`);

    // Nothing else moves: after a scroll through the page, nothing outside Signal → Value is hidden or offset,
    // and the nav never slides away.
    let navMoved = false;
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 300) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    await scrollTo(page, 200);
    await wait(page, 200);
    await scrollTo(page, 1400);
    await wait(page, 400);
    navMoved = await page.evaluate(() => getComputedStyle(document.querySelector('.site-header')).transform !== 'none');
    const hidden = await page.evaluate(() =>
      [...document.querySelectorAll('main *')]
        .filter((el) => !el.closest('[data-stv]') && !el.closest('canvas') && getComputedStyle(el).opacity === '0' && el.getBoundingClientRect().height > 0)
        .map((el) => el.className || el.tagName)
        .slice(0, 5),
    );
    check('removed: nothing outside Signal → Value waits to be revealed', hidden.length === 0, hidden.join(', '));
    check('removed: nav stays put on scroll down', !navMoved);

    // Skills: Run → Build highlight.
    const ops = page.locator('[data-skill-group="ops"]');
    await ops.scrollIntoViewIfNeeded();
    await wait(page, 300);
    await ops.hover();
    await wait(page, 300);
    const related = await page.evaluate(() => [...document.querySelectorAll('li.is-related')].map((l) => l.dataset.skill));
    check('skills: hovering Operations lights SQL + Apps Script', related.length === 2 && related.some((r) => r.startsWith('SQL')) && related.includes('Google Apps Script'), related.join(' | '));
    await page.screenshot({ path: `${outDir}/skills-highlight-dark.png` });
    await ops.click();
    await wait(page, 300);
    check('skills: a mouse click keeps the hover highlight on', (await page.evaluate(() => document.querySelectorAll('li.is-related').length)) === 2);
    await page.mouse.move(5, 5);
    await wait(page, 300);
    check('skills: highlight clears on leave', await page.evaluate(() => !document.querySelector('[data-skills]').classList.contains('is-linking')));

    // Construction tape: moves, and pauses on hover.
    // (A marquee is never "stable", so scroll with the DOM rather than Playwright's actionability checks.)
    const tape = page.locator('.tape .track').first();
    await tape.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await wait(page, 200);
    const tf = () => tape.evaluate((el) => getComputedStyle(el).transform);
    const tapeA = await tf();
    await wait(page, 500);
    const tapeB = await tf();
    check('tape: marquee moves', tapeA !== tapeB);
    const tb = await page.locator('.tape').first().boundingBox();
    await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
    await wait(page, 100);
    const tapeC = await tf();
    await wait(page, 500);
    const tapeD = await tf();
    check('tape: pauses on hover', tapeC === tapeD);

    check('desktop: no console errors', errors.length === 0, errors.join(' | '));

    // Light theme review shots of the pinned sequence.
    await page.evaluate(() => localStorage.setItem('theme', 'light'));
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await scrollTo(page, stvTop + pinLen * 0.55);
    await wait(page, 1500);
    await page.screenshot({ path: `${outDir}/stv-desktop-light-55.png` });
    await scrollTo(page, stvTop + pinLen);
    await wait(page, 1500);
    await page.screenshot({ path: `${outDir}/stv-desktop-light-100.png` });

    // GSAP only on the home page.
    for (const path of ['/work/wizex', '/work/kids-mart', '/work/domain-adaptation', '/404']) {
      const p2 = await ctx.newPage();
      const urls = trackScripts(p2);
      await p2.goto(BASE + path, { waitUntil: 'networkidle' });
      check(`${path}: no GSAP`, !(await loadsGsap(p2, urls)));
      await p2.close();
    }
    await ctx.close();
  }

  /* ---------------------------------------------------------------- reduced motion (desktop) */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    const scripts = trackScripts(page);
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await wait(page, 400);
    check('reduced: no pinning', !(await page.evaluate(() => !!document.querySelector('.pin-spacer'))));
    check('reduced: GSAP not downloaded', !(await loadsGsap(page, scripts)));
    const stvTop = await page.evaluate(() => document.querySelector('[data-stv]').getBoundingClientRect().top + window.scrollY);
    await scrollTo(page, stvTop);
    await wait(page, 300);
    const s = await stvState(page);
    check('reduced: static diagram, all steps and figures shown', s.bodies.every((o) => o === 1) && s.markers.every((o) => o === 1) && s.values.join('|') === NODE_VALUES.join('|'));
    check('reduced: dots stay hidden', s.tokens.every((t) => t.o === 0));
    const tapeA = await page.evaluate(() => getComputedStyle(document.querySelector('.tape .track')).transform);
    await wait(page, 400);
    const tapeB = await page.evaluate(() => getComputedStyle(document.querySelector('.tape .track')).transform);
    check('reduced: tape static', tapeA === tapeB);
    await page.screenshot({ path: `${outDir}/stv-desktop-reduced.png` });
    await ctx.close();
  }

  /* ---------------------------------------------------------------- phone */
  {
    const ctx = await browser.newContext({ ...devices['iPhone 13'], colorScheme: 'dark' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE, { waitUntil: 'networkidle' });
    await wait(page, 500);
    check('phone: no pinning', !(await page.evaluate(() => !!document.querySelector('.pin-spacer'))));
    check('phone: no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));

    const firstNode = await page.evaluate(() => document.querySelector('[data-stv-node]').getBoundingClientRect().top + window.scrollY);
    const vh = await page.evaluate(() => window.innerHeight);
    await scrollTo(page, firstNode - vh * 0.5);
    await wait(page, 1200);
    let s = await stvState(page);
    check('phone: every step readable without waiting', s.bodies.every((o) => o === 1) && s.markers.every((o) => o === 1));
    const mid = s.edges;
    check('phone: line draws with scroll (first edge started, last not yet)', mid[0] > 0 && mid[3] < 0.05, mid.map((v) => v.toFixed(2)).join(','));
    await page.screenshot({ path: `${outDir}/stv-phone-dark-mid.png` });

    const lastNode = await page.evaluate(() => [...document.querySelectorAll('[data-stv-node]')].at(-1).getBoundingClientRect().top + window.scrollY);
    await scrollTo(page, lastNode - vh * 0.3);
    await wait(page, 1200);
    s = await stvState(page);
    const end = s.edges.slice(0, 4);
    check('phone: line fully drawn at the end', end.every((v) => v > 0.98), end.map((v) => v.toFixed(2)).join(','));
    await page.screenshot({ path: `${outDir}/stv-phone-dark-end.png` });

    // Tap a Run group → related Build items light up.
    const ops = page.locator('[data-skill-group="ops"]');
    await ops.scrollIntoViewIfNeeded();
    await wait(page, 300);
    await ops.tap();
    await wait(page, 300);
    check('phone: tapping a Run group highlights Build items', (await page.evaluate(() => document.querySelectorAll('li.is-related').length)) === 2);
    await page.screenshot({ path: `${outDir}/skills-phone-tap.png` });
    check('phone: no page errors', errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
} catch (err) {
  console.error(err);
  fail++;
} finally {
  await browser.close();
  stop();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exitCode = fail ? 1 : 0;
}
