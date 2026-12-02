# PROGRESS.md

Running log for the portfolio build. Newest phase at the top.

---

## Launch (2 Dec 2026)

### Status: live at https://ronnmath03.github.io

### Merge and deploy
- `overnight-build` merged into `main` with a merge commit: **`0d96516`** "Merge overnight-build: Phases 0–6, sunset over the sea" (63 commits; no force-push).
- Checked on `main` before pushing: `npm run build` ✓; `npx astro check` 0 errors, 0 warnings; nav 16/16, hero 38/38, motion 42/42, case 37/37, launch 106/106; `scripts/contrast.mjs` 51/51.
- Pushed `main` and the `old-site-2024` tag (on the old site's last commit, `2934851`).
- GitHub Actions "Deploy to GitHub Pages", run **46915081160**: success (build 21s, deploy 10s).

### Live checks (https://ronnmath03.github.io)
- **Pages:** `/`, `/work/wizex`, `/work/kids-mart`, `/work/domain-adaptation` return 200 with the new titles; an unknown path returns the custom 404 with status 404. `robots.txt`, `sitemap-index.xml` and `site.webmanifest` are served.
- **In Chromium at 390×844 and 1440×900:**
  - both fonts load, the hero canvas draws
  - Signal → Value pins on desktop and doesn't on the phone
  - the six-item nav is present
  - no console errors, no broken images, no horizontal overflow
- **Résumé:** `/resume.pdf` is 200 `application/pdf`, one page, byte-identical to `public/resume.pdf`. Its text has no phone number; the contact line is email, Kochi, LinkedIn, GitHub and the site.
- **OG image and favicons:** `og.png`, `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` are served and byte-identical to `public/`.
- **Campaign video:** served (200 `video/mp4`, same size as local) and plays in real Chrome. Playwright's bundled Chromium aborts it because it lacks H.264; that's not a site problem.
- **Lighthouse on the live site** (new `LH_BASE=https://ronnmath03.github.io node scripts/lighthouse.mjs …`): `/`, `/work/wizex`, `/work/kids-mart` and `/work/domain-adaptation` all 100 · 100 · 100 · 100 on mobile and desktop. (Locally `/404` scores SEO 63 because of its intentional `noindex`.)
- Nothing differed from local.

### After launch (2 Dec 2026)
- Removed "Available now" everywhere (Ron): the hero facts list is now Based in and Previously, and the phone line reads "Based in Kochi, Kerala." Checked at 1440×900 and 1280×720 (facts on column 10, icons on the shared right edge, no odd gap; at 1440 the shorter facts column leaves 22px more sea under the waves) and at 390×844 and 360×780 (still fits 24px above the nav). All suites pass.

### Open items (SPEC §10)
- Set `wizex.productLive = true` once chat.bigbytes.org is live; the case study then links the product.
- Update the Kids Mart stages and results when purchasing goes live. Stage 2 stays "planned" until it exists.
- Optional: check the OG preview in LinkedIn's Post Inspector once caches refresh.
- Changes after launch: work on a branch from up-to-date `main`, follow CLAUDE.md "Verification", show Ron, and merge and push only with his OK.

---

## Phase 6, step 5: final polish (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec); launched (see Launch above).

### Done (SPEC §4 "Final polish")
1. **Card and entry rise-in** (`src/scripts/reveal.ts`, the one reveal allowed):
   - **What moves:** the 3 selected-work cards, 4 Other projects, 3 Experience jobs, the Education and Leadership boxes and the Publications entry (`data-reveal`, 13 items). Nothing else.
   - **How:** each rises 16px and fades in once at 15% in view, 650ms `cubic-bezier(0.34, 1.4, 0.64, 1)` (new token `--ease-overshoot`). Items entering together stagger by 70ms. Afterwards the inline transition is removed, so hover and press keep their own.
   - **Safe by default:** the start state only exists behind `html.reveal-on`, added by an inline `<head>` script before first paint. It's never added without JS, under reduced motion, or on a deep link (`#work`). Items already in view show at once.
   - **Touch press:** on touch screens (hover: none, pointer: coarse), cards and entries with a link (`data-press`) scale to 0.985 while pressed (120ms, the same overshoot on release). A `touchstart` listener makes `:active` work on iOS. The desktop hover lift is unchanged.
2. **Contact and the footer are one final screen:**
   - **Contact:** on `--sky`; top padding 48px on phones and 80px on desktop; heading 40px on phones; LinkedIn, GitHub and Résumé in one row from 375px (they wrap only at 360); "Open in mail app" beside the copy button where it fits (desktop).
   - **Footer:** glow strip 24px, compact block, bottom padding = nav offset + nav height + 16px, so the text clears the nav. (SPEC says "nav height + 16px + safe area"; that alone would leave the text under the nav, which floats 24px up.)
   - The copy toast now sits above the nav (it was behind it).
3. **Construction tape:** on the home card it's inside the photo's frame (clipped), 130% of the photo's width, centred and rotated about its middle, across the lower third: it runs off both edges at 390 and 1440. The case page uses the full-width variant under the title (not on a photo), so it's unchanged.
4. **Background bands:**
   - New token `--lagoon-deep: #092424`. Contrast: text 13.3:1, muted 8.0:1, teal 6.5:1; the nav over it passes too.
   - **Home bands:** Signal → Value `--lagoon`, About deep, Experience `--lagoon`, Work deep, Publications + Skills `--lagoon`, Contact + footer `--sky`. Each band holds its own page container.
   - **Edges:** where a shoreline sits on a boundary, its background blends the two tones under the sand (new `from`/`to` props, OKLCH, 12–28px). About → Experience blends over 64px in OKLCH. The footer's foam line blends lagoon → sky on case pages and is all sky on the home page.
   - Case-study pages: no bands. Their sections are short and already divided by headings and one shoreline, so alternating didn't read better.

### Contact + footer heights (scrolled to the bottom; everything visible, footer text 16px clear of the nav)
| Size | Contact | Footer | Total | Screen |
|---|---:|---:|---:|---:|
| 390×844 | 472 | 236 | 708 | 844 |
| 360×780 | 553 | 236 | 789 | 780 (only Contact's top padding falls off) |
| 1440×900 | 441 | 190 | 631 | 900 |

### Verification
- All suites pass: `check-nav` **16/16** (+ Contact/footer fit at 3 sizes), `check-hero` **38/38**, `check-motion` **42/42** (+ the reveal: 13 items, hidden below the fold, 650ms overshoot, settles; never hidden with reduced motion, a deep link or no JS; the tape across the photo), `check-case` **37/37**, `check-launch` **106/106**.
- `scripts/contrast.mjs` **51/51** (adds `--lagoon-deep` and muted on sky). `npx astro check` 0 errors.
- Lighthouse `/`, `/work/kids-mart`, `/work/wizex`: 100 · 100 · 100 · 100 on mobile and desktop.
- Screenshots:
  - `.screenshots/phase-6-polish/` (every page at both sizes)
  - `.screenshots/phase-6/polish-end-{390x844,360x780,1440x900}.png` (the final screen)
  - `polish-tape-{390,1440}.png`, `polish-band-{about,experience,work}-{390,1440}.png`

---

## Phase 6, step 4 + salescamp wording and count-up (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec); final polish followed.

### Done
- **salescamp wording** (CLAUDE.md, SPEC §7.2, Ron's message):
  - Signal → Value footnote "Client and revenue figures are across WizeX."
  - WizeX bullet "Across WizeX: 16 active clients, ₹11.7 lakh ARR."
  - The "More" line and the /work/wizex block say "run in-house to win customers for wizechat and wizeflow: trained callers with scripts…"; the lesson has no "for our customers".
  - Products row "wizechat (main), wizeflow, salescamp (in-house pilot)".
  - A grep finds no "three products", "I trained" or "our customers" left.
  - Ron's message is newer than SPEC for the footnote and bullet: SPEC still says "(wizechat and wizeflow)", and his shorter wording is used.
- **Count-up (§5.3)**, case-study result figures only:
  - final values in the HTML; figures only drop to their start values while fully off screen
  - counts once at ≥60% in view, 800ms, cubic-bezier(0.22, 1, 0.36, 1), exact final formatting
  - aria-hidden digits plus a visually hidden final value (Domain Adaptation's now reads "53.9% to 65.5%")
  - reduced motion shows final values; none on the home page
  - Verified in the browser (`.overnight/count.mjs`).
- **OG image and favicons:**
  - `scripts/make-icons.mjs` rewritten for the new look: the OG image is a sunset scene with the name in Archivo and the lede in Literata.
  - `public/favicon.svg` is the nav's "R" (Archivo 800/125%, outlined with fontTools so it needs no font) on `--sky`; the PNG/ICO icons are re-rendered.
  - Manifest colours and the OG alt text are updated.
  - SPEC §8 still says "Literata R"; the newer Navigation section says to use the nav's R, which is what's used.
- **Tests:**
  - new `scripts/lib/harness.mjs`
  - `check-nav.mjs` replaces `check-theme.mjs` (the light theme is gone): **13/13**
  - `check-case.mjs` sticky expectation fixed (no top bar)
  - `check-launch.mjs` still 103/103

### Tests (all suites pass)
- `scripts/lib/harness.mjs`: shared preview server + pass/fail helper.
- `check-nav.mjs` (new, replaces `check-theme.mjs`): **13/13**. It covers:
  - page order with the R first
  - the lens follows the sections and sits centred on the active item
  - skip link first in the tab order
  - case pages: R → `/` labelled "Home", no lens
  - copy email + "Copied" toast
- `check-hero.mjs` (rewritten): **38/38**. It covers:
  - one screen and ≥ 24px clearance at 7 sizes
  - shared edges, columns and the sun on its column line at 1440/1280/1190; container at x = 80
  - DPR ≤ 2; the canvas draws, animates and responds to the pointer
  - the sun sinks and the glow dims on scroll; the canvas pauses off-screen
  - reduced motion static
- `check-motion.mjs` (rewritten): **34/34**. It covers:
  - Signal → Value: 120vh pin; wave drawn by scroll; steps and the feedback curve hidden until reached (no round-cap dot); figures not counted; slow travelling dots that pause off-screen
  - phone: no pin, the line starts below the heading, draws with scroll, and the curve draws at step 5
  - GSAP only on the home page, not at all under reduced motion
  - Skills highlight (desktop) and tabs with keyboard (phone)
  - tape marquee + pause
  - no count-ups and no reveals on the home page
- `check-case.mjs`: **37/37** (the sticky expectation updated for no top bar).
- `check-launch.mjs`: **106/106**, adding: no em dash in built HTML (5 pages), no light-theme CSS, no "→" at the end of link text.
- `npm run shots` is dark only now (the light pass and the old mobile-menu shot are removed).

### Final review
- Screenshots: `.screenshots/phase-6-final/`, every page at 390×844 and 1440×900 (viewport, full page with reduced motion, and viewport-height slices). Reviewed.
- Lighthouse, mobile and desktop: `/`, `/work/wizex`, `/work/kids-mart`, `/work/domain-adaptation` all 100 · 100 · 100 · 100. `/404` is 100 · 100 · 100 · 63; the 63 is only the intentional `noindex`.
- `scripts/contrast.mjs` 43/43. Home JS 55 kB gzipped (44.9 kB of it is the lazy GSAP chunk). `npx astro check` 0 errors.

### Next
- Ron's OK, then merge `overnight-build` into `main` and push (that deploys). Also still open: push the `old-site-2024` tag.

---

## Phase 6, step 3: footer bookend and case-study pages (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec).

### Done
- **Footer bookend** (every page):
  - the shoreline's foam line on `--lagoon` (`Shoreline variant="line"`, no sand, so it never doubles up with the break above Contact on one screen)
  - a 40px horizon strip (the hero's glow blend in OKLCH, mirrored: coral at the top, fading up into the sky)
  - the footer text on `--sky`, with the §6 copy "© 2026 Ronn Mathew Sino. Built with Astro, hosted on GitHub Pages." and links (Email, LinkedIn, GitHub, Source)
- **Case-study pages** (`/work/wizex`, `/work/kids-mart`, `/work/domain-adaptation`):
  - A short full-bleed header band on `--sky` with the back link, kicker, logos (WizeX) and the case study's name in Archivo 800/120%, then a 24px horizon glow strip. The lede, the Kids Mart tape and the summary card follow on `--lagoon`.
  - Moved onto the shared 1280px page container (they were the last 1120px exception).
  - Squircles: the WizeX logo chip, the salescamp "Pilot" label and the compare-slider tags. The 6px progress bar gets a 2px radius (a thin bar, not a pill). Step markers, the play button and the slider knob stay round: they're circles, not pills.
  - Final palette: `--raised` for `--surface`, `--lagoon` for `--bg` in BuildTracker, ResultsChart, ResultsTable and WizexBody.
  - **Bottom nav:** the "R" links to `/` (label "Home"); no lens (no in-page sections to track).
  - One shoreline break each, edge to edge: before Results (WizeX, Domain Adaptation) and before "What success looks like" (Kids Mart).
- **Removed what §4 bans:**
  - the gradient accent words in three case headings and the 404 heading ("No signal here.")
  - the `Accent` component, `splitAccent()` and the `.accent` CSS, deleted
  - the hover lift on the previous / next case links (the border tint and arrow nudge stay)
  - The home selected-work card keeps its subtle hover, as Ron asked in 2b.
- **No em dashes:** a scan of all built HTML finds 0; also 0 `background-clip: text` and 0 light-theme selectors.

### Heights (normal motion)
| Page | 390×844 before | after | screens | 1440×900 before | after | screens |
|---|---:|---:|---:|---:|---:|---:|
| /work/wizex | 8,771 | 9,173 | 10.9 | 8,016 | 8,405 | 9.3 |
| /work/kids-mart | 4,988 | 5,253 | 6.2 | 4,622 | 5,022 | 5.6 |
| /work/domain-adaptation | 5,456 | 5,770 | 6.8 | 4,980 | 5,203 | 5.8 |

All three are under 12 screens on a phone. The longest part by far is WizeX's "The product" section (4,595px on a phone: two-sides, list menus, flow builder, campaign video), then the header with the summary card (963px). Nothing was cut.
The shared footer grew by ~70px (shoreline line + strip), so the home page is ~70px taller too.

### Verification
- `npx astro check` 0 errors; `npm run build` ✓; Lighthouse: all three case pages 100 · 100 · 100 · 100 on mobile and desktop.
- Full-page screenshots: `.screenshots/phase-6/case-{before,after}-{wizex,kids-mart,domain-adaptation}-{390,1440}.png`.

---

## Phase 6, step 2d: Education as its own block (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec).

### Done (SPEC §4 "Education as its own block")
- Education is out of the timeline (jobs only: WizeX, IIT Mandi, TripAmigo). Its data moved to `experience.education` in `site.ts`.
- Under the timeline there are two boxes in the existing dashed Leadership style, each with its small mono heading: **Education** first, then **Leadership**.
  - Two equal columns from 1024px; stacked below that, Education on top.
- Education box: degree (Archivo 700), school (Literata, muted), dates (mono), then the one line "CGPA 8.34. MeitY IndiaAI Fellowship (₹1,00,000) for final-year research." No "More", no tags.
- **Phones:** stacking the boxes first added 48px (box padding, heading, gap). Tightened phone-only spacing (gap between the boxes 16px, 40px above them, slightly smaller gaps inside) so the phone page doesn't grow.

### Heights (normal motion, every "More" closed)
| | 390×844 after 2c | after 2d | 360×780 after 2c | after 2d | 1440×900 after 2c | after 2d |
|---|---:|---:|---:|---:|---:|---:|
| **Page** | 9,675 | 9,668 | 9,925 | 9,918 | 9,150 | 9,101 |
| Experience | 1,670 | 1,662 | 1,744 | 1,737 | 1,188 | 1,139 |

### Verification
- `npx astro check` 0 errors; `npm run build` ✓.
- Screenshots: `.screenshots/phase-6/r3-{390,1440}-{experience,blocks}.png`; full page `len-2d-{390x844,360x780,1440x900}-full.png`.

---

## Phase 6, step 2c: length pass, round 2 (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec): length is fine, don't cut further.

### Done (SPEC §4 "Length pass, round 2", exactly)
- **About:** the new three-paragraph copy ("say why, not what"); the facts row is unchanged. This applies at every size.
- **Experience:**
  - WizeX shows two bullets (SPEC's copy). The Apps Script and Gemini line moved into its "More", before the wizeflow and salescamp lines.
  - KMA moved out of Experience, which now has WizeX, IIT Mandi, TripAmigo and Education.
- **Leadership:** three one-line entries ("Role, organisation: clause."), dates in mono on the right. On phones the dates sit under the clause. (I tried them inline after the clause; it measured taller, so I reverted it.)
- **Skills:**
  - **Below 768px:** Build and Run are two tabs, a squircle segmented control with the active tab filled `--raised` and `--text`.
    - Real tab semantics: `tablist`, `tab`, `aria-selected`, `aria-controls`, `tabpanel`, `aria-labelledby`.
    - Roving tabindex; arrow keys, Home and End move and select. Build is selected first.
    - Switching is instant, with a 150ms opacity fade. Both panels stay in the HTML.
    - The roles are added by script only while the phone layout applies; without JS, phones show both columns.
    - The panel's own Build/Run heading stays for screen readers but isn't shown (the tab names it).
    - Verified: ArrowRight selects and focuses Run, Home goes back to Build, and at 1024px the tablist is hidden with no tab roles.
  - **Tablet and desktop:** unchanged, two columns, and the Build ↔ Run highlight still works.
  - "Events & community" is removed from Run on every size.
  - **Learning:** on phones, two plain lines with no box.
- The "07 Contact" label stays removed, as Ron confirmed.

### Heights (normal motion, every "More" closed; desktop includes the 120vh pin)
| Section | 390×844 original | after 2b | after 2c | 360×780 original | after 2b | after 2c | 1440×900 original | after 2b | after 2c |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Page** | 13,071 | 10,878 | 9,675 | 13,685 | 11,287 | 9,925 | 11,819 | 9,587 | 9,150 |
| hero | 844 | 844 | 844 | 780 | 780 | 780 | 900 | 900 | 900 |
| signal-to-value | 1,113 | 1,113 | 1,113 | 1,160 | 1,160 | 1,160 | 900 | 900 | 900 |
| about | 1,068 | 1,068 | 723 | 1,127 | 1,127 | 752 | 560 | 560 | 387 |
| experience | 2,910 | 1,955 | 1,670 | 3,189 | 2,106 | 1,744 | 1,920 | 1,453 | 1,188 |
| work | 3,036 | 2,542 | 2,542 | 3,156 | 2,629 | 2,629 | 3,087 | 2,090 | 2,090 |
| publications | 294 | 294 | 294 | 294 | 294 | 294 | 204 | 204 | 204 |
| skills | 1,423 | 1,423 | 850 | 1,523 | 1,523 | 898 | 717 | 587 | 587 |
| contact | 805 | 674 | 674 | 834 | 703 | 703 | 847 | 630 | 630 |
| footer | 247 | 247 | 247 | 247 | 247 | 247 | 193 | 193 | 193 |
| hackathons | 516 | gone | gone | 561 | gone | gone | 293 | gone | gone |

### Verification
- `npx astro check` 0 errors; `npm run build` ✓.
- Screenshots:
  - full page: `.screenshots/phase-6/len-2c-{390x844,360x780,1440x900}-full.png` (and `len-2b-*` / `len-before-*` for comparison)
  - crops: `r2-390-{about,experience,leadership,skills,skills-run}.png`, `r2-1440-{about,experience,leadership,skills}.png`

### Note
- The phone page is **9,675px at 390×844**, still ~375px over SPEC's ~9,300 target. Measured savings vs SPEC's estimates:
  - About −345 (estimate −450)
  - Experience −285 (estimate −450): the WizeX entry still wraps to 407px at 342px wide
  - Skills −573 (estimate −650): the Build panel is the longer of the two
- SPEC says "nothing else", so I stopped there. The remaining tall sections on the phone are Work (2,542px) and Signal → Value (1,113px).

---

## Phase 6, step 2b: length and navigation pass (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec); phone length continued in 2c.

### Done (SPEC §4 "Length and navigation pass", points 1–4)
- **Nav in page order with the home mark:**
  - Items: R, About, Experience, Work, Contact (+ Résumé on desktop).
  - The "R" (Archivo 800, 125%, 44px square, `aria-label="Back to top"`) links to `#hero`. The lens sits on it over the hero and Signal → Value.
  - On other pages it links to `/` (label "Home") and replaces the old "Home" text item.
  - Verified at 390, 360 and 1440: the lens is on the R at the top and in Signal → Value, then About, Experience, Work, Work (Publications), Work (Skills), Contact.
- **Experience:**
  - SPEC's short copy, in SPEC's order (WizeX, IIT Mandi, TripAmigo, KMA, Education).
  - No "Products:" line, no tools line, no TripAmigo note.
  - Tags trimmed to one row on desktop (WizeX and IIT to 5) and hidden on phones.
  - Leadership unchanged.
- **"More" toggles** (`More.astro`):
  - Native `<details>`/`<summary>`, closed by default. The summary is a squircle link button, "More" / "Less", with screen-reader context ("More about Voice Scam Shield").
  - It sits in the same row as the entry's link buttons; open, it takes a full row below. The content fades in (opacity, 200ms); no height animation.
  - Contents exactly as SPEC lists: WizeX (3 items), IIT Mandi, TripAmigo, Voice Scam Shield (+ tags), FoodFit (SDG 12 line + tags), TripAmigo website and Sustania (tags only, so on phones only). KMA and Education have none.
  - On phones each entry's tags move inside its "More"; on desktop they stay outside.
- **Other projects:**
  - Title and context on one line (mono label inline), SPEC's one sentence, links.
  - Hackathons folded in, ending with "Also took part in AI Builders Lab Bootcamp, Reply Code Challenge, GenCyS CTF, Hacktivate and HacKernel 2.0."
  - `Hackathons.astro` and the `hackathons` data are removed. The section labels are renumbered: About 01, Experience 02, Selected work 03, Publications 04, Skills 05.
- **Sidebar removed** (`Sidebar.astro` and the `sidebar` data deleted; one revert brings it back). The content is one column in the 1280px page container, and the shoreline breaks now run full width everywhere.
- **Selected-work cards:**
  - **Desktop:** image left at 55%, text right; Kids Mart flips, so they alternate. Each card is about one image tall (~396px).
  - **Phones:** a 16:9 image capped at 210px. The chip row is one line (chips that don't fit are left out; two lines allowed below 380px). Tighter card padding.
  - The t-SNE card now uses the same 16:9 frame (plots fitted by height).
- **Contact:** heading "Contact" with the §6 line. The gradient accent word and the background washes are gone. The small "07 Contact" label above it is also removed, because it would repeat the heading.
- **No em dashes:** every em dash in `site.ts` copy is replaced (SPEC wording where it gives one). A scan of the built HTML (text and attributes, all pages) finds none.

### Heights (normal motion, every "More" closed; desktop includes the 120vh Signal → Value pin)
| Section | 390×844 before | after | 360×780 before | after | 1440×900 before | after |
|---|---:|---:|---:|---:|---:|---:|
| **Page** | 13,071 | 10,878 | 13,685 | 11,287 | 11,819 | 9,587 |
| hero | 844 | 844 | 780 | 780 | 900 | 900 |
| signal-to-value | 1,113 | 1,113 | 1,160 | 1,160 | 900 | 900 |
| about | 1,068 | 1,068 | 1,127 | 1,127 | 560 | 560 |
| experience | 2,910 | 1,955 | 3,189 | 2,106 | 1,920 | 1,453 |
| work | 3,036 | 2,542 | 3,156 | 2,629 | 3,087 | 2,090 |
| hackathons | 516 | gone | 561 | gone | 293 | gone |
| publications | 294 | 294 | 294 | 294 | 204 | 204 |
| skills | 1,423 | 1,423 | 1,523 | 1,523 | 717 | 587 |
| contact | 805 | 674 | 834 | 703 | 847 | 630 |
| footer | 247 | 247 | 247 | 247 | 193 | 193 |

### Verification
- `npx astro check` 0 errors; `npm run build` ✓; `scripts/contrast.mjs` 43/43; Lighthouse `/` 100 · 100 · 100 · 100 on mobile and desktop.
- Full-page screenshots: `.screenshots/phase-6/len-before-*-full.png` and `len-after-*-full.png` (390×844, 360×780, 1440×900; reduced motion so Signal → Value shows finished). Section crops: `len-crop-*.png`. An open "More": `len-more-open-*.png`.

### Targets not reached on phones (Ron to decide)
- At 390×844 the page went from 13,071 to 10,878px (−17%), Experience from 2,910 to 1,955 (target ~1,600) and Work from 3,036 to 2,542 (target ~2,000).
- The SPEC copy itself is the floor at the current type size: WizeX's three bullets alone are ~350px on a phone, and Leadership is 344px.
- The ~9,500px page target also assumed savings outside Experience and Work: even at exactly 1,600 / 2,000, the phone page would be ~9,980px. Skills (1,423px), About (1,068px) and Signal → Value (1,113px) are untouched.
- Options:
  - (a) Skills on phones: show each group's first line and put the rest in "More" (~−600px)
  - (b) on phones, drop the selected-work outcome sentence (the title, chips and "Read case study" stay; ~−230px)
  - (c) Leadership behind a "More" on phones (~−250px)
  - (d) 15px body text in these sections on phones (~−7%)

---

## Phase 6, step 2: lower sections (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec).

### Done
- **WizeX experience entry reverted:**
  - `Experience.astro` is restored to its Phase 1–5 version (commit `a8cc106`), back in its original place in the two-column block, after About.
  - The entry's `note` copy is back to the original. The Phase 6 `tools` field is removed (the old design uses the tag row).
  - It now matches the other entries: mono dates in the margin, role · org, dash bullets, link buttons, tag row.
- **Pills → squircles:** new tokens `--radius-squircle` (12px) and `--radius-tag` (10px), each with `corner-shape: squircle` (progressive enhancement). Changed:
  - the global `.btn`, `.pill-link` (12px), `.tag` and `.chip` (10px)
  - the Sidebar social buttons
  - the Contact copy toast
  - the wizechat logo badge on the case-study card
  - Verified in the browser: no fully rounded element is left below Signal → Value at 390 or 1440. Cards, phone frames and the Skills bullet dot keep their shapes.
- **Recolour:** the lower sections use the final tokens directly:
  - `--lagoon` instead of `--bg`
  - `--raised` instead of `--surface` / `--surface-2`
  - tag and chip fill `--raised`, tag text `--teal`, borders `--line`
  - the construction-tape stripes are amber + `--lagoon`, and the tape's light-theme rule is gone
- **Shoreline section breaks** (`Shoreline` got a `shift` prop, so each wave sits at a different phase):
  - after Experience, after the work group (after Hackathons), before Contact
  - **Desktop:** the two in-column breaks span the content column with faded ends (a full-width line would run under the sticky sidebar); the break before Contact is full width.
  - **Below 1024px** all three are full width.
  - Each sits in the middle of the existing gap, so it only adds its own 30px.
  - They're never two on one screen: 1,305px apart on desktop and 2,005px on phone at the closest.
  - Contact's top hairline was removed, because the break above it is now the divider (it doubled the line).

### Verification
- `npx astro check` 0 errors; `npm run build` ✓; `scripts/contrast.mjs` 43/43; Lighthouse `/` 100 · 100 · 100 · 100 on mobile and desktop.
- Screenshots: `.screenshots/phase-6/s5-{390,1440}-full.png` (reduced motion, full page) and crops around each break, `s5-*-crop-b*.png`.

### Noticed, not changed (Ron said nothing else changes in these sections). Please decide:
- The case-study card still has its hover lift and teal glow (both §4 tells).
- Contact still uses the old design: the "Let's build something that *matters*." heading with the gradient accent word (§6 says the heading is `Contact`, and §4 bans the cliché and the accent word), plus the radial gradient washes.
- Em dashes remain in the lower sections' copy, e.g. "Process Mining Fundamentals — Celonis Academy". §4 says the copy rules apply there; SPEC's step 4 removes every em dash from `site.ts`.
- The mono section labels are numbered ("03 Selected work") and in capitals. The rest-of-page rule keeps the existing design, but the tells list bans numbered and capitalised labels.

---

## Phase 6, review fixes round 4: phone hero laid out from the bottom (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec): hero approved.

### Done (Ron's decision, SPEC §4 "Phones")
- **Restructure:** the scene layers moved into the areas they belong to. The sky, glow and sun are inside the sky area (the sun centred on its bottom edge); the sea and the wave canvas are inside the sea area. The horizon is simply where the sea area starts:
  - **Tablet / desktop:** the sky area keeps its computed height (`--horizon`), so the layout is unchanged (horizon 508 / 292 / 468px at 768×1024 / 1280×720 / 1440×900, as before).
  - **Phones:** the sea area takes its natural height from the bottom up and the sky takes what's left (`flex: 1`). Horizon: 49% at 390×844, 53% at 412×915, 45% at 360×780, 36% at 375×667. No fixed percentage.
- **Phone text block:** lede (20px), the new muted line "Based in Kochi, Kerala. Available now." (15px, `hero.factsLine` in `site.ts`), the two buttons in one row, and the icon row, 24px above the nav.
  - Measured from the canvas pixels over 3 s of wave motion, the lowest wave sits **36–38px** above the lede at all four phone sizes (SPEC: 32–40).
- **Removed** the phone-only paragraph/facts block from Signal → Value (markup and CSS). On phones the paragraph and facts list aren't shown anywhere; Signal → Value starts with its heading. Tablet and desktop keep them in the hero.
- **"Selected work"** short label only below 380px (390 shows "See selected work").
- **Bug fixed:** before the feedback curve drew, its zero-length dash still painted a round-cap dot at step 2 (desktop and phone). The curve is now hidden until it starts drawing (verified at 390 and 1440).

### Verification
- `.overnight/s4.mjs` at 390×844, 375×667, 412×915, 360×780, 768×1024, 1280×720, 1440×900: **all pass**. It checks:
  - hero = viewport height
  - last element ≥ 24px above the nav
  - no hero text under the nav
  - no sideways overflow
  - no intro block
  - paragraph only on tablet / desktop, facts line only on phones
  - sun centred on the horizon (±2px)
  - correct button label per width
- Screenshots: `.screenshots/phase-6/s4-hero-*.png`, `s4-after-hero-*.png`.
- `npx astro check` 0 errors; `npm run build` ✓.

---

## Phase 6, review fixes round 3: phone hero fits one screen, nav lens centred (interactive, 2 Dec 2026)

### Status: superseded by round 4 (Ron chose the bottom-anchored layout, not options a/b/c).

### Done
- **The hero fits the first screen** (SPEC §4):
  - The hero is exactly `max(600px, 100svh)` tall, never taller.
  - **Phones (<768):**
    - name ~54px on three lines; top padding 32px + safe area
    - horizon at 33%, sun 120px further right; a compact glow token (`--horizon-glow-compact`) starts the glow lower, so the name stays on dark sky
    - under the horizon only the lede (20px), the two buttons side by side (48px; "Selected work" below 480px), and the icon row (44px), anchored 24px above the nav
  - **Short phones (<700px tall):** name ~46px, horizon 32%, sun 96px.
  - **Paragraph and facts on phones:** they move to a phone-only intro block at the top of Signal → Value, same copy and order. It's two copies, because CSS can't move markup between sections; each is `display: none` where it isn't shown, so screen readers hear it once.
  - The tablet text estimate was raised (768×1024 overflowed by 10px).
  - `.overnight/s4.mjs` at 390×844, 375×667, 412×915, 360×780, 768×1024, 1280×720 and 1440×900 checks five things, all pass:
    - hero height = viewport height
    - its last element is ≥ 24px above the nav (24 on phones, 32 on tablet/desktop)
    - no hero text under the nav
    - no sideways overflow
    - the paragraph appears exactly once
- **Nav lens centred:** `clipFor()` now measures from the bar's own box (`getBoundingClientRect` minus `clientLeft`/`clientTop`), not `offsetLeft` (which was measured from the `<ul>` and missed the bar's 8px padding). It's still recomputed on resize and after `document.fonts.ready`. Checked on all four items at 360 (7 / 7px each side), 390 (10 / 10px) and 1440 (14 / 14px); the lens edges match the link to within 0.6px.

### Open question for Ron
- **Tall phones:** with the horizon at SPEC's 33%, a 390×844 screen has ~190px of empty sea between the waves and the lede (the text block is anchored above the nav). Options:
  - (a) keep it: the sea breathes, the text sits in thumb reach
  - (b) let the horizon drop on tall phones to close the gap (~45% at 844px tall, 33% on short phones)
  - (c) put the lede right under the waves and leave the gap above the buttons
  - I'd pick (b).

---

## Phase 6, review fixes round 2: page container, name size, Signal → Value tablet bug (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec).

### Done
- **One page container** (SPEC §4 Alignment): `--page-max: 1280px`, `--gutter: clamp(24px, 5.5vw, 80px)`, `--page-width` for the padded box.
  - Used by `.page` (hero, Signal → Value, Experience), the home page's two-column block, Contact, the footer and the 404.
  - At 1440 the content runs from x = 80 to x = 1360. On phones the gutter is 24px.
  - Case pages keep their 1120px reading column until step 3 (case-study pages).
- **Name back to the mockup size:** `min(8.6vw, sky cap)`, which gives 123.5px at 1440. It's left-aligned with the −0.07em optical pull, and no longer stretched to the grid width.
  - The sky cap (the name ends above ~62% of the horizon) holds it at 95px on 800px-tall screens.
  - Re-measured at 1440 / 1280 / 1190 / 390 / 360:
    - name ink vs lede ink within 0.6px
    - shared right edge exact
    - paragraph on column 6, facts on column 10, sun centre on the 10/11 line exact
    - 32 / 32 rhythm
    - no horizontal overflow
- **Signal → Value bug at ~800px:**
  - The vertical wave had a 600-unit lead-in above step 1, drawn through the heading and intro (the SVG overflows). It now starts at step 1's dot and ends just under step 5.
  - New check `.overnight/stv-overlap.mjs` at 768 / 800 / 900 / 1000 / 1024 / 1100 / 1190 / 1280 / 1440, in the finished (reduced-motion) state. It tests:
    - every text box against every other
    - the line's start against the heading
    - text off screen
    - samples along the main wave and the feedback curve against every text box
  - The sampling found a second bug: from 900 to 1100px the feedback curve crossed step 4's label (the labels keep their width while the diagram scales down). Step 4's label now hangs below-left of its dot, like step 2's: the curve runs down-left from 5 and up into 2 from the right, so labels under the line hang left. All widths are clean now.

---

## Phase 6, review fixes (new step 1 of SPEC's list): hero alignment, scrollbar, glass bottom nav (interactive, 2 Dec 2026)

### Status: accepted by Ron (2 Dec) with fixes; see round 2 above.

### Ron's answers on the first build (applied)
- Name on **three lines on phones** ("Ronn" / "Mathew" / "Sino") at about 64px (62.7px at 390, 57.4px at 360). Note: SPEC §4 "Phones" still says ~56px on two lines; Ron's later instruction wins.
- Signal → Value pin shortened to **120vh** (SPEC §5.2 still says ~150vh).
- Shoreline sand at **70% opacity**, foam line **1px** (was 1.5px).

### Done
- **Hero alignment** (§4 "Alignment"):
  - Every hero element is on one 12-column grid (24px gutters) inside the same `.page` box as the Signal → Value heading.
  - Measured with `.overnight/s2.mjs` at 1440×900, 1280×800, 1190×800, 390 and 360:
    - The name's ink left edge is within 0.4px of the lede's ink, thanks to an optical pull of −0.07em (measured; the suggested −0.045em left it 3px right).
    - "See selected work" sits on the grid line.
    - The facts and the icon buttons share the right edge exactly.
    - The paragraph starts on column 6 and the facts on column 10.
    - The sun's centre is exactly on the column 10/11 line.
  - **Vertical rhythm:** text → actions = actions → nav = **32px** at every desktop size. Between the horizon and the text there's at least 80px of sea, for the waves.
  - The horizon stays at 52% unless that would push the actions under the nav. On 800px-tall screens it rises to 372px, and the name shrinks (95px) so it always ends on the dark sky above the glow.
  - The name's size is capped by the grid width (container units), so it never reaches the right margin.
  - **Bug fixed:** the shoreline took 30px of layout (Astro's scoped class never reached the Shoreline component's root). It's absolute now, in the hero and in Signal → Value. That was the stray band under the actions row.
- **Scrollbar:**
  - The document is the only scroller: checked in the browser, `scrollingElement` is `<html>`, with no other scrollable element.
  - `overflow-x: clip` moved from `body` (which propagates to the viewport) to `main`.
  - ScrollTrigger uses the window.
  - The native scrollbar is styled: `scrollbar-width: thin; scrollbar-color: rgb(169 185 190 / .45) transparent`.
- **Floating glass bottom nav** (`Nav.astro`, replaces the top bar on every page):
  - The pill sits 24px + safe area from the bottom, 56px tall. It has the blur(18px) saturate(160%) glass, a 1px inner border, a top specular line and a soft shadow.
  - Items: Work, Experience, About, Contact, Résumé. Off the home page "Home" comes first.
  - **Lens:** a full-size glass layer clipped to the active item, so it glides with `clip-path` alone (320ms ease-out). It jumps under reduced motion and fades in on first appearance. `aria-current="location"` marks the active link.
  - Verified: none in the hero / Signal → Value, then Experience, About, Work and Contact.
  - Fallback to solid `--sky` when there's no `backdrop-filter` or under `prefers-reduced-transparency`.
  - **Phones:** Résumé drops off below 480px. Five-item bars use 8px item padding, and below 375px the text goes to 14px with 7px padding. Nothing clips at 360 or 390 (checked on home, case page and 404).
  - The skip link is still first in the tab order. `scroll-padding-bottom` keeps focused elements clear of the nav (WCAG 2.4.11).
  - The Footer and the pinned Signal → Value got bottom clearance for it.
  - Sticky offsets that assumed the 64px top bar were removed (Sidebar, TwoSides, 404).
- **Astro dev toolbar disabled** (`devToolbar: { enabled: false }`).
- **`scripts/contrast.mjs`** rewritten for the dark-only palette (it still read the deleted light/dark theme blocks and crashed). It now also checks the glass nav composited over the sun, amber, coral, teal band, sky, lagoon, cream and white paper: **43/43 ok**.

### Verification
- `npx astro check`: 0 errors, 0 warnings, 0 hints. `npm run build` ✓.
- Screenshots in `.screenshots/phase-6/s2-*`: hero at 1440 / 1280 / 1190 / 390 / 360, the lens at each section, and the case-page nav. All reviewed.
- **Lighthouse:** `/` and `/work/wizex` both 100 · 100 · 100 · 100, mobile and desktop.
- Still expected to fail until step 4 rewrites them: `check-theme`, `check-hero`, `check-motion` (they test the old top bar / toggle / markup).

### Decisions
- **Glass fill 0.78**, not SPEC's 0.55. SPEC says to raise it if any spot fails AA:
  - At 0.55 the text is only 4.1:1 over the sun.
  - The white paper frames need 0.78.
  - The glass still reads as glass: the blur shows through.
- **"Work" stays active** through Hackathons, Publications and Skills. There's no nav item for them, and they belong to the work part of the page.
- The **lens glides with clip-path**, not width: transform alone would squash its round ends.
- **Phones:** the floating nav overlays the hero text at rest, because the hero is taller than the screen there. The "24px above the nav" rule holds on every desktop size.

---

## Phase 6, step 1: hero + Signal → Value, "sunset over the sea" (interactive session, 2 Dec 2026)

### Status: accepted by Ron (2 Dec), with answers applied in the review-fixes entry above.

### Done
- **Palette and type:** `tokens.css` is dark only with the final §4 palette (`--sky`, `--water`, `--water-near`, `--lagoon`, `--raised`, `--line`, `--muted`/`--muted-sky`, `--teal`, `--teal-band`, `--amber`, `--coral`, `--sun`, `--sand`, `--foam`). The horizon glow and sea are OKLCH blends with an sRGB fallback. The water → lagoon blend uses SPEC's stops. Archivo (variable, width axis, latin, 90 kB) is self-hosted and preloaded.
- **Dark only:** removed the theme bootstrap, `ThemeToggle.astro` and the light-theme CSS. `--bg` etc. remain as aliases until step 2 restyles the other sections.
- **Nav:** on `--sky`, with "Ronn Mathew Sino" in Archivo 700/115% on the left. No toggle, no résumé button.
- **Hero** per §4:
  - the name on two lines (Archivo 800/125%) on the sky
  - the glow, and a 220px sun half set into the sea
  - one canvas draws the swell edge (4px / 760px) with its 1.3px sun line, 18 twinkling glints and the 4 waves (teal → amber → coral → teal, brightest under the sun)
  - the lede / paragraph / facts grid, the amber + outline buttons and three square icon buttons
  - the shoreline
- **Hero motion** (§5.1):
  - arrival (CSS): the sun rises 24px and the glow fades from 60% to 100% over 1.6s, while the waves grow from flat
  - idle travel and breathing; the glints twinkle on 3–5s cycles
  - the pointer swell, and glints brighten near the pointer
  - scrubbed sunset: the sun sinks 40px, the glow dims 30%, and the waves converge into one line
  - everything pauses off-screen or in a hidden tab
- **Shoreline** (`Shoreline.astro`): sand wave + foam line, drawn as one seamless 480px tile at build time and used as CSS masks (colours stay tokens). The foam drifts one tile per 20s, only while on screen. It's at the bottom of the hero and of Signal → Value.
- **Signal → Value** rebuilt per §4/§5.2:
  - the main wave (5px gradient + a faint parallel line) with five steps on its crests and troughs, labels alternating above and below
  - one cubic feedback curve from 5 back to 2 with an open arrowhead, then the italic sentence and the footnote
  - Desktop: pinned for 150vh. The wave draws left to right with scroll, each dot scales 0.6 → 1 (300ms) and its label fades in as the line reaches it, then the feedback curve draws (0.8s), then the arrowhead, then the sentence. Afterwards small sun dots travel the wave, and every third rides the feedback curve back to 2.
  - Phones: a vertical wave in a lane left of the steps. The line draws with scroll, and the feedback curve draws when step 5 comes on screen.
  - Reduced motion / no JS: the finished diagram, and GSAP isn't loaded.
- **Icons:** GitHub from `simple-icons`.

### Verification
- `npx astro check`: 0 errors, 0 warnings, 0 hints. `npm run build` ✓.
- Screenshots in `.screenshots/phase-6/s1-*` (1440×900 and 390×844: hero, hero mid-scroll, the sequence at several scroll points, reduced motion). Fixed after looking:
  - the hero was 27px taller than the screen, hiding the shoreline
  - the teal band rose behind the name
  - the name broke onto 3 lines on phones
  - the label wraps ("Project-/manage", "₹11.7/lakh")
  - too much space under step 5 on phones
- **Lighthouse `/`:** 100 · 100 · 100 · 100, mobile and desktop.
- **Home JS:** 55 kB gzipped (44.9 kB of it is the lazy GSAP chunk).
- **Not yet updated:** `check-theme`, `check-hero` and `check-motion` still test the old markup (theme toggle, old Signal → Value), so they will fail. Step 4 rewrites the tests, as SPEC says.

### Decisions
- **LinkedIn mark:** simple-icons removed LinkedIn at LinkedIn's request, so the official "in" path (the one simple-icons last shipped) stays in `Icon.astro`. GitHub comes from the package.
- **Phone name size:** 10.8vw (~42px at 390), not ~56px. At 125% width, 56px can't fit "Ronn Mathew" on one line in 358px. I kept the width and the two lines.
- **Step 2's label** sits below-left of its dot, so the feedback curve can rise into step 2 from below-right without crossing it.
- **Travelling dots** are desktop only. On phones the column is narrow and the line is already drawing as you scroll.
- **Archivo** uses Fontsource's full variable latin file (90 kB). A subset to weights 600–800 and widths 110–125% could save about half. I'll try it in step 4 with `scripts/make-fonts.py`.

### Questions for Ron
- Pin length: is 150vh right on your trackpad and phone?
- The sand band in the shoreline is solid `--sand` and fairly bright. Keep it, or soften it?

---

## Phase 3 — Signal → Value and the remaining motion (rescoped, interactive session, 2 Dec 2026)

### Status: accepted by Ron (2 Dec). Committed on `overnight-build`; not merged, not pushed (Ron asked to hold the merge).

### Stash
- `git stash pop` applied cleanly. Git auto-merged every file the Phase 4/5 notes warned about (`Base.astro`, `global.css`, `Nav.astro`, `shots.mjs`, `CaseStudyCard.astro`). No conflict markers.
- I read each merge by hand: both sides were intact. The stash is gone from `git stash list`.

### Kept and finished (SPEC §5.2, §10 Phase 3)
- **Signal → Value**, restyled per the revised §4 so Phase 6 doesn't have to redo it:
  - Set in Literata, which is self-hosted as `@fontsource-variable/literata` (opsz axis) and imported only by this component, so only the home page loads it. New token: `--font-text`.
  - Heading `From signal to value` and the §5.2 line. Each step has a sentence-case name with its number (it's a real sequence), one figure and one short line, all from §5.2.
  - Removed the "Signal → Value" eyebrow, the Accent/gradient word, mono figures, the caps labels, the radial background glows, the token glow and the sunset-gradient rail. The rail is now a 1px `--teal` line, and only the last marker (Value) is amber.
  - **Desktop:** pinned for 200vh and scrubbed:
    - The heading settles into place, and the rail draws in from the viewport's left edge (continuing the hero's line) step by step.
    - Each step appears as the rail reaches it, with its figure already final (no counting).
    - Small amber dots (5px, no shadow, about 80 px/s) travel only along finished edges, and pause off-screen.
  - **Phones:** no pinning. The steps are there immediately; only the connecting line draws down as you scroll (scrubbed).
  - **Reduced motion:** the static diagram, and GSAP isn't even downloaded.
  - **Bug fixed:** the stashed version stopped its dots halfway through the pin (its visibility trigger watched the section, whose "bottom top" ignores pin spacing). It now watches the pin spacer.
- **Construction-tape marquee:** 38 s linear loop, pauses on hover, static under reduced motion.
  - **Bug fixed:** on the home card, the card's stretched link covers the tape, so `.tape:hover` never fired. It now also pauses while the card is hovered.
- **Build ↔ Run highlight in Skills:** hover (mouse) or tap a Run group and its related Build items turn amber. Colour only, 200 ms.

### Removed (rescoped)
- Scroll reveals and staggered reveals (`reveals.ts`, every `data-reveal*` attribute, the `html.motion` bootstrap, the CSS), the section-heading rule draw, Lenis (uninstalled, plus its CSS import), magnetic buttons (`magnetic.ts`) and the nav hide-on-scroll. The Experience hover-lit tags went too: they weren't on the keep list, and §4 removes tags anyway.

### Verification
- `npx astro check` ✓ (0 errors, 0 warnings, 0 hints) · `npm run build` ✓ (5 pages)
- `check-motion.mjs` **41/41** (rewritten for the new scope). Besides the sequence, it checks:
  - GSAP loads on the home page only, and not under reduced motion
  - no mono, uppercase, shadow or gradient inside Signal → Value; figures never count
  - dot speed ≤ 100 px/s, scrub frame time 16.7 ms median
  - no reveals, Lenis, magnetic buttons or nav movement anywhere
  - the tape moves and pauses on hover; the Skills highlight works on hover and tap; no overflow at 390 px
- `check-hero` 23/23 · `check-theme` ✓ · `check-case` 37/37 · `check-launch` 103/103
- Screenshots: `.screenshots/phase-3/` (all pages, 390/1440, dark/light; full-page shots use reduced motion, i.e. the final state) and `.screenshots/motion/` (sequence at 0/30/55/100%, light, reduced, phone mid/end, Skills). All reviewed; nothing broken. The rest of the home page still has the old pre-§4 styling, which is Phase 6's job.
- **Lighthouse:** `/` and `/work/wizex`, 100 · 100 · 100 · 100 on both mobile and desktop.
- **JS gzipped on home:** 53.5 kB total, of which 44 kB is the lazily imported GSAP + ScrollTrigger chunk (budget about 120 kB). Case-study pages are unchanged.

### Animation review (`/review-animations`, run by Ron)
- The first verdict was Block, for one bug: clicking a Run group with a mouse turned its own hover highlight off. Fixed: clicks only toggle for touch and pen.
- Polish applied in the same pass:
  - when you scroll back past a step, its dot fades out over 150 ms instead of vanishing
  - markers enter from `scale(0.9)` instead of 0.5
  - the dots fade out at the end of an edge with an ease-out, not an ease-in
  - the Skills colour change uses `ease`
- Two regression tests added: `check-motion` is now **43/43**. The other suites still pass, and Lighthouse on `/` is still 100 across the board.
- Left for Phase 6: the case-study card's hover lift (§4 bans it). Optional: keyboard access for the Skills highlight.

### Decisions
- On phones the steps aren't faded in, so nothing waits to be read; only the line draws (§5.2: "the connecting line draws as you scroll").
- "53.9% to 65.5%" instead of "53.9% → 65.5%" in the Model line: same fact, plainer.
- Figures use `--text`, not amber. That keeps the section quiet; amber stays for the dots and the final Value marker.
- Literata adds about 110 kB (latin) plus 90 kB (latin-ext, for ₹) of woff2, below the fold with `font-display: swap`. Phase 6 needs these files anyway.
- The construction tape keeps its current mono lettering and shadow. Restyling it to Literata capitals is part of Phase 6's site-wide pass.

### TODO(Ron)
- Optional: run `/animation-performance`. I can't start it myself.
- Scroll through Signal → Value on your phone and a real trackpad: is a 200vh pin the right length?

### Next
- Merge after your OK. Then Phase 6 (design revision).

---

## Phase 5 — Polish & launch (overnight run, 2 Dec 2026)

### Status: done on `overnight-build`. Not merged, not pushed.

### ⚠️ Still true: Phase 3 is not done
- Phase 3's unfinished work is still in `stash@{0}`. Nothing in Phase 5 needed it, so I left it alone.
- Signal → Value is still the static version, with no scroll reveals, Lenis or magnetic buttons yet. The site is complete and launchable without them, but SPEC's second standout moment isn't there yet.
- When you `git stash pop`, expect small conflicts in these files. Phase 5 touched them too:
  - `src/layouts/Base.astro`: head meta
  - `src/styles/global.css`: scroll-padding replaced `section[id] { scroll-margin-top }`
  - `src/components/Nav.astro`: one aria-label
  - `scripts/shots.mjs`: the 404 page was added
  - maybe `CaseStudyCard.astro`
  - Keep both sides of each conflict.

### Done
- **SEO and meta (SPEC §8)**, all in `Base.astro`, with values from `site.ts`:
  - title and description, canonical, `og:*` (type, site_name, locale, title, description, url, image + size + alt) and `twitter:*` (large image)
  - `author`, icons, manifest and a sitemap link
  - New `Base` props: `ogType` (case studies are `article`), `noindex` (404 only; it also drops the canonical) and `person`.
  - **JSON-LD `Person`** on the home page only: name, url, jobTitle (the positioning line), image, `sameAs` LinkedIn + GitHub, `alumniOf` RSET. Only facts from SPEC.
  - **Sitemap:** `@astrojs/sitemap` lists the 4 real pages and filters out the 404. `public/robots.txt` points at it.
- **OG image:** `public/og.png`, 1200×630, 149 kB. It has the dark forest background, the eyebrow, "Tech that *works* for the business." in Geist with Instrument Serif and the sunset gradient, "Tech consulting · Data · AI & automation", a four-layer sunset waveform, and the site URL.
  - It's rendered by `node scripts/make-icons.mjs` (Playwright + the self-hosted Fontsource files), so it uses the real fonts. Re-run the script if the hero line changes.
- **Favicon:** the SVG "R" is now drawn as strokes instead of `<text>`, so it no longer depends on whichever monospace font the visitor has installed. It's parchment on `--bg` with a teal → amber → coral border.
  - The same script makes the PNG/ICO fallbacks: `favicon.ico` (a 32 px PNG wrapped in an ICO), `favicon-32.png`, `apple-touch-icon.png` (180, full-bleed) and `icon-192/512.png` (for `site.webmanifest`).
- **404 (`src/pages/404.astro` → `dist/404.html`, which GitHub Pages serves for unknown paths):**
  - "Error 404" label, "No *signal* here." and one line of copy, then "Back to the home page" and "See my work".
  - Underneath is a full-bleed flat waveform: a faint ripple that dies out into a flat sunset line. A soft scan dot sweeps along it every 5.5 s (transform/opacity only, ease-in-out). It's hidden under reduced motion.
  - All copy is in `site.ts` (`notFound`).
- **URL format:** `build.format: 'file'` (`/work/wizex.html` instead of `/work/wizex/index.html`).
  - GitHub Pages serves both at `/work/wizex`, but the directory form 301-redirects to a trailing slash.
  - Now every internal link, canonical, `og:url` and sitemap entry is the same redirect-free URL.
- **Accessibility pass:**
  - **Case-study card focus:** the stretched card links only showed a 1 px border tint when focused. Now the whole card gets the site's 2 px teal ring.
  - **Focus hidden under the sticky nav (WCAG 2.4.11):** with Shift+Tab, focus could land behind the sticky header (case cards, results-chart groups). Fixed with `html { scroll-padding-top: 72px }`, which also covers anchor links. Section anchors land in the same place as before.
  - **Nav brand label:** the aria-label now starts with its visible text ("RMS, Ronn Mathew Sino — home"), which fixes the label-in-name issue from the Phase 4 notes.
- **Performance pass:**
  - **CSS inlined** (`inlineStylesheets: 'always'`, about 6 kB gzipped per page). That was the only render-blocking request, worth an estimated 260–280 ms on mobile.
  - **Images:** case-study images got intermediate responsive widths, and the Kids Mart photos are now quality 68–70. Lighthouse's estimated image waste fell from 139–143 KiB to under 50 KiB on the worst page. The photos still look crisp in the screenshots.
- **`scripts/check-launch.mjs`** (new), a launch smoke test run on all 5 pages:
  - Head: title and description, `lang`, one h1, OG/Twitter tags, canonical = `og:url` = sitemap entry, JSON-LD on home only, noindex on 404.
  - Files: icons, manifest, robots, sitemap, `og.png` size, `resume.pdf` and `.nojekyll` are all served.
  - Links: every internal link and in-page anchor resolves.
  - Content: every `<img>` has alt, width and height. No visible TODO, no phone number, no wizex.tech link, no console errors.
  - **Keyboard:** every tab stop shows a visible focus ring, in both themes. A Shift+Tab pass, using real hit-testing, checks that the header never covers focus. I checked that this test fails when the scroll-padding fix is removed.
  - At 390 px the 404 page has no overflow, and under reduced motion the scan dot is hidden.

### Verification
- `npx astro check` ✓ (0 errors, 0 warnings, 0 hints) · `npm run build` ✓ (5 pages + sitemap)
- `check-launch.mjs` **103/103** · `check-case.mjs` 37/37 · `check-hero.mjs` 23/23 · `check-theme.mjs` 14/14
- Screenshots in `.screenshots/phase-5/` (all 5 pages, 390 and 1440, dark and light) plus `focus-card.png`. I reviewed them all.
  - The 404 waveform was boxed inside the 1200 px column on desktop. It's full-bleed now.
  - The first OG waveform was too flat to read at thumbnail size, so I raised its amplitude.
  - No regressions on the other pages.
- **Lighthouse** (preview build), Performance · Accessibility · Best Practices · SEO, same on mobile and desktop:
  - `/`: 100 · 100 · 100 · 100
  - `/work/wizex`: 100 · 100 · 100 · 100
  - `/work/kids-mart`: 100 · 100 · 100 · 100
  - `/work/domain-adaptation`: 100 · 100 · 100 · 100
  - `/404`: 100 · 100 · 100 · **63**. The 63 is only the "page is blocked from indexing" audit, from the intentional `noindex`. That's the correct behaviour for a 404.
- **JS gzipped:** home 9.3 kB, case study 1.6 kB, 404 0.7 kB (the theme toggle). The budget is about 120 kB.

### Decisions made overnight
- **`build.format: 'file'`** to avoid trailing-slash redirects on GitHub Pages (see above). Astro's preview server and every test handle it.
- **Static OG image** rather than generating one at build time. It needs no extra build dependency (satori/sharp pipeline), and the script that made it is committed and re-runnable.
- **One site-wide OG image.** Case studies have their own titles and descriptions but share the image. Per-page images could come later.
- **`favicon.ico`** is a single 32 px PNG wrapped in an ICO header. Every browser that still requests `/favicon.ico` accepts it.
- **JSON-LD `jobTitle`** uses the positioning line ("Tech consulting, data, AI & automation"), not a job title Ron doesn't hold. There's no `email` in the JSON-LD; contact stays on the page.
- **Did not touch** the GitHub profile README (SPEC: only if Ron asks).

### TODO(Ron)
- **Restart Phase 3:** `git stash pop`, then `./overnight.sh 3 3`. See the conflict notes above.
- After the first deploy, paste the URL into LinkedIn's Post Inspector to check the OG preview card. Optionally, submit `https://ronnmath03.github.io/sitemap-index.xml` in Google Search Console.
- Everything open from earlier phases still applies: push the `old-site-2024` tag, merge, the light-amber approval, and the names in the provided wizechat assets.

### Next
- Phase 3 (from the stash). Phase 6 is optional; ask first.

---

## Phase 4 — Case studies (overnight run, 2 Dec 2026)

### Status: done on `overnight-build`. Not merged, not pushed.

### ⚠️ Read first: Phase 3 is not done
- The Phase 3 session at 02:03 hit the usage limit partway through. All six retries also hit the limit, so `overnight.sh` moved on to Phase 4.
- Phase 3 left **uncommitted, unverified** work in the tree: GSAP + Lenis in `package.json`, and `signal-to-value.ts`, `reveals.ts`, `smooth-scroll.ts`, `magnetic.ts`, `check-motion.mjs` and `js-size.mjs`, plus edits to about 15 components.
- I didn't want to ship it half-finished or mix it into Phase 4, so I **stashed it, untracked files included**:
  `stash@{0}: "phase-3-wip: unfinished Phase 3 …"`. Nothing was deleted.
- **To finish Phase 3:** `git stash pop` on `overnight-build`, then run Phase 3 again (`./overnight.sh 3 3`).
  - Expect small merge conflicts in `scripts/shots.mjs`, `src/styles/global.css` (Phase 4 appended at the end) and maybe `CaseStudyCard.astro`.
  - Phase 4 doesn't depend on any of it.

### Done
- **`/work/[slug].astro`** builds `/work/wizex`, `/work/kids-mart` and `/work/domain-adaptation` from `caseOrder` in `site.ts`.
  - Shared parts live in `src/components/case/`:
    - `CaseHeader`: back link, kicker, title, lede, summary card (Role · Timeline · Team · Stack · Outcome …)
    - `CaseSection`: the "01 — Problem" headings
    - `CaseNav`: previous / next case study, wrapping around in home-card order
  - `caseStudiesPublished = true`, so the home cards ("Read case study →") and the WizeX experience row now link to the pages.
- **wizex** (`WizexBody`):
  - Problem and the product's four parts.
  - **"Two sides of one conversation"** (`TwoSides`):
    - Inbox (cropped to the conversation, `wizechat-inbox-conversation.png`) plus the WhatsApp view in a phone frame.
    - Desktop: the pair stays pinned (CSS sticky) while 5 steps scroll past, and the matching bubbles light up in **both** views (amber ring + numbered badge).
    - Phones: stacked, phone first, every step numbered on both images.
  - **List-menu gallery**: two tilted phones that overlap, with gentle parallax. The parallax uses CSS scroll-driven animation (no JS), so browsers without support show it static.
  - **Flow builder**: in a browser frame, with the simulator overlapping it.
  - **Campaign video** (`DemoVideo`), served as-is from `public/media/`:
    - `preload="none"` and no `autoplay` attribute; JS plays it only while it's on screen and the tab is visible.
    - There's always a play/pause button. Under reduced motion you get the poster and a play button.
  - What I did, then **Results** as big count-up numbers labelled "Across WizeX": 4 months · ~20 · 16 · ₹11.7L · 82%.
  - **Beyond wizechat**: a wizeflow card (inlined logo with `currentColor` + queue screenshot, names still blurred) and an honest salescamp "Pilot" card with its lesson. Then Internal automation (Apps Script + Gemini) and What I learned.
  - Header shows the wizechat logo and the WizeX logo on a paper chip.
  - The page says "project-managed / led / delegated / designed automations" and never "built" for wizechat. There's no wizex.tech link anywhere, and no product link because `productLive = false`.
- **domain-adaptation** (`DomainBody`):
  - Problem, What I did, then a big 53.9% → 65.5% counter.
  - **Grouped bar chart** (`ResultsChart`): PaSST baseline vs best adapted (CST or GRL) for each device.
    - Bars grow once, 70 ms stagger. Legend above.
    - Hover/focus tooltip on each device group (keyboard-reachable).
    - The value labels on the Avg group are hidden on phones, where the space is too tight.
  - The **full final-year table** follows the chart, then the footnote about setups.
  - **t-SNE compare slider** (`CompareSlider`) on the light paper frame. It's a native range input, so it works with keyboard and screen readers.
  - Then the key findings, code/paper links, and a note that the ICTEST paper is a literature review.
  - No IIT Mandi table and no SVHN → MNIST per-method numbers.
- **kids-mart**:
  - The full-width construction tape under the title, the **build-progress tracker** (`BuildTracker`, driven by `kidsMart.stages`), then the building photo as the page hero.
    - Tracker: PRD ✓ → Stage 1 with a sliding striped bar → Stock counting "next" → Stage 2 "planned", dashed. No dates.
  - The store (asymmetric gallery: storefront + interior, same grade as the home card), Problem, What I'm doing (3 cards: done / in progress / planned).
  - **"What success looks like"**, clearly labelled "goals, not results". It switches to a Results section automatically once `kidsMart.results` (still `TODO(Ron)` in `site.ts`) has entries.
  - The ERP vendor is never named.
- **Page transitions:** native cross-document View Transitions (`@view-transition { navigation: auto }`).
  - The old page fades in 180 ms; the new page fades and rises 8 px in 300 ms. The nav keeps its own snapshot.
  - Turned off under reduced motion. Browsers without support just navigate.
- **JS:** one small vanilla module per case-study page (`src/scripts/case-study.ts`, about 1.7 kB gzipped, inlined) for counters, chart grow-in, slider, video and two-sides sync.
  - Everything is progressive: the HTML already holds the final state.
  - Under reduced motion: no counting, no growing bars, no autoplay, static stripes.
- **Images:** all go through `astro:assets` (WebP, responsive `widths`, lazy). The poster goes through `getImage`. The video is the provided 0.4 MB MP4, not re-encoded.

### Verification
- `npx astro check` ✓ (0 errors, 0 warnings, 0 hints) · `npm run build` ✓ (4 pages)
- `node scripts/check-case.mjs` (new): **37/37 pass**, in real Chrome so H.264 plays. It covers:
  - home links to all 3 pages; every page returns 200 and has an h1 and prev/next
  - no visible TODO, no wizex.tech link, no console errors
  - two-sides: each step lights the right bubble in both views, and the stage stays pinned
  - counters end exactly on SPEC numbers
  - video autoplays on screen, pauses off screen, and the button toggles with a correct label
  - chart arms below the fold, grows, and its tooltip shows the real values on keyboard focus
  - slider works by keyboard and pointer
  - reduced motion: static chart, final numbers, no autoplay, static stripes
  - 390 px: no horizontal overflow, phone shown first
  - the next link navigates
- `check-theme.mjs` 14/14 and `check-hero.mjs` 23/23 still pass.
- Screenshots in `.screenshots/phase-4/` (all 4 pages, 390 and 1440, dark and light) plus interaction shots in `.screenshots/case/`, all reviewed. What I fixed after looking:
  - bullets missing (Tailwind preflight)
  - the problem/lesson statements ran too wide (now 38ch)
  - Geist Mono's full-width period made big numbers read "53 . 9" (they're Geist now)
  - phone bar chart too crowded (narrower bars, no value labels, the source device labelled "a")
  - table caption clipped inside the scroller (moved above it)
  - simulator overlay too big and hanging off the edge
  - paused play button invisible on the dark video
  - tooltip wrapping
  - tape shadow cut off
  - too much empty scroll in the two-sides steps
  - `npm run shots` now waits for count-ups to finish before the full-page shot
- **Animation review** (`review-animations` + `animation-performance` standards). Fixed:
  - the compare slider wrote a CSS variable on the parent to move its children (a recalc risk); it now writes `clip-path` and `transform` on the two moving parts directly
  - the back-link arrow's hover nudge wasn't gated to fine pointers
  - everything else animates only transform/opacity/clip-path with `--ease-out`: UI ≤ 300 ms, reveals 700–800 ms, stagger 70–80 ms
  - the only `linear` motion is the looping stripes and the scroll-linked parallax, where linear is right
- **Lighthouse** (preview build), all 100 / 100 / 100 / 100 (Performance · Accessibility · Best Practices · SEO), mobile and desktop:
  - `/`
  - `/work/wizex` (after fixing one finding: the inactive two-sides steps were opacity-dimmed below AA; they now recede by colour)
  - `/work/kids-mart`
  - `/work/domain-adaptation`
- **JS gzipped:** home 9.6 kB, each case study 1.7 kB.

### Decisions made overnight
- **Phase 3 work stashed, not committed.** See above.
- **No GSAP for Phase 4.** It isn't installed on the committed branch (only in the stash), and nothing here needs pinning or scrubbing. Sticky, IntersectionObserver, CSS transitions and scroll-driven CSS cover everything at about 1.7 kB.
- **Page transition:** native cross-document View Transitions instead of Astro's `<ClientRouter />`.
  - ClientRouter turns the site into a client-side router. Every inline script (theme, menu, copy button, hero canvas, and Phase 3's GSAP/Lenis) would then need re-initialising and cleanup on each swap.
  - The CSS-only version gives the "simple fade" SPEC allows as the fallback, with zero JS and zero risk to GSAP.
- **"Best adapted" bars** take, per device, whichever of PaSST + CST / PaSST + GRL is higher, as SPEC asks. The tooltip names the method. On the source device the baseline is higher, and the chart shows that honestly.
- **Chart colours:** baseline in a neutral grey (`--chart-base`: dark `#5f6b65`, light `#9c9f97`) against `--amber`. The dataviz validator passes colour-vision separation and the normal-vision floor in both themes.
  - The grey intentionally fails the "chroma floor" check: it's meant to read as a neutral reference.
  - In light mode the grey is 2.5:1 against the card. The legend, tooltip text and full table carry the values, as the validator requires.
- **Two-sides steps** are copy written from what the screenshots show (hello → welcome → role → answer → #1 goal). No new facts. Bubble positions are hard-coded in `TwoSides.astro` against the two source images; re-measure them if a screenshot changes.
- **Kids Mart "What success looks like"** restates the problem and stages from SPEC as goals, with no numbers.
- **Kids Mart building photo** is the page hero. The gallery below uses the other two photos, so no photo appears twice.
- The new `body { overflow-x: clip }` stops full-bleed bands from causing sideways scroll, and keeps sticky working.

### TODO(Ron)
- **Restart Phase 3:** `git stash pop`, then `./overnight.sh 3 3` (see the top of this section).
- **Names visible in provided assets:** please confirm they're OK to publish (or send replacements).
  - The campaign video shows "Exclusive VIP Offers for **Rimsha**".
  - The flow simulator screenshot shows "Hello **Shwetha**". It's shown small, but readable when zoomed.
  - SPEC's screenshot rule says no client names or real customer messages. These look like test data, but I can't tell.
- **Copy you may want to refine** (SPEC says you might): the salescamp lesson, "What I learned" (wizex), and the two-sides step captions. All are in `site.ts`.
- `kidsMart.results` in `site.ts` is still `TODO(Ron)`; fill it after go-live. The page switches from goals to results automatically.
- Flip `wizex.productLive` once chat.bigbytes.org is live.
- For Phase 5's accessibility pass: Lighthouse flags the nav brand link ("RMS" visible, but its `aria-label` doesn't contain "RMS"). It doesn't affect scores today. I didn't touch it because `Nav.astro` is in the Phase 3 stash.

### Next
- Finish Phase 3 (from the stash), then Phase 5 (SEO/OG/404/favicon polish).

---

## Phase 2 — Hero waveform (overnight run, 2 Dec 2026)

### Status: done on `overnight-build`. Not merged, not pushed.

### Done
- **`src/scripts/hero-waveform.ts`**: one `<canvas>` in a band at the bottom of the hero. It draws 4 layered lines (two sines + low-frequency
  value noise, slightly offset), stroked with the sunset gradient built from the `--teal / --amber / --coral` tokens.
  - **Idle:** slow travel plus a gentle "breathing" amplitude. On load the lines grow from flat to full over ~1.4 s, and the canvas fades in.
  - **Pointer:** amplitude swells around the pointer's x (Gaussian falloff, smoothed). Inside the swell a fine high-frequency
    component appears, so it reads as "louder audio". A faint spectrogram-like column of dots is left where the pointer passes and fades over ~1.1 s.
  - **Touch:** dragging on the hero does the same, using passive touch listeners, so page scrolling stays native.
  - **Scroll hand-off:** as the hero scrolls away, the amplitude calms and the four lines converge into a single line (fully calm at 70% of the hero).
  - **Reduced motion:** drawn once, statically. No rAF loop, no pointer or scroll response, and the headline is shown immediately.
  - **Perf:** DPR capped at 2. The rAF loop runs only while the hero intersects the viewport and the tab is visible. The canvas
    resizes with a ResizeObserver and repaints on theme toggle (MutationObserver on `data-theme`).
- **Headline entrance:** words rise + fade with a 40 ms stagger. The eyebrow comes first; sub, status pill and CTAs follow
  (700 ms, `--ease-out`). Phones hide the `scroll` cue, because it sat on top of the waveform there.
- **`scripts/check-hero.mjs`**: smoke test for drawing, idle animation, DPR, pointer swell, frame time, scroll, off-screen
  pause/resume, theme repaint, hidden-tab pause, reduced motion and phone touch drag.
  `shots.mjs` now waits 1.8 s so the entrance has finished before the first screenshot.

### Verification
- `npx astro check` ✓ (0 errors, 0 warnings, 0 hints) · `npm run build` ✓
- `node scripts/check-hero.mjs`: **23/23 pass**. That includes 16.7 ms/frame while animating (headless Chromium), 0 rAF callbacks while
  off-screen or in a hidden tab, a static canvas under reduced motion, and a 780 px backing store for a 390 px canvas at DPR 3 (cap works).
- `node scripts/check-theme.mjs`: 14/14 still pass.
- Screenshots in `.screenshots/phase-2/` (plus interaction shots in `.screenshots/hero/`: pointer swell dark/light, mid-scroll
  convergence, reduced motion, phone touch drag) reviewed. Fixed after looking: the waveform was too timid on desktop (amplitude 22 → 30 px,
  back lines a little stronger), the `scroll` cue overlapped the waveform on phones (now hidden below 768px), and the swell's
  fine detail was a bit spiky (toned down).
- **Lighthouse (home, preview build):** mobile: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100.
  Desktop: 100 · 100 · 100 · 100.
- **Home JS:** one module, 2.1 kB gzipped.

### Decisions made overnight
- **No GSAP / SplitText yet.** I used a CSS animation for the headline entrance on words split at build time in `Hero.astro`, instead of SplitText.
  The visual is the same (words rise + fade, 40 ms stagger, ease-out). The reasons:
  - the H1 is in the HTML from the first paint (no JS needed to show it, no re-layout when a script splits it)
  - it runs on the compositor
  - it keeps LCP and the JS budget intact (~40 kB of GSAP for one entrance)
  The waveform is a plain rAF loop, and its scroll hand-off reads `scrollY` with a passive listener (this also works with Lenis, which drives native scroll).
  GSAP + ScrollTrigger come in with Phase 3, where pinning and scrubbing actually need them.
- The waveform lives in a band at the bottom of the hero (`--wave-h`), not behind the headline, so the copy is never on top of moving
  lines. The top of the band is masked, so swells that rise towards the CTAs fade out.
- The headline's accent word keeps its gradient because the `.accent` class sits on the animated word span itself (a gradient-clipped
  parent with transformed children can go blank in Chromium).

### TODO(Ron)
- Have a play with the waveform on a real phone (touch drag) and a mid-range Android if you have one. Headless Chromium
  can't tell me what it feels like.
- Everything under Phase 0 and Phase 1 TODO(Ron) still applies.

### Next
- Phase 3: Signal → Value pinned sequence + site-wide motion (SPEC §10).

---

## Phase 1 — All content, static (overnight run, 2 Dec 2026)

### Status: done on `overnight-build`. Not merged, not pushed.

### Done
- **`src/content/site.ts`** now holds every piece of home-page copy from SPEC §5–§6 (hero, Signal → Value, about, experience +
  leadership, work, hackathons, publications, skills, contact), plus `wizex.productLive = false`, `kidsMart.underConstruction`,
  `kidsMart.stages` and the Run → Build skill relations Phase 3 will use. Components hard-code no copy.
- **Layout:** full-width hero → full-width Signal → Value → two columns on desktop ≥1024px (sticky left column with name,
  tagline, section nav that marks the section in view, socials; content on the right) → full-width contact. Single column on phones.
- **Sections:** `Hero`, `SignalToValue`, `Sidebar`, `About`, `Experience`, `Work` (`CaseStudyCard` ×3, `ProjectCard` ×4),
  `Hackathons`, `Publications`, `Skills`, `Contact`, plus small `Icon`, `Accent`, `Rich`, `SectionHeading`, `ConstructionTape` parts.
- **Hero:** added GitHub / LinkedIn / email icon links and the `scroll` cue (1px line, CSS only).
- **Signal → Value:** static version, which is also the reduced-motion end state. Desktop: 5 nodes in a horizontal flow joined by a
  sunset edge. Mobile: vertical flow with a line down the left. It's a real `<ol>`, so screen readers get the five steps in order.
- **Case-study cards:**
  - wizechat: inbox screenshot cropped to the chat area (`sips`, from `assets-inbox`), with the WhatsApp customer view overlapping in a phone frame, plus the wizechat logo (white fills → `currentColor`)
  - Kids Mart: building photo with a light grade and the on-palette construction tape across the lower-left corner
  - Domain adaptation: before/after t-SNE (cloned from `RonnMath03/UDA-mfdwc-wavelet_features`) on a light "paper" frame in both themes
  All images go through `astro:assets` (WebP, responsive widths, lazy). Biggest image shipped: ~48 kB.
- **Contact:** the email button copies the address and shows a "Copied" toast (`aria-live`). If the Clipboard API is missing, it falls back to `mailto:`.
  There's also a separate "Open in mail app" link. LinkedIn, GitHub and Résumé PDF buttons.
- **Tokens:** added theme-invariant tokens (`--screen-bg`, `--device`, `--paper`, `--paper-line`, `--paper-ink`, `--fixed-ink`,
  `--fixed-parchment`) so components still use no raw hex. Shared `.btn`, `.chip`, `.tag`, `.pill-link`, `.card`, `.sr-only` live in `global.css`.
- **Scripts:** `npm run shots` now scrolls the page so lazy images load before the full-page shot. It also saves viewport-height
  slices (`*-full-NN.png`) for review at full resolution. `check-theme.mjs` now also tests copy-to-clipboard (email copied, toast, no navigation).

### Verification
- `npx astro check` ✓ (0 errors, 0 warnings, 0 hints) · `npm run build` ✓
- `node scripts/check-theme.mjs`: **14/14 pass** (no-flash, toggle, persistence, menu, copy-to-clipboard).
- Screenshots in `.screenshots/phase-1/` (390×844 and 1440×900, dark and light) reviewed slice by slice. What I fixed after looking:
  - wizechat card: the contact-panel avatar peeked out above the phone, and the logo chip covered a bubble. The screenshot is now cropped, the panel faded behind the phone, and the bottom edge faded.
  - Kids Mart photo: re-framed so the "Kids Mart" sign is visible
  - t-SNE card: on mobile it was a 4:3 box with a large empty band. It now sizes to its content.
  - Skills: removed the dangling "·" separators at line ends (clipped leading-separator technique)
  - Missing space in "WizeX · BigBytes LLP"; straight apostrophes in the hero sub are now curly
- **Lighthouse (home, preview build):** mobile: Performance 100 · Accessibility 100 · Best Practices 100 · SEO 100.
  Desktop: 100 · 100 · 100 · 100.
- Home JS: still only small inline module scripts (theme, menu, section-in-view, copy). No external bundle. No `TODO` in the built HTML.

### Decisions made overnight
- **Case-study links hidden until Phase 4:** `caseStudiesPublished = false` in `site.ts`. Cards say "Full case study coming soon"
  instead of linking to pages that don't exist yet, and the experience row's "Case study" link is hidden. Phase 4 flips the flag.
- **Section headings** use a mono label style ("01 — About") instead of big headings, so I didn't have to write new copy. Only
  Signal → Value and Contact have display headings, both from SPEC.
- **Signal → Value node values:** SPEC's one-line metrics are split into big number + label + small detail, e.g.
  Signal = "10 scenes / Audio from 6 devices / DCASE TAU 2020". Same facts, no new ones.
- **Experience tags** are always visible for now (hover-reveal is motion, so it waits for Phase 3). They only use tools and skills
  named in SPEC for that role.
- **Construction tape** is static for now. The slow marquee comes in Phase 3, with motion.
- **Sustania** has no image on the home page. Compact project rows are text-only for consistency, and Sustania is styled the quietest.
- The research repo was cloned into `.overnight/clones/` (gitignored). Only the two t-SNE PNGs were copied into `src/assets/work/`.

### TODO(Ron)
- Review the cropped wizechat inbox image (`src/assets/work/wizechat-inbox-chat.png`). It shows your own test conversation only.
- Everything under Phase 0 TODO(Ron) still applies (push the tag, merge, approve the light amber).

### Next
- Phase 2: hero waveform (SPEC §10).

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

PHASE 1: DONE — all home sections built static and responsive from site.ts (hero links, Signal → Value flow, sticky sidebar, about, experience, case-study + project cards, hackathons, publications, skills, contact with copy-to-clipboard); check/build pass, smoke tests 14/14, Lighthouse 100s mobile + desktop

PHASE 2: DONE — hero canvas waveform (idle breathing, pointer/touch swell with spectrogram dots, scroll calm-and-converge, off-screen/hidden-tab pause, DPR ≤ 2, static under reduced motion) + staggered headline entrance; check/build pass, hero tests 23/23, Lighthouse 100s mobile + desktop, home JS 2.1 kB gz

PHASE 4: DONE — three case-study pages (/work/wizex, /work/kids-mart, /work/domain-adaptation): summary cards, scroll-synced two-sides inbox/WhatsApp, animated results chart + table, t-SNE compare slider, count-up results, lazy demo video, phone/browser galleries, build tracker + tape, prev/next, CSS view transitions; check/build pass, case tests 37/37, Lighthouse 100s on all pages (Phase 3 WIP stashed, not done — see PROGRESS)

PHASE 5: DONE — SEO/meta (canonical, OG/Twitter, JSON-LD Person), sitemap + robots, 1200×630 OG image, SVG/PNG/ICO favicons, flat-waveform 404, card focus ring + focus-not-obscured fix, inlined CSS + leaner images; check/build pass, launch tests 103/103, Lighthouse 100s on all pages (404 SEO 63 = intentional noindex) (Phase 3 still in stash)
