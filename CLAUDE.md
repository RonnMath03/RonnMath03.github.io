# CLAUDE.md: ronnmath03.github.io

Personal portfolio of **Ronn Mathew Sino**. Static site, hosted free on GitHub Pages at
https://ronnmath03.github.io. Full product spec, all site copy and the build phases live in
**SPEC.md**. Read it before starting any phase. This file holds the rules that apply to every session.

## Goal
Impress recruiters and hiring managers for roles at the **intersection of tech and business**:
tech consulting, data, AI & automation, process mining / process intelligence (e.g. Celonis solution and technology consultant roles).
Positioning: *"Tech that works for the business."* Business outcomes lead; technical depth backs them up.
The look is final (2 Dec): **a sunset over the sea, dark only**. The hero's waves are both the audio waveform and the sea, and they flow into the Signal → Value process. Bold in the hero, quiet and well set everywhere else. **SPEC.md §4 and §5 describe it exactly and override anything older, including the current code.**

## Stack (do not change without asking)
- **Astro** (latest stable) with TypeScript, static output only (`output: 'static'`)
- **Tailwind CSS** (latest, v4 via the Vite plugin) + CSS custom properties for design tokens
- **GSAP** with ScrollTrigger (free in the public `gsap` package), only on the home page (hero scroll scrub and Signal → Value)
- No smooth-scroll library (Lenis removed in Phase 3)
- Two fonts, self-hosted via **Fontsource**: **Archivo** (variable, width axis) for the name, headings, nav and buttons; **Literata** (static 400, 400 italic, 600 + the ₹ subset) for body text
- `simple-icons` for the official LinkedIn and GitHub marks
- No React/Vue unless a component genuinely needs it; prefer `.astro` components + small vanilla TS modules
- No paid services, no server, no database, no API keys. Everything must run on GitHub Pages for free.

## Commands
- `npm install` · `npm run dev` · `npm run build` · `npm run preview`
- `npx astro check` (types) must pass before every commit that touches code
- `npm run shots`: Playwright script that saves screenshots (see Verification)

## Project layout
```
src/
  content/site.ts        # ALL copy and data (single source of truth). Components never hard-code copy.
  components/            # Hero, SignalToValue, Experience, ProjectCard, CaseStudyHeader, ThemeToggle...
  layouts/Base.astro     # <head>, SEO, theme bootstrap, nav, footer
  pages/index.astro
  pages/work/[slug].astro  # case studies: wizex, kids-mart, domain-adaptation
  scripts/               # animation modules (hero-waveform.ts, signal-to-value.ts, reveals.ts, smooth-scroll.ts)
  styles/tokens.css      # colour, type, spacing, motion tokens
public/                  # resume.pdf, favicons, og image, optimised images
assets-inbox/            # raw files Ron drops in. Optimise → move into src/assets or public. Never ship raw.
.screenshots/phase-N/    # verification screenshots (gitignored)
PROGRESS.md              # running log: what's done, what's next, open questions for Ron
```

## Deployment
- Deployed by GitHub Actions using the official Astro action (`withastro/action`) + `actions/deploy-pages`,
  triggered on push to `main`. Repo is a *user site*, so `site: 'https://ronnmath03.github.io'` and **no `base`**.
- Add an empty `public/.nojekyll`.
- **Settings → Pages → Source** is already set to **GitHub Actions** (done by Ron). If a deploy fails for permissions, say so in PROGRESS.md; don't try to work around it.

