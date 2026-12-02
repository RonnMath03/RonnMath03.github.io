// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// User site on GitHub Pages: served from the domain root, so no `base`.
export default defineConfig({
  site: 'https://ronnmath03.github.io',
  output: 'static',
  // The dev toolbar sits at the bottom centre, on top of the floating nav (SPEC §4 Navigation). Dev only anyway.
  devToolbar: { enabled: false },
  trailingSlash: 'ignore',
  // /work/wizex.html instead of /work/wizex/index.html: GitHub Pages serves both at /work/wizex,
  // but the directory form 301-redirects to a trailing slash. This keeps links, canonical and sitemap identical.
  // inlineStylesheets: each page's CSS is ~6 kB gzipped, so inlining removes the only render-blocking request.
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      // The 404 page must never be indexed.
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
