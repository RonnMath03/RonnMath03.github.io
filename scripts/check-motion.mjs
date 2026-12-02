// node scripts/check-motion.mjs: everything that moves outside the hero (SPEC §5). Run `npm run build` first.
// Signal → Value (desktop pin + drawn wave + steps + feedback curve + travelling dots; phone vertical line), GSAP only
// on the home page and never under reduced motion, the Skills highlight (desktop) and tabs (phones), the tape
// marquee, and the bans: no count-ups or reveals on the home page.
import { chromium } from 'playwright';
import { startPreview, checker } from './lib/harness.mjs';

const { base: BASE, stop } = await startPreview(4353);
const { check, done } = checker('check-motion');
const browser = await chromium.launch();

const gsapWatcher = (page) => {
  const urls = [];
  page.on('request', (r) => urls.push(r.url()));
  return () => urls.some((u) => /signal-to-value|gsap|ScrollTrigger/i.test(u));
};
const stvState = (page) =>
  page.evaluate(() => {
    const svg = [...document.querySelectorAll('[data-stv-svg]')].find((s) => getComputedStyle(s).display !== 'none');
    const main = svg.querySelector('[data-stv-main]');
    const total = main.getTotalLength();
    const off = parseFloat(main.style.strokeDashoffset || '0');
    return {
      drawn: total - off,
      dots: [...svg.querySelectorAll('[data-stv-dot]')].map((d) => +getComputedStyle(d).opacity),
      labels: [...document.querySelectorAll('[data-stv-label]')].map((l) => +getComputedStyle(l).opacity),
      fb: +getComputedStyle(svg.querySelector('[data-stv-fb]')).opacity,
      fbOff: parseFloat(getComputedStyle(svg.querySelector('[data-stv-fb]')).strokeDashoffset),
      travellers: [...svg.querySelectorAll('.traveller')].map((t) => t.getAttribute('transform')),
    };
  });

