# PROGRESS.md

Current state of the portfolio. The full build log (Phases 0–6, launch) is in git history: `git log -p -- PROGRESS.md`.

## Live
- **https://ronnmath03.github.io**, launched 2 Dec 2026. Deployed by GitHub Actions on every push to `main`.
- The old site is tagged `old-site-2024`.
- Pages: `/`, `/work/wizex`, `/work/kids-mart` (under construction), `/work/domain-adaptation`, custom `/404`, `/resume.pdf` (phone-free).

## What's built
- **Look:** "sunset over the sea", dark only (SPEC §4). Archivo + Literata; Geist Mono only for the lower sections' mono dates, tags and labels.
- **Home:** sunset hero with the waveform-as-sea canvas and scroll sunset; Signal → Value (GSAP, pinned on desktop, not on phones); About, Experience, Work, Publications, Skills, Contact; floating liquid-glass bottom nav; shoreline dividers and background bands.
- **Case studies:** WizeX (two-sides steps, campaign video, phone frames), Kids Mart (build tracker, goals until results exist), Domain Adaptation (results chart and table, t-SNE compare slider).
- **Motion:** only the hero, Signal → Value, the card/entry rise-in and the case-study result count-ups move on their own. Reduced motion shows final states.
- **SEO:** sitemap, robots.txt, canonical URLs, OG image, favicons, web manifest; `/404` is noindex.

## Latest numbers
- **Lighthouse (live site, 2 Dec):** `/`, `/work/wizex`, `/work/kids-mart`, `/work/domain-adaptation`: 100 · 100 · 100 · 100 on mobile and desktop. Run `LH_BASE=https://ronnmath03.github.io node scripts/lighthouse.mjs` to re-check.
- **Home JS:** 55.0 kB gzipped (44.9 kB is the lazy GSAP chunk), budget ~120 kB.
- **Checks at launch:** nav 16/16, hero 38/38, motion 42/42, case 37/37, launch 106/106, `scripts/contrast.mjs` 51/51.
- **Build:** `dist/` 4.1 MB after the 2 Dec cleanup.

## Open items (SPEC §10)
- Set `wizex.productLive = true` in `site.ts` once chat.bigbytes.org is live; the case study then links the product.
- Update the Kids Mart stages and results when purchasing goes live. Stage 2 (RAG assistant) stays "planned" until it exists.

## TODO(Ron)
- `kidsMart.results` in `src/content/site.ts` is `TODO(Ron)`: fill it after go-live. The page switches from goals to results by itself.
- Optional: check the OG preview in LinkedIn's Post Inspector once caches refresh, and submit `https://ronnmath03.github.io/sitemap-index.xml` in Google Search Console.
- Delete the remote `overnight-build` branch (`git push origin --delete overnight-build`); the local one is gone.

## How to change things
- Branch from up-to-date `main`, follow CLAUDE.md "Verification", show Ron, and merge and push only with his OK (pushing `main` deploys).
- Copy and data live only in `src/content/site.ts`. Raw files go in `assets-inbox/` (local, untracked) and are optimised into `src/assets/` or `public/`.
- Keep this page short and current.
