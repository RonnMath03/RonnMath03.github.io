// node scripts/js-size.mjs — gzipped size of every JS file in dist/_astro (run `npm run build` first).
import { readdir, readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const dir = 'dist/_astro';
let total = 0;
for (const f of (await readdir(dir)).filter((f) => f.endsWith('.js')).sort()) {
  const buf = await readFile(`${dir}/${f}`);
  const gz = gzipSync(buf, { level: 9 }).length;
  total += gz;
  console.log(`${(gz / 1024).toFixed(1).padStart(6)} kB gz  ${(buf.length / 1024).toFixed(1).padStart(6)} kB raw  ${f}`);
}
console.log(`${(total / 1024).toFixed(1).padStart(6)} kB gz  total`);
