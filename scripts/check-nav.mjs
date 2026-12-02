// node scripts/check-nav.mjs: the floating bottom nav (SPEC §4 Navigation) and the copy-email button. Run `npm run build` first.
import { chromium } from 'playwright';
import { startPreview, checker } from './lib/harness.mjs';

const { base: BASE, stop } = await startPreview(4351);
const { check, done } = checker('check-nav');
const browser = await chromium.launch();
try {
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    await p.goto(BASE + '/');
    await p.evaluate(() => document.fonts.ready);
    const order = await p.evaluate(() => [...document.querySelectorAll('.bottom-nav a')].filter((a) => a.offsetParent).map((a) => a.getAttribute('aria-label') || a.textContent.trim()));
    check(`${w}: items in page order with the home mark first`, order.slice(0, 5).join('|') === 'Back to top|About|Experience|Work|Contact', order.join('|'));
    const seen = [];
    for (const id of ['hero', 'about', 'experience', 'work', 'contact']) {
      await p.evaluate((id) => scrollTo(0, id === 'contact' ? document.documentElement.scrollHeight : id === 'hero' ? 0 : document.getElementById(id).getBoundingClientRect().top + scrollY - 20), id);
      await p.waitForTimeout(450);
      seen.push(await p.evaluate(() => document.querySelector('.bottom-nav [aria-current]')?.getAttribute('aria-label') || document.querySelector('.bottom-nav [aria-current]')?.textContent.trim() || 'none'));
    }
    check(`${w}: lens follows the sections`, seen.join('|') === 'Back to top|About|Experience|Work|Contact', seen.join('|'));
    const c = await p.evaluate(() => {
      const bar = document.querySelector('.bottom-nav'), lens = bar.querySelector('[data-lens]'), a = bar.querySelector('[aria-current]');
      const lb = lens.getBoundingClientRect(), m = getComputedStyle(lens).clipPath.match(/inset\(([\d.]+)px ([\d.]+)px ([\d.]+)px ([\d.]+)px/);
      const r = a.getBoundingClientRect();
      return Math.abs(lb.left + +m[4] - r.left) < 1 && Math.abs(lb.right - +m[2] - r.right) < 1;
    });
    check(`${w}: lens centred on the active item`, c);
    check(`${w}: no horizontal overflow`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.keyboard.press('Tab');
    check(`${w}: skip link first in tab order`, await p.evaluate(() => document.activeElement?.classList.contains('skip-link')));
    await p.close();
  }
  const cp = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await cp.goto(BASE + '/work/wizex');
  const home = await cp.evaluate(() => { const a = document.querySelector('.bottom-nav .home'); return [a.getAttribute('href'), a.getAttribute('aria-label'), !!document.querySelector('.bottom-nav [data-lens]')]; });
  check('case page: R links to / as "Home", no lens', home[0] === '/' && home[1] === 'Home' && !home[2], home.join(','));
  await cp.close();
  const ctx = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
  const c = await ctx.newPage();
  await c.goto(BASE);
  await c.click('[data-copy-email]');
  await c.waitForTimeout(100);
  check('email copied', (await c.evaluate(() => navigator.clipboard.readText())) === 'ronnmathewsino@gmail.com');
  check('toast says Copied', (await c.textContent('[data-toast]')) === 'Copied');
  await ctx.close();
} finally {
  await browser.close();
  stop();
  done();
}
