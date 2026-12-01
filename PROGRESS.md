# PROGRESS.md

Running log for the portfolio build. Newest phase at the top.

---

## Phase 0 — Clean slate & skeleton (overnight run, 2 Dec 2026)

### Status: done on `overnight-build`. Not merged, not pushed (Ron reviews in the morning).

A first overnight attempt had no shell permissions and left the files on disk unverified. This second run
(with `.claude/settings.json` installed) installed, verified, fixed and committed them.

### Done
- **Old site:** tagged `old-site-2024` (annotated, on `2934851` "First Upload") **locally**. Removed index.html, style1/2.css,
  readme.md and the 16 images; history keeps them. CLAUDE.md, SPEC.md, `assets-inbox/` and tooling files stay.
- **Scaffold:** Astro **7.4** (latest stable), TypeScript strict, Tailwind **4.3** via `@tailwindcss/vite`, `output: 'static'`,
  `site: 'https://ronnmath03.github.io'`, no `base`. `package-lock.json` committed (the deploy action needs it).
- **Deploy:** `.github/workflows/deploy.yml`: `actions/checkout@v7` → `withastro/action@v6` (Node 24) → `actions/deploy-pages@v5`,
  on push to `main` + manual dispatch. YAML validated. `public/.nojekyll` present.
- **`public/resume.pdf`** copied from `assets-inbox/resume.pdf` (phone-free copy).
- **Tokens** (`src/styles/tokens.css`): every SPEC §4 colour for both themes, `--sunset`, type scale, 8px spacing, radii, motion tokens.
  Exposed to Tailwind as `bg-surface`, `text-muted`, `border-line`, etc. in `global.css`.
- **Fonts** self-hosted via Fontsource: Geist Variable, Geist Mono Variable, Instrument Serif italic.
- **Theme:** inline `<head>` bootstrap (saved choice → `prefers-color-scheme` → dark), with try/catch around storage. Colour
  transitions are switched on only after the first paint. The toggle cross-fades the sun and moon icons, sets `aria-pressed`, saves the choice
  and updates `theme-color` from the `--bg` token.
- **Layout:** `Base.astro` (SEO meta, canonical, skip link), sticky blurred nav (RMS · Work · Experience · About · Contact · theme ·
  Résumé; on mobile a menu button with `aria-expanded`, Esc closes it and focus goes back to the button), footer per SPEC §6.
- **Placeholder home:** hero copy only (eyebrow, H1 with the sunset accent word, sub, status pill with pulsing dot, CTAs).
  All copy lives in `src/content/site.ts`.
- **Scripts** (all start `astro preview` themselves and stop it):
  - `npm run shots -- --phase N`: 390×844 and 1440×900, dark and light, viewport and full page, plus the mobile menu open, saved to `.screenshots/phase-N/`
  - `node scripts/check-theme.mjs`: smoke test. Checks there's no flash in either `prefers-color-scheme` (theme set before `<body>`), toggle, persistence across reload, `aria-pressed`, `theme-color`, mobile menu open/Esc/focus return. **11/11 pass.**
  - `node scripts/contrast.mjs`: WCAG contrast of the palette in both themes
  - `node scripts/lighthouse.mjs [paths]`: Lighthouse mobile + desktop using Playwright's Chromium

### Verification
- `npm run build` ✓ · `npx astro check` ✓ (0 errors, 0 warnings, 0 hints)
- Screenshots in `.screenshots/phase-0/` reviewed. Fixed: on mobile the status pill wrapped mid-phrase ("· available now" on its own line).
  It now stacks as two clean lines inside a card-shaped pill, with the second line muted.
- **Lighthouse (home, preview build):** mobile: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100.
  Desktop: 100 · 100 · 100 · 100.
- Home JS: only small inline module scripts (theme toggle, menu). No external JS bundle.

### Decisions made overnight
- **Astro 7 instead of 5:** CLAUDE.md asks for latest stable, which is 7.4.14. **TypeScript 6** (not 7) because `@astrojs/check` 0.9 only supports TS ≤ 6.
- **Light-theme amber darkened** from SPEC's `#B8691F` to `#985616`. The original was 3.6:1 on `--bg`, which fails AA for the amber metric
  numbers. The new value is 5.0:1 on `--bg` and ≥ 4.6:1 on every surface. All other tokens pass AA unchanged (see `node scripts/contrast.mjs`).
- **Preview server cleanup:** Astro 7's launcher re-spawns itself into a separate process, so killing the spawned process left a preview
  server running. The scripts now stop whatever is listening on their port (via `lsof`).
- Emil Kowalski's skills are already in `.claude/skills/`, so `npx skills add` was skipped.
- Ron's move of `claude-settings.json` → `.claude/settings.json` was committed as its own tooling commit.
- Theme bootstrap defaults to dark when there's no saved choice and no `prefers-color-scheme: light`.
- GSAP and Lenis aren't installed yet; Phases 2 and 3 add them.

### TODO(Ron)
- **Push the tag:** `git push origin old-site-2024` (overnight rules forbid pushing).
- Review `overnight-build`, then merge into `main` and push. That triggers the first deploy. If it fails on Pages permissions, check
  Settings → Pages → Source = GitHub Actions.
- Approve or revert the light-theme amber change above.

### Next
- Phase 1: all content, static (SPEC §10).

---

PHASE 0: DONE — Astro 7 + Tailwind 4 skeleton, tokens, fonts, no-flash theme toggle, nav/footer, placeholder home, deploy workflow, shots/Lighthouse scripts; build, check and Lighthouse 100s pass (tag old-site-2024 created locally, not pushed)