## Content rules (important)
- Use **only** facts and numbers written in SPEC.md or in `assets-inbox/`. Never invent metrics, clients, quotes, testimonials, dates or links.
- If something is missing, leave a clearly marked placeholder (`TODO(Ron): …`) in `site.ts`, list it in PROGRESS.md, and keep the UI looking intentional (hide the element rather than show broken UI).
- The ICTEST 2026 paper is a **literature review**. Never imply it published the experimental results. It's the only paper listed; never list or link the Sustania paper and never quote a Sustania accuracy figure.
- **WizeX naming:** employer is **BigBytes LLP**; title **"Operations Head, WizeX"**; brand spelled **WizeX**; products always lowercase: **wizechat** (main), **wizeflow**, **salescamp**. Link **bigbytes.org**; never link **wizex.tech**.
- **Ron project-managed wizechat; he did not code it.** Use "project-managed", "led", "delegated", "designed automations", never "built" or "developed" for wizechat.
- Clients (~20 onboarded, 16 active) and ₹11.7 lakh ARR are **across WizeX** (wizechat and wizeflow), not wizechat alone. The 82% figure is **one ROI case** used in the sales pitch, never "each client saved".
- **salescamp** is always a pilot that didn't fully work out (~10 demos, 2–3 paid conversions), never a success story. It was only piloted in-house, to win customers for wizechat and wizeflow; it was never sold to outside clients and earned no revenue of its own. Use the resume wording ("trained callers with scripts and a progress-tracking web app"), never "I trained callers" (Ron was part of the team), and never attribute clients or ARR to salescamp or say it served "our customers".
- Internal expense/accounts automation used **Google Apps Script and Gemini**. Never say Claude.
- AI tools (Claude Code, Antigravity, Gemini) appear in Skills, not as the way Ron does everything. Don't call the site or Ron's work "AI-first".
- Kids Mart: never name the ERP vendor. Stage 2 (RAG assistant) is always labelled **planned** until it exists.
- Voice Scam Shield: Ron built the **backend**; Roshan Sherry built the frontend. Never imply Ron built all of it.
- Never publish a phone number: not on the site and not in the résumé PDF (the provided `resume.pdf` is already phone-free). Contact = email, LinkedIn, GitHub only.
- No headshot / no photos of Ron.
- Tone: confident, concrete, plain English. Numbers first. No buzzword soup, no emoji in copy.
- **No em dashes (—) anywhere in site copy.** Use a colon, comma, full stop or parentheses. Unspaced en dashes only in ranges ("2024–2025").
- No "→" at the end of links or buttons, no " · " between items, no ALL-CAPS or letter-spaced labels (the construction tape is the one exception).
- First names visible in the provided wizechat assets ("Rimsha" in the campaign video, "Shwetha" in the simulator) are WizeX employees used as test contacts; Ron approved keeping them (2 Dec).

## Design rules
- Follow SPEC.md §4 exactly: sky/water/lagoon palette, Archivo + Literata, the sunset hero, the shoreline divider, square-cornered hero buttons, and the floating liquid-glass bottom nav (no top bar). No status dots, eyebrows, numbered section labels, gradient text, glows or hover lifts in new work.
- **Experience and the sections below keep their existing (Phase 1–5) design**, as Ron asked: their pills become squircles and their colours move to the final palette. The only other changes are the ones in SPEC.md §4 "Length and navigation pass" (shorter copy with "More" toggles, Hackathons folded into Other projects, no desktop sidebar, side-by-side work cards on desktop). Don't redesign them beyond that.
- **Phones first for length:** recruiters read on phones. Every key number stays visible; supporting detail goes behind a native `<details>` "More" toggle, closed by default. Report page and section heights at 390×844 after any change to the lower sections.
- **Navigation** is the floating bottom nav only (no top bar, no sidebar), with items in page order and the "R" home mark first.
- **Dark only.** No light theme, no theme toggle, no `prefers-color-scheme` switching. Set `color-scheme: dark`.
- Palette tokens are in SPEC.md §4. Only use tokens, never raw hex in components. Blends (horizon glow, water → lagoon) are computed in OKLCH with the stops given in §4.
- Generous whitespace, strong type hierarchy, max text width ~68ch, 8px spacing grid. Square corners except images and device frames (6px).
- Must look excellent at **390px (phone) and 1440px (desktop)**. Many recruiters open links on phones.

