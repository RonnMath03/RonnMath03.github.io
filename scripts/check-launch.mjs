// node scripts/check-launch.mjs — Phase 5 launch checks (SPEC §8 + CLAUDE.md quality bar). Run `npm run build` first.
// Starts `astro preview` itself. Checks, on every page: title/description/canonical/OG/Twitter meta, JSON-LD on home,
// noindex on 404, icons/manifest/robots/sitemap reachable, every internal link and asset resolves, every <img> has alt,
// no visible TODO, no phone number, no wizex.tech, one h1, and that every keyboard tab stop shows a visible focus style
// (both themes). Also checks the 404 page under reduced motion. Then stops the server.
import { execFileSync, spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const PORT = 4336;
const BASE = `http://127.0.0.1:${PORT}`;
const SITE = 'https://ronnmath03.github.io';
const PAGES = ['/', '/work/wizex', '/work/kids-mart', '/work/domain-adaptation', '/404'];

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

let pass = 0;
let fail = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`);
  ok ? pass++ : fail++;
};
const status = async (path) => {
  try {
    return (await fetch(BASE + path, { method: 'GET' })).status;
  } catch {
    return 0;
  }
};

/* ---------------- Static files ---------------- */
for (const f of ['/robots.txt', '/sitemap-index.xml', '/sitemap-0.xml', '/favicon.svg', '/favicon.ico', '/apple-touch-icon.png', '/icon-192.png', '/icon-512.png', '/site.webmanifest', '/og.png', '/resume.pdf', '/.nojekyll']) {
  check(`${f} is served`, (await status(f)) === 200);
}
const robots = await (await fetch(BASE + '/robots.txt')).text();
check('robots.txt points at the sitemap', robots.includes(`${SITE}/sitemap-index.xml`));
const sitemap = await (await fetch(BASE + '/sitemap-0.xml')).text();
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check('sitemap lists the 4 indexable pages', locs.length === 4 && !locs.some((l) => l.includes('404')), locs.join(' '));
const dist404 = await readFile('dist/404.html', 'utf8');
check('dist/404.html exists for GitHub Pages', dist404.includes('noindex'));
const ogBuf = await readFile('public/og.png');
check('og.png is 1200×630', ogBuf.readUInt32BE(16) === 1200 && ogBuf.readUInt32BE(20) === 630);

const browser = await chromium.launch();
const linkCache = new Map();

try {
  for (const path of PAGES) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(BASE + path, { waitUntil: 'load' });

    const head = await page.evaluate(() => {
      const m = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null;
      return {
        title: document.title,
        desc: m('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
        robots: m('meta[name="robots"]'),
        ogTitle: m('meta[property="og:title"]'),
        ogDesc: m('meta[property="og:description"]'),
        ogImage: m('meta[property="og:image"]'),
        ogAlt: m('meta[property="og:image:alt"]'),
        ogUrl: m('meta[property="og:url"]'),
        tw: m('meta[name="twitter:card"]'),
        twImage: m('meta[name="twitter:image"]'),
        lang: document.documentElement.lang,
        h1: document.querySelectorAll('h1').length,
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
        imgsNoAlt: [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).length,
        imgsNoSize: [...document.querySelectorAll('img')].filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).map((i) => i.src).length,
        text: document.body.innerText,
        links: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
        hasWizexTech: !!document.querySelector('a[href*="wizex.tech"]'),
      };
    });

    const tag = path === '/' ? 'home' : path;
    check(`${tag}: title + description`, !!head.title && (head.desc?.length ?? 0) > 50, head.title);
    check(`${tag}: lang="en"`, head.lang === 'en');
    check(`${tag}: exactly one h1`, head.h1 === 1, String(head.h1));
    check(`${tag}: OG + Twitter tags`, !!(head.ogTitle && head.ogDesc && head.ogAlt && head.tw === 'summary_large_image') && head.ogImage === `${SITE}/og.png` && head.twImage === head.ogImage);
    if (path === '/404') {
      check('404: noindex, no canonical', head.robots === 'noindex' && head.canonical === null);
    } else {
      const want = path === '/' ? `${SITE}/` : `${SITE}${path}`;
      check(`${tag}: canonical = og:url = ${want}`, head.canonical === want && head.ogUrl === want, head.canonical ?? 'none');
      check(`${tag}: canonical is in the sitemap`, locs.includes(want));
    }
    if (path === '/') {
      let ld = null;
      try {
        ld = JSON.parse(head.ld[0]);
      } catch {}
      check(
        'home: JSON-LD Person with sameAs + alumniOf',
        ld?.['@type'] === 'Person' && ld.name === 'Ronn Mathew Sino' && ld.sameAs?.length === 2 && /Rajagiri/.test(ld.alumniOf?.name ?? ''),
      );
    } else {
      check(`${tag}: no JSON-LD`, head.ld.length === 0);
    }
    check(`${tag}: every <img> has alt`, head.imgsNoAlt === 0, String(head.imgsNoAlt));
    check(`${tag}: every <img> has width + height`, head.imgsNoSize === 0, String(head.imgsNoSize));
    check(`${tag}: no visible TODO`, !/TODO/.test(head.text));
    check(`${tag}: no phone number`, !/(\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/.test(head.text));
    check(`${tag}: no wizex.tech link`, !head.hasWizexTech);

    // Internal links + hash targets resolve.
    const broken = [];
    for (const href of new Set(head.links)) {
      if (/^(mailto:|https?:)/.test(href)) continue;
      const [p, hash] = href.split('#');
      const target = p === '' ? path : p;
      if (!linkCache.has(target)) linkCache.set(target, await status(target));
      if (linkCache.get(target) !== 200) broken.push(`${href} → ${linkCache.get(target)}`);
      if (hash && target === '/' && path === '/') {
        if (!(await page.locator(`[id="${hash}"]`).count())) broken.push(`${href} → no #${hash}`);
      }
    }
    if (path === '/') {
      for (const id of ['work', 'experience', 'about', 'contact']) {
        if (!(await page.locator(`[id="${id}"]`).count())) broken.push(`#${id} missing`);
      }
    }
    check(`${tag}: internal links resolve`, broken.length === 0, broken.join(', '));
    check(`${tag}: no console errors`, errors.length === 0, errors.join(' | '));

    // Keyboard: every tab stop shows a visible focus indicator, in both themes.
    for (const theme of ['dark', 'light']) {
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t;
      }, theme);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('body').click({ position: { x: 1, y: 1 } }).catch(() => {});
      await page.evaluate(() => {
        window.__seenFocus = new Set();
      });
      const bad = [];
      let stops = 0;
      for (let i = 0; i < 200; i++) {
        await page.keyboard.press('Tab');
        const info = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body) return null;
          // Stop once focus wraps around to an element we've already visited.
          if (window.__seenFocus.has(el)) return null;
          window.__seenFocus.add(el);
          // A ring on the element itself, or on its ::after overlay (stretched card links).
          const ring = (cs) =>
            (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none');
          const visible = ring(getComputedStyle(el)) || ring(getComputedStyle(el, '::after'));
          // WCAG 2.4.11: the focused element must not end up hidden under the sticky header.
          const header = document.querySelector('.site-header');
          const hb = header && !header.contains(el) ? header.getBoundingClientRect().bottom : 0;
          const r = el.getBoundingClientRect();
          const obscured = r.height > 0 && r.top < hb - 1;
          const id = el.outerHTML.slice(0, 90);
          return { id, visible, fv: el.matches(':focus-visible'), obscured };
        });
        if (!info) break;
        stops++;
        if (!info.visible || !info.fv) bad.push(info.id);
        if (info.obscured) bad.push(`under header: ${info.id}`);
      }
      check(`${tag}: ${stops} tab stops all show focus (${theme})`, stops > 3 && bad.length === 0, bad.slice(0, 3).join(' || '));
    }

    // Backwards (Shift+Tab) from the end of the page: this is when focus scrolls *up* and can land under
    // the sticky header (WCAG 2.4.11). Forward tabbing brings elements in from the bottom, so it can't catch it.
    {
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.locator('footer a').last().focus();
      await page.evaluate(() => {
        window.__seenFocus = new Set();
      });
      const under = [];
      for (let i = 0; i < 200; i++) {
        await page.keyboard.press('Shift+Tab');
        const info = await page.evaluate(() => {
          const el = document.activeElement;
          if (!el || el === document.body || window.__seenFocus.has(el)) return null;
          window.__seenFocus.add(el);
          const header = document.querySelector('.site-header');
          if (!header || header.contains(el)) return { id: '', obscured: false };
          const r = el.getBoundingClientRect();
          if (r.height === 0 || r.top >= header.getBoundingClientRect().bottom - 1) return { id: '', obscured: false };
          // Overlaps the header's band: only a problem if the header actually paints over it (hit-test its top-left).
          const top = document.elementFromPoint(Math.max(1, r.left + 4), Math.max(1, r.top + 4));
          return { id: el.outerHTML.slice(0, 90), obscured: !!top && header.contains(top) };
        });
        if (!info) break;
        if (info.obscured) under.push(info.id);
      }
      check(`${tag}: Shift+Tab never hides focus under the sticky nav`, under.length === 0, under.slice(0, 2).join(' || '));
    }
    await ctx.close();
  }

  /* ---------------- 404 at 390px + reduced motion ---------------- */
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(BASE + '/404', { waitUntil: 'load' });
    const r = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      scan: getComputedStyle(document.querySelector('.scan')).display,
    }));
    check('404 390px: no horizontal overflow', r.overflow <= 0, `${r.overflow}px`);
    check('404 reduced motion: scan dot hidden', r.scan === 'none');
    await page.click('text=Back to the home page');
    await page.waitForURL(BASE + '/');
    check('404: home link navigates', true);
    await ctx.close();
  }
} finally {
  await browser.close();
  stop();
}

