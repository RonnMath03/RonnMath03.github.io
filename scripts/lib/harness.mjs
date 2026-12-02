// Shared test harness for scripts/check-*.mjs: starts `astro preview` on a port (run `npm run build` first),
// waits for it, records pass/fail lines, and stops the server on exit (Astro 7's launcher re-spawns itself, so the
// server is stopped by port, via lsof).
import { execFileSync, spawn } from 'node:child_process';

export async function startPreview(port) {
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(port)], {
    stdio: ['ignore', 'ignore', 'inherit'],
  });
  const stop = () => {
    try {
      server.kill('SIGKILL');
    } catch {}
    try {
      const pids = execFileSync('lsof', ['-t', `-iTCP:${port}`, '-sTCP:LISTEN']).toString().split(/\s+/).filter(Boolean);
      for (const pid of pids) process.kill(Number(pid), 'SIGKILL');
    } catch {}
  };
  process.on('exit', stop);
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(base)).ok) return { base, stop };
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  stop();
  throw new Error(`Preview server did not start at ${base}`);
}

export function checker(name) {
  let pass = 0;
  let fail = 0;
  const check = (label, ok, detail = '') => {
    if (ok) pass++;
    else fail++;
    console.log(`${ok ? 'ok  ' : 'FAIL'}  ${label}${detail && !ok ? `  (${detail})` : ''}`);
  };
  const done = () => {
    console.log(`\n${name}: ${pass} passed, ${fail} failed`);
    process.exitCode = fail ? 1 : 0;
  };
  return { check, done };
}
