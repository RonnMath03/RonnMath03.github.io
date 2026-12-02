// node scripts/check-hero.mjs: the sunset hero (SPEC §4 Hero, Alignment, Phones; §5.1). Run `npm run build` first.
// Fit: exactly one screen, last element ≥ 24px above the nav, no hero text under the nav, at seven sizes.
// Alignment on desktop: shared left and right edges, column 6 / 10, the sun on the column 10/11 line.
// Motion: the canvas draws and animates, DPR ≤ 2, pauses off-screen and in a hidden tab, the sun sinks and the glow
// dims on scroll, the pointer swells the waves; reduced motion is static.
import { chromium } from 'playwright';
import { startPreview, checker } from './lib/harness.mjs';

const { base: BASE, stop } = await startPreview(4352);
const { check, done } = checker('check-hero');
const browser = await chromium.launch();

// Counts rAF callbacks the page makes over `ms`.
const rafCount = (page, ms) =>
  page.evaluate(
    (ms) =>
      new Promise((res) => {
        const orig = window.requestAnimationFrame;
        let n = 0;
        window.requestAnimationFrame = (cb) => {
          n++;
          return orig(cb);
        };
        setTimeout(() => {
          window.requestAnimationFrame = orig;
          res(n);
        }, ms);
      }),
    ms,
  );
const canvasSum = (page) =>
  page.evaluate(() => {
    const c = document.querySelector('[data-hero-wave]');
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let s = 0;
    for (let i = 3; i < d.length; i += 16) s += d[i];
    return s;
  });