/* ---------------- copy and CSS bans in the built site (SPEC §4, §10 step 4) ---------------- */
{
  const { readdir } = await import('node:fs/promises');
  const walk = async (d) => (await readdir(d, { withFileTypes: true })).flatMap((e) => (e.isDirectory() ? [] : [`${d}/${e.name}`]));
  const htmlFiles = [...(await walk('dist')), ...(await walk('dist/work'))].filter((f) => f.endsWith('.html'));
  let dashes = 0;
  let lightCss = 0;
  let arrowLinks = [];
  for (const f of htmlFiles) {
    const raw = await readFile(f, 'utf8');
    const visible = raw.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<!--[\s\S]*?-->/g, '');
    dashes += (visible.match(/—/g) || []).length;
    const css = [...raw.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('');
    lightCss += (css.match(/data-theme=['"]?light|prefers-color-scheme:\s*light|color-scheme:\s*light/g) || []).length;
    arrowLinks.push(...[...visible.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim()).filter((t) => /→$/.test(t)));
  }
  check(`built HTML: no em dashes in copy (${htmlFiles.length} pages)`, dashes === 0, `${dashes}`);
  check('built CSS: no light theme', lightCss === 0, `${lightCss}`);
  check('built HTML: no "→" at the end of link text', arrowLinks.length === 0, arrowLinks.join(' | '));
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
