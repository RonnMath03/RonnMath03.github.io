// node scripts/lighthouse.mjs [path…] — Lighthouse (mobile + desktop) against `astro preview`, using Playwright's Chromium.
// Run `npm run build` first. Reports go to .screenshots/lighthouse/ (gitignored); scores are printed.
// LH_BASE=https://ronnmath03.github.io node scripts/lighthouse.mjs … audits that site instead (no local server).
import { execFileSync, spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const PORT = 4331;
const LIVE = process.env.LH_BASE?.replace(/\/$/, '');
const BASE = LIVE || `http://127.0.0.1:${PORT}`;
const paths = process.argv.slice(2).length ? process.argv.slice(2) : ['/'];
const outDir = '.screenshots/lighthouse';

const server = LIVE ? null : spawn(
  process.execPath,
  ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
  { stdio: ['ignore', 'ignore', 'inherit'] },
);
// Astro's launcher re-spawns itself and exits, so stop whatever listens on the port (see shots.mjs).
const stop = () => {
  if (!server) return;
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
const env = { ...process.env, CHROME_PATH: chromium.executablePath() };

for (const p of paths) {
  for (const form of ['mobile', 'desktop']) {
    const slug = p === '/' ? 'home' : p.replace(/\W+/g, '-').replace(/^-|-$/g, '');
    const out = `${outDir}/${slug}-${form}.json`;
    const args = [
      '--yes',
      'lighthouse@latest',
      BASE + p,
      '--quiet',
      '--output=json',
      `--output-path=${out}`,
      '--chrome-flags=--headless=new --no-sandbox',
      '--only-categories=performance,accessibility,best-practices,seo',
    ];
    if (form === 'desktop') args.push('--preset=desktop');
    execFileSync('npx', args, { env, stdio: ['ignore', 'ignore', 'inherit'] });
    const { categories } = JSON.parse(await readFile(out, 'utf8'));
    const s = Object.fromEntries(Object.entries(categories).map(([k, v]) => [k, Math.round(v.score * 100)]));
    console.log(`${p} ${form}: perf ${s.performance} · a11y ${s.accessibility} · best ${s['best-practices']} · seo ${s.seo}`);
  }
}
stop();