## Motion rules
- Motion follows SPEC.md §5 ("moves like water"): the hero (arrival, idle waves and glints, drifting foam, scroll sunset) and the Signal → Value sequence are the only things that move on their own. Everything else is static unless it answers the visitor (menu, buttons, copy, slider, video, the two-sides steps). No section reveals, hover lifts or magnetic buttons, and no count-ups except the case-study result figures (SPEC.md §5.3). The one reveal allowed is the card and entry rise-in with a slight overshoot (SPEC.md §4 "Final polish").
- Animate only `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset` and canvas drawing. Never animate layout properties.
- UI transitions 150–300 ms; reveals 500–900 ms; use custom ease-out curves (e.g. `cubic-bezier(0.22, 1, 0.36, 1)`), never linear for UI.
- Nothing should block reading.
- **`prefers-reduced-motion: reduce`** → no pinning, no scrubbed animation; show final states, keep the waveform static.
- Use `gsap.matchMedia()` for breakpoints and reduced motion; clean up ScrollTriggers on page transitions.
- Canvas animations: cap DPR at 2, pause when off-screen (IntersectionObserver) or tab hidden, keep 60 fps on a mid-range phone.
- If the `emilkowalski/skills` skills are installed in `.claude/skills/`, use **Animate** when building animations and **Review Animations** + **Animation Performance** before finishing a phase.

## Quality bar (every phase)
- Lighthouse targets: Performance ≥ 90 (mobile), Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- JS shipped on the home page ≤ ~120 KB gzipped. Images as AVIF/WebP via `astro:assets`, with width/height set.
- Semantic HTML, visible focus states, keyboard-navigable, alt text on every image, colour contrast AA everywhere.

## Verification (end of every phase, do not skip)
1. `npm run build` and `npx astro check` pass.
2. Run `npm run shots`: Playwright screenshots of every page at 390×844 and 1440×900 → `.screenshots/phase-N/` (gitignored). Look at them yourself and fix anything broken, overlapping or ugly before committing.
   Then start `npm run dev` and tell Ron the URL (http://localhost:4321) so he can review in his own browser.
3. Run Lighthouse if a Chromium is available; record scores in PROGRESS.md.
4. Update PROGRESS.md: done / next / `TODO(Ron)` items / questions.

## Git workflow
- Claude Code runs locally on Ron's Mac (`~/…/RonnMath03.github.io`). Pushing to `main` deploys the live site.
- Each phase starts on a new branch `phase-N-<name>` from up-to-date `main`.
- Small, logical commits with clear messages (`feat(hero): waveform reacts to cursor`).
- At the end of a phase: verify, summarise, and **wait for Ron's OK**. Only then merge into `main` (fast-forward or merge commit) and `git push`.
- Never force-push `main`. Never delete history. Never push to `main` without Ron's OK.
- Stop at the end of the phase you were asked to do. Don't start the next phase unless told to.

## Overnight mode (unattended runs)
When the prompt says you are running in **overnight mode** (started by `./overnight.sh`), these rules override the interactive ones above:
- Ron is asleep. **Never ask questions** and never wait for an OK. Make the most reasonable choice and record it under "Decisions made overnight" in PROGRESS.md.
- Work only on the branch **`overnight-build`** (create it from `main` if it doesn't exist, otherwise check it out and continue). Never commit to `main`, never merge, never push, never push tags. Ron reviews and merges in the morning.
- Don't start long-running servers like `npm run dev` (they're killed when the session ends). For screenshots, `npm run shots` must start `astro preview` itself and stop it when done.
- If something needs Ron (a missing asset, a denied command, a fact not in SPEC.md), leave a `TODO(Ron)`, note it in PROGRESS.md and carry on with the rest. If a command is denied, use an allowed alternative; don't retry the same thing.
- Do exactly the phase named in the prompt. Finish with the Verification steps (skip "tell Ron the URL"), commit, then add one line to PROGRESS.md (`PHASE N: DONE: <summary>` or `PHASE N: INCOMPLETE: <reason>`) and commit that too. The script reads this line to decide what to run next.
