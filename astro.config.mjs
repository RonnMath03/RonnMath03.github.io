// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// User site on GitHub Pages: served from the domain root, so no `base`.
export default defineConfig({
  site: 'https://ronnmath03.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