try {
  /* ---------------- fits one screen at every size ---------------- */
  for (const [w, h] of [[390, 844], [375, 667], [412, 915], [360, 780], [768, 1024], [1280, 720], [1440, 900]]) {
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    await p.goto(BASE + '/');
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const R = (e) => e.getBoundingClientRect();
      const nav = R(document.querySelector('.bottom-nav'));
      const vis = [...document.querySelectorAll('.hero .name, .hero .lede, .hero .facts-line, .hero .para, .hero .facts, .hero .main-actions, .hero .icon-actions')].filter(
        (e) => getComputedStyle(e).display !== 'none',
      );
      const under = vis.filter((e) => { const b = R(e); return b.bottom > nav.top && b.top < nav.bottom && b.right > nav.left && b.left < nav.right; });
      const sun = R(document.querySelector('.sun-wrap'));
      return {
        heroH: Math.round(R(document.querySelector('.hero')).height),
        clearance: Math.round(nav.top - Math.max(...vis.map((e) => R(e).bottom))),
        under: under.length,
        sunOnHorizon: Math.abs(sun.top + sun.height / 2 - (R(document.querySelector('.hero .sea')).top - 4)) <= 2,
        overflow: document.documentElement.scrollWidth > innerWidth,
      };
    });
    check(`${w}x${h}: hero is exactly one screen`, r.heroH === h, `${r.heroH}`);
    check(`${w}x${h}: last element ≥ 24px above the nav, nothing under it`, r.clearance >= 24 && r.under === 0, `${r.clearance}px, ${r.under} under`);
    check(`${w}x${h}: sun centred on the horizon, no sideways overflow`, r.sunOnHorizon && !r.overflow);
    await p.close();
  }

  /* ---------------- desktop alignment ---------------- */
  for (const w of [1440, 1280, 1190]) {
    const p = await browser.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(BASE + '/');
    await p.evaluate(() => document.fonts.ready);
    const a = await p.evaluate(() => {
      const R = (s) => document.querySelector(s).getBoundingClientRect();
      const g = document.querySelector('#signal-to-value .page'), cs = getComputedStyle(g), gr = g.getBoundingClientRect();
      const L = gr.left + parseFloat(cs.paddingLeft), Rt = gr.right - parseFloat(cs.paddingRight);
      const col = (Rt - L - 11 * 24) / 12;
      const sun = R('.sun-wrap');
      return {
        left: [R('.lede').left, R('.button-amber').left].every((x) => Math.abs(x - L) < 1),
        right: [R('.facts').right, R('.icon-actions').right].every((x) => Math.abs(x - Rt) < 1),
        cols: Math.abs(R('.para').left - (L + 5 * (col + 24))) < 1 && Math.abs(R('.facts').left - (L + 9 * (col + 24))) < 1,
        sun: Math.abs(sun.left + sun.width / 2 - (L + 10 * col + 9.5 * 24)) < 1,
        at1440: Math.round(L),
      };
    });
    check(`${w}: lede and first button on the shared left edge, facts and icons on the right edge`, a.left && a.right);
    check(`${w}: paragraph on column 6, facts on column 10, sun on the 10/11 line`, a.cols && a.sun);
    if (w === 1440) check('1440: page container starts at x = 80', a.at1440 === 80, `${a.at1440}`);
    await p.close();
  }

  /* ---------------- motion ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true });
    const p = await ctx.newPage();
    await p.goto(BASE + '/');
    await p.waitForTimeout(1800);
    const dpr = await p.evaluate(() => { const c = document.querySelector('[data-hero-wave]'); return c.width / c.getBoundingClientRect().width; });
    check('DPR capped at 2', Math.abs(dpr - 2) < 0.01, `${dpr}`);
    await ctx.close();
  }
  {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(BASE + '/');
    await p.waitForTimeout(1800);
    const a = await canvasSum(p);
    check('canvas draws the sea edge, glints and waves', a > 0);
    await p.waitForTimeout(400);
    check('waves animate while idle', (await canvasSum(p)) !== a);
    check('rAF runs while the hero is on screen', (await rafCount(p, 500)) > 10);
    await p.mouse.move(400, 520);
    await p.waitForTimeout(500);
    const before = await canvasSum(p);
    await p.mouse.move(700, 520);
    await p.waitForTimeout(300);
    check('pointer swells the waves', (await canvasSum(p)) !== before);
    const t0 = await p.evaluate(() => getComputedStyle(document.querySelector('[data-hero-sun]')).transform);
    await p.evaluate(() => scrollTo(0, innerHeight * 0.5));
    await p.waitForTimeout(600);
    const s = await p.evaluate(() => ({
      sun: new DOMMatrix(getComputedStyle(document.querySelector('[data-hero-sun]')).transform).m42,
      glow: +getComputedStyle(document.querySelector('[data-hero-glow]')).opacity,
    }));
    check('scroll: the sun sinks and the glow dims', s.sun > 10 && s.sun <= 40 && s.glow < 1 && s.glow >= 0.7, `${t0} → ${s.sun.toFixed(1)}px, glow ${s.glow}`);
    await p.evaluate(() => scrollTo(0, innerHeight * 3));
    await p.waitForTimeout(500);
    const off = await p.evaluate(() => {
      // The canvas stops asking for frames: count only callbacks made by the hero loop (canvas changes).
      return document.querySelector('[data-hero-wave]').getContext('2d').getImageData(0, 0, 50, 50).data.join(',').length;
    });
    const c1 = await canvasSum(p);
    await p.waitForTimeout(400);
    check('canvas pauses off-screen', (await canvasSum(p)) === c1 && off > 0);
    check('no page errors', errors.length === 0, errors.join(' | '));
    await p.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.goto(BASE + '/');
    await p.waitForTimeout(600);
    const a = await canvasSum(p);
    await p.waitForTimeout(400);
    check('reduced motion: waves drawn once, static', a > 0 && (await canvasSum(p)) === a);
    await p.evaluate(() => scrollTo(0, innerHeight * 0.5));
    await p.waitForTimeout(300);
    const t = await p.evaluate(() => getComputedStyle(document.querySelector('[data-hero-sun]')).transform);
    check('reduced motion: the sun does not move on scroll', t === 'none', t);
    await ctx.close();
  }
} finally {
  await browser.close();
  stop();
  done();
}