try {
  /* ---------------- desktop ---------------- */
  {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    const loaded = gsapWatcher(p);
    await p.goto(BASE + '/');
    await p.waitForTimeout(800);
    check('home: GSAP chunk loaded', loaded());
    const top = await p.evaluate(() => document.getElementById('signal-to-value').getBoundingClientRect().top + scrollY);
    await p.evaluate((y) => scrollTo(0, y + 10), top);
    await p.waitForTimeout(700);
    check('desktop: section is pinned', await p.evaluate(() => !!document.querySelector('.pin-spacer')));
    const s0 = await stvState(p);
    check('desktop: steps and feedback curve hidden at the start', s0.dots.every((o) => o < 0.05) && s0.labels.every((o) => o < 0.05) && s0.fb === 0);
    const pinLen = await p.evaluate(() => document.querySelector('.pin-spacer').getBoundingClientRect().height - document.getElementById('signal-to-value').getBoundingClientRect().height);
    check('desktop: pin is 120vh', Math.abs(pinLen - 1.2 * 900) < 4, `${pinLen}`);
    await p.evaluate((y) => scrollTo(0, y + 900 * 1.2 * 0.32), top);
    await p.waitForTimeout(900);
    const s1 = await stvState(p);
    check('desktop @32%: wave drawn further, first steps in, later steps hidden', s1.drawn > s0.drawn && s1.labels[0] > 0.95 && s1.labels[4] < 0.05, s1.labels.map((o) => o.toFixed(2)).join(','));
    check('desktop @32%: feedback curve still hidden (no round-cap dot)', s1.fb === 0);
    await p.evaluate((y) => scrollTo(0, y + 900 * 1.2 * 0.9), top);
    await p.waitForTimeout(1800);
    const s2 = await stvState(p);
    check('desktop @90%: all five steps in', s2.labels.every((o) => o > 0.95) && s2.dots.every((o) => o > 0.95));
    check('desktop @90%: feedback curve drawn', s2.fb === 1 && s2.fbOff < 0.01, `${s2.fb} ${s2.fbOff}`);
    check('desktop: figures in the step labels are final (no counting)', await p.evaluate(() => document.querySelectorAll('[data-stv] [data-count]').length === 0));
    await p.waitForTimeout(3000);
    const t1 = await stvState(p);
    await p.waitForTimeout(500);
    const t2 = await stvState(p);
    check('desktop: sun dots travel along the wave', t1.travellers.length > 0 && JSON.stringify(t1.travellers) !== JSON.stringify(t2.travellers));
    const speed = await p.evaluate(
      () =>
        new Promise((res) => {
          const el = document.querySelector('.traveller');
          const pos = () => new DOMMatrix(getComputedStyle(el).transform === 'none' ? el.getAttribute('transform').replace('translate(', 'translate(').replace(/translate\(([-\d.]+) ([-\d.]+)\)/, 'matrix(1,0,0,1,$1,$2)') : getComputedStyle(el).transform);
          const a = pos();
          setTimeout(() => {
            const b = pos();
            const unit = document.querySelector('[data-stv-svg="desktop"]').getBoundingClientRect().width / 1200;
            res((Math.hypot(b.e - a.e, b.f - a.f) * unit) / 0.5);
          }, 500);
        }),
    );
    check('desktop: dots are slow (≤ 100 px/s)', speed > 0 && speed <= 100, `${speed.toFixed(0)} px/s`);
    await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await p.waitForTimeout(600);
    const o1 = await stvState(p);
    await p.waitForTimeout(600);
    const o2 = await stvState(p);
    check('desktop: dots pause off-screen', JSON.stringify(o1.travellers) === JSON.stringify(o2.travellers));
    // Skills: Build ↔ Run highlight on hover.
    await p.hover('[data-skill-group="ops"]');
    await p.waitForTimeout(300);
    const related = await p.evaluate(() => [...document.querySelectorAll('li.is-related')].map((l) => l.textContent));
    check('skills: hovering Operations lights SQL + Apps Script', related.length === 2 && related.includes('Google Apps Script'), related.join(' | '));
    check('skills: no tabs on desktop', await p.evaluate(() => document.querySelector('[data-skill-tabs]').hidden && !document.querySelector('[role=tabpanel]')));
    check('home: no count-ups', await p.evaluate(() => document.querySelectorAll('[data-count],[data-counters]').length === 0));
    check('home: only cards and entries are revealed', await p.evaluate(() => [...document.querySelectorAll('main section:not([data-stv]) *')].every((e) => +getComputedStyle(e).opacity > 0.05 || e.closest('details:not([open])') || e.closest('[data-stv]') || e.closest('.hero') || e.closest('[data-toast]') || e.closest('[data-reveal]'))));
    check('desktop: no page errors', errors.length === 0, errors.join(' | '));
    await p.close();
  }

  /* ---------------- card and entry rise-in (SPEC §4 Final polish) ---------------- */
  {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(BASE + '/');
    await p.waitForTimeout(300);
    const start = await p.evaluate(() => ({
      on: document.documentElement.classList.contains('reveal-on'),
      count: document.querySelectorAll('[data-reveal]').length,
      card: getComputedStyle(document.querySelector('.cs')).opacity,
      t: getComputedStyle(document.querySelector('.cs')).transform,
    }));
    check('reveal: 3 cards + 4 projects + 3 jobs + 2 boxes + 1 publication marked', start.count === 13, `${start.count}`);
    check('reveal: below-the-fold cards start hidden, 16px down', start.on && start.card === '0' && /, 16\)$/.test(start.t), JSON.stringify(start));
    await p.evaluate(() => document.querySelector('.cs').scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(200);
    const mid = await p.evaluate(() => document.querySelector('.cs').style.transition);
    await p.waitForTimeout(900);
    const end = await p.evaluate(() => ({ o: getComputedStyle(document.querySelector('.cs')).opacity, t: getComputedStyle(document.querySelector('.cs')).transform, inline: document.querySelector('.cs').style.transition }));
    check('reveal: rises in over 650ms with the overshoot curve', /650ms cubic-bezier\(0\.34, 1\.4, 0\.64, 1\)/.test(mid), mid);
    check('reveal: settles in place, then hands back to its own transitions', end.o === '1' && end.t === 'none' && end.inline === '', JSON.stringify(end));
    // Tape on the home card crosses the whole photo, in its lower third.
    const tape = await p.evaluate(() => {
      const v = document.querySelector('.visual-kids-mart').getBoundingClientRect(), t = document.querySelector('.tape-corner').getBoundingClientRect();
      return t.left < v.left && t.right > v.right && (t.top + t.bottom) / 2 > v.top + v.height * 0.55;
    });
    check('tape: crosses the whole photo, lower third', tape);
    await p.close();
    for (const [label, opts, url] of [['reduced motion', { reducedMotion: 'reduce' }, '/'], ['a deep link', {}, '/#work'], ['no JS', { javaScriptEnabled: false }, '/']]) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, ...opts });
      const q = await ctx.newPage();
      await q.goto(BASE + url);
      await q.waitForTimeout(300);
      check(`reveal: nothing hidden with ${label}`, await q.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every((e) => getComputedStyle(e).opacity === '1')));
      await ctx.close();
    }
  }

  /* ---------------- GSAP only on the home page ---------------- */
  for (const path of ['/work/wizex', '/work/kids-mart', '/work/domain-adaptation', '/404']) {
    const p = await browser.newPage();
    const loaded = gsapWatcher(p);
    await p.goto(BASE + path);
    await p.waitForTimeout(400);
    check(`${path}: no GSAP`, !loaded());
    await p.close();
  }

  /* ---------------- tape marquee ---------------- */
  {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(BASE + '/work/kids-mart');
    const pos = () => p.evaluate(() => getComputedStyle(document.querySelector('.tape .track')).transform);
    const a = await pos();
    await p.waitForTimeout(500);
    const b = await pos();
    check('tape: marquee moves', a !== b);
    await p.hover('.tape');
    await p.waitForTimeout(100);
    const c = await pos();
    await p.waitForTimeout(400);
    check('tape: pauses on hover', c === (await pos()));
    await p.close();
  }

  /* ---------------- reduced motion ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    const loaded = gsapWatcher(p);
    await p.goto(BASE + '/');
    await p.waitForTimeout(600);
    check('reduced: GSAP not downloaded, no pinning', !loaded() && !(await p.evaluate(() => !!document.querySelector('.pin-spacer'))));
    const s = await stvState(p);
    check('reduced: the finished diagram (all steps, curve drawn)', s.labels.every((o) => o === 1) && s.dots.every((o) => o === 1) && s.fb === 1);
    await ctx.close();
  }

  /* ---------------- phone ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const p = await ctx.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    await p.goto(BASE + '/');
    await p.waitForTimeout(500);
    check('phone: no pinning', !(await p.evaluate(() => !!document.querySelector('.pin-spacer'))));
    const geo = await p.evaluate(() => {
      const svg = document.querySelector('[data-stv-svg="phone"]');
      const line = svg.querySelector('[data-stv-main]').getBoundingClientRect();
      return { lineTop: line.top, headBottom: document.querySelector('#signal-to-value .head').getBoundingClientRect().bottom };
    });
    check('phone: the vertical line starts below the heading (at step 1)', geo.lineTop > geo.headBottom, `${geo.lineTop} vs ${geo.headBottom}`);
    const top = await p.evaluate(() => document.querySelector('[data-stv-svg="phone"]').getBoundingClientRect().top + scrollY);
    await p.evaluate((y) => scrollTo(0, y - 844 * 0.7 + 200), top);
    await p.waitForTimeout(800);
    const mid = await stvState(p);
    await p.evaluate((y) => scrollTo(0, y + 400), top);
    await p.waitForTimeout(2000);
    const end = await stvState(p);
    check('phone: the line draws with scroll', end.drawn > mid.drawn && mid.drawn > 0, `${mid.drawn.toFixed(0)} → ${end.drawn.toFixed(0)}`);
    check('phone: feedback curve drawn once step 5 is on screen', end.fb === 1 && end.fbOff < 0.01);
    check('phone: steps readable without waiting', mid.labels.every((o) => o === 1));
    // Skills tabs.
    const tabs = await p.evaluate(() => ({
      visible: !document.querySelector('[data-skill-tabs]').hidden,
      sel: [...document.querySelectorAll('[role=tab]')].map((t) => t.getAttribute('aria-selected')).join(','),
      panels: [...document.querySelectorAll('[role=tabpanel]')].map((x) => x.hidden).join(','),
    }));
    check('phone: Build/Run tabs, Build selected first', tabs.visible && tabs.sel === 'true,false' && tabs.panels === 'false,true', JSON.stringify(tabs));
    await p.focus('#skills-tab-build');
    await p.keyboard.press('ArrowRight');
    await p.waitForTimeout(200);
    check('phone: ArrowRight selects and focuses Run', await p.evaluate(() => document.activeElement.id === 'skills-tab-run' && !document.getElementById('skills-panel-run').hidden && document.getElementById('skills-panel-build').hidden));
    check('phone: no horizontal overflow', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    check('phone: no page errors', errors.length === 0, errors.join(' | '));
    await ctx.close();
  }
} finally {
  await browser.close();
  stop();
  done();
}
