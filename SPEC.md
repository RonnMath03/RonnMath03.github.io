# SPEC.md: Portfolio of Ronn Mathew Sino

Site: https://ronnmath03.github.io · Repo: `RonnMath03/RonnMath03.github.io`
Read CLAUDE.md first for stack, rules and verification. This file is **what** to build, the **copy**, and the **phases**.

---

## 1. Positioning

**One line:** working where technology meets business: tech consulting, data, AI & automation.
(Same framing as Ron's LinkedIn headline.)

Ronn has (a) real business execution: as Operations Head of WizeX at BigBytes LLP he ran customer discovery, built the ROI
pitch and project-managed a WhatsApp automation SaaS from architecture to paying customers; he co-founded a travel company; and
he is now building purchasing software for his family's two-branch retail store; and (b) real technical depth: ML research at
IIT Mandi and a final-year project on cross-device audio domain adaptation (MeitY IndiaAI Fellow, first-author IEEE paper),
plus hackathon builds. He's targeting roles like Celonis's (AI) solution / technology consultant: applying data and AI to find
and fix business inefficiencies (process mining / process intelligence).

Every section should reinforce **both halves**: *build* (tech) and *run* (business). Business outcomes lead; tech backs them up.

**Source of truth for facts:** this spec. It was checked against Ron's resume and job-search handover on 2 Dec 2026.
If anything here conflicts with `assets-inbox/resume.pdf`, stop and ask Ron.

## 2. Inspiration (borrow ideas, never copy code or look)
- **Layout:** superseded by §4 (CV-like margin column; no sticky sidebar).
- **Case studies:** marcossaade.github.io: each case study opens with Role, When, Team, Tools, Outcome (as a definition list, see §4). Results first.
- **Publications:** christiansteinmetz.com: compact entries with plain text links "Paper", "Code".
- **Motion quality:** emilkowal.ski, rauno.me: small, precise interactions that answer what the visitor does.
- **Hero tone:** slxmanagement.com/fr: very little above the fold.
- Distinctiveness: the audio waveform hero + "Signal → Value" sequence must make this unmistakably *not* a Brittany-Chiang clone.

## 3. Information architecture
```
/                        Home (one page)
  #hero                  Standout moment 1
  #signal-to-value       Standout moment 2 (pinned scroll sequence)
  #about
  #experience            incl. a small "Leadership" sub-list
  #work                  3 selected-work entries + 4 other projects (text)
  #hackathons            compact strip
  #publications
  #skills                "Build" | "Run" (+ "Learning")
  #contact
/work/wizex              Case study (wizechat at WizeX)
/work/domain-adaptation  Case study
/work/kids-mart          Case study (under construction)
/404
/resume.pdf              (assets-inbox/resume.pdf, the phone-free web copy)
```
Navigation: the floating bottom nav (§4), items in page order: home mark, About, Experience, Work, Contact. Dark only: no theme toggle. The résumé button lives in the hero.
Order of selected-work entries on the home page: WizeX → Kids Mart → Domain Adaptation (business first, matching the positioning).

## 4. Visual design (final, 2 Dec 2026: "sunset over the sea")

Chosen by Ron on a design canvas after several rounds (artboard "G" for the hero, "Signal → Value on the lagoon" for the
section under it). **This section overrides anything older in this spec or in the current code.** The site is **dark only**:
no light theme, no theme toggle.

**The idea:** the hero is a sunset over the sea. The waves are the audio waveform (Ron's research) and also the sea, and as
you scroll they flow into the Signal → Value process (the business side). Bold in one place, the hero; quiet and well set
everywhere else.

**Ron's review of the first build (2 Dec, afternoon):** the hero and Signal → Value are right (fix alignment and the
scrollbar). For **Experience and every section below it, Ron prefers the design that was already built in Phases 1–5**
(mono dates, tags, link buttons, card layouts) over the new plain version. Keep that design there, with only the changes
listed under "The rest of the page". The top title bar is replaced by a **floating bottom nav** (see "Navigation").

### Still banned (the "tells")
Applies to the hero, Signal → Value and all new work. The existing lower sections keep their current styling as Ron asked
(their mono dates and tags are fine), but their pill shapes become squircles, and the copy rules below apply everywhere.
- Pills, chips, badges, tag lozenges; blinking or pulsing dots; glows; gradient text; gradient washes used as decoration.
- Monospace labels, ALL-CAPS or letter-spaced labels, eyebrow labels above headings, numbered section labels ("01 — About").
  Numbers only where content is a real sequence (the Signal → Value steps, the Kids Mart build stages, the two-sides steps).
- A single accent word in a headline set in italic, another font or a colour.
- " · " meta strings and "→" appended to links or buttons.
- Identical bordered cards with hover lift. Count-up numbers (except the case-study result figures, see §5.3). Fade-and-rise reveals on every section (the one exception is the card reveal in §4 "Final polish"). Magnetic buttons. Smooth-scroll hijacking.
- Emoji. **Em dashes (—) in any site copy** (use a colon, comma, full stop or parentheses; unspaced en dashes only in ranges).
- Clichéd copy ("Let's build something that matters", "passionate", "crafting", "seamless", "leverage").

### Colour (dark only)
| token | value | use |
|---|---|---|
| `--sky` | `#0E2620` | hero sky, nav, footer |
| `--water` | `#0A1D18` | hero sea (night water) |
| `--water-near` | `#18322B` → `#122822` | the strip of sea at the horizon (vertical blend into `--water`) |
| `--lagoon` | `#0B2C2C` | page background from Signal → Value down |
| `--raised` | `#123A38` | the few raised areas (device frames, table header, tooltip) |
| `--line` | `#24504B` | hairlines between repeated entries |
| `--text` | `#EDE8DC` | body text (≥ 11.9:1 on every background above) |
| `--muted` | `#A9B9BE` on lagoon, `#A3B5AC` on sky/water | secondary text (≥ 6.7:1) |
| `--teal` | `#4FB3A9` | links, focus ring, cool end of the waves |
| `--teal-band` | `#2F8F86` | horizon glow, upper stop |
| `--amber` | `#F2A65A` | primary button, key figures, the last Signal → Value step, the feedback curve, construction tape |
| `--coral` | `#E8805E` | horizon glow, lower stop; warm end of the waves |
| `--sun` | `#F7C98B` | the sun and its glints |
| `--sand` / `--foam` | `#E3CFA6` / `#F6EEDF` | the shoreline divider only |

**Blending:** blends are computed in OKLCH, not sRGB, so they stay clean. The water → lagoon blend at the top of Signal →
Value uses these stops: `#0A1D18 0%, #0A1F1A 20%, #0B221F 40%, #0B2725 60%, #0B2A2A 80%, #0B2C2C 100%` over ~320px.
Text contrast is AA or better everywhere. Run `scripts/contrast.mjs` after any change.

### Type
- **Archivo** (variable, with the width axis): the name, section headings, nav, buttons, Signal → Value step names.
  The name: weight 800, `font-stretch: 125%`, ~124px desktop (clamp down on phones), line-height 0.92. Headings: 700–800 at 110–120%.
- **Literata** (keep the static 400, 400 italic and 600 cuts and the ₹ subset already built): body text, the hero lede and paragraph, captions.
- Self-host both via Fontsource. Preload Archivo 800 (the name) and Literata 400. No other fonts. Remove Geist / Geist Mono / Instrument Serif if any remain.
- Sentence case everywhere. Lining tabular figures for dates, tables and results.

### Hero (desktop 1440 × 900; full viewport height, min 720px)
Top to bottom, as on the canvas artboard G:
1. **No top bar.** Navigation is the floating bottom nav (below). The hero starts with the sky.
2. **Name** in Archivo 800, two lines ("Ronn Mathew" / "Sino"), top-left, on the sky.
3. **Horizon glow**: one smooth vertical blend from `--sky` into `--teal-band`, `--amber` and `--coral`, ending at the horizon (~52% of the height). No hard stripes.
4. **Sun**: a flat `--sun` disc (~220px) on the right third, half set into the sea.
5. **Sea edge**: the top of the sea is a long, slow swell (amplitude ~4px, wavelength ~760px), not a straight line and not choppy, with a faint `--sun` line (1.3px, 45% opacity) along it. The sea starts as `--water-near` and blends down into `--water`.
6. **Waves** (the existing canvas waveform): 4 layered lines across the sea just below the horizon, teal → amber → coral → teal along the width, brightest under the sun; a few sun glints (the old spectrogram dots) under the sun.
7. **Text on the sea**, on a 12-column grid: the lede (Literata 27px, 4 columns), the paragraph (Literata 15.5px, 5 columns), and a small definition list (3 columns): Based in: Kochi, Kerala / Available: Now / Previously: WizeX (BigBytes LLP), IIT Mandi.
8. **Actions row** near the bottom, sitting at least 24px above the floating nav (so nothing overlaps on any screen size): a solid `--amber` button "See selected work" (dark text), an outlined `--text` button "Résumé (PDF)", and on the right three 52px square outlined icon buttons: Email (envelope icon), LinkedIn and GitHub (their **official marks** from the free `simple-icons` package, drawn in `currentColor`, each with an `aria-label`). Square corners on all buttons.
9. **Shoreline divider** along the very bottom: a gentle sand-coloured wave (~30px) with a foam line. It's the border between the hero and Signal → Value.

**Alignment (fix from the review; it looked "a bit out of alignment"):**
- Put every hero element on one 12-column grid with the same outer margins as the rest of the page (the Signal → Value heading's left edge is the reference).
- One shared left edge: name, lede and the "See selected work" button. Archivo's large letters carry side bearing, so pull the name left optically (about −0.045em, check it against the lede's left edge in a screenshot at 1440 and 1190).
- One shared right edge: the definition list and the icon buttons.
- The paragraph starts on a grid line (column 6) and the definition list on column 10; the sun's centre sits on the column 10/11 line.
- Vertical spacing on the 8px scale: name → horizon, horizon → text block, text block → actions row, actions row → nav are deliberate and even (no stray gaps; the empty band under the actions row in the first build is too large).
- **Page width (measured in the browser on 2 Dec; this is why the name looked shifted right):** at 1440px the hero, Signal → Value and Experience sit in a 1056px box with ~190px empty on each side, while the approved mockup uses ~80px side margins and a 1280px content width. The big name inside the narrow box reads as pushed in from the left. Fix: one page container for every section, `max-width: 1280px` with side padding `clamp(24px, 5.5vw, 80px)`, so at 1440 the content runs from x≈80 to x≈1360. The lower sections keep their internal layouts but share this outer left edge.
- **Name size as in the mockup:** about 124px at 1440 (scale with the viewport, roughly `8.6vw`, capped for short screens), left-aligned on the shared left edge with the optical pull already measured (−0.07em). It does not need to fill the full width; the sun owns the right side.
- Check at 1440, 1280, 1190 and 390 wide.

**The hero fits the first screen, on every device (Ron's review, 2 Dec).** Measured in the browser at 390×844: the hero is 1144px tall, so the buttons and icons sit ~300px below the fold and the floating nav covers the facts list. Rule: the whole hero (name, scene, lede, buttons, icon row and the shoreline) is visible without scrolling, with its last element at least 24px above the floating nav. Keep `min-height: 100svh` and make the hero exactly the screen height (`height: 100svh`, min 600px), never taller.

**Phones (under 768px wide):**
- Name ~52–56px on three lines (Ronn / Mathew / Sino), as now; less top padding (~32px plus the safe area).
- **No empty band of sea (Ron, 2 Dec).** With the horizon fixed at 33%, a 390×844 screen had ~176px of empty sea between the waves and the lede. Lay the phone hero out from the bottom instead: the text block (lede, facts line, buttons, icons) sits on the bottom, 24px above the nav; the waves sit directly above it (about 32–40px gap between the lowest wave and the lede); the horizon sits directly above the waves; the sky and its glow take whatever height is left between the name and the horizon. So the horizon lands at roughly 45–48% on a 390×844 phone and higher on short phones, with no fixed percentage. The sun (~120px, right side) stays half set into the sea at the horizon.
- Under the waves, in this order: the lede (Literata ~20px, 3 lines); one short muted line `Based in Kochi, Kerala. Available now.` (Literata 15px); the two buttons side by side in one row ("See selected work" and "Résumé (PDF)", each half width, 48px tall; the shorter "Selected work" label only below 380px wide); the three icon buttons in one row (44px).
- **No paragraph and no facts list on phones.** Remove the phone-only intro block added under the hero shoreline: on phones the paragraph and the full facts list are not shown anywhere (the About section already says the same, and the facts line above covers location and availability). Signal → Value starts directly with its heading again. On tablet and desktop the hero keeps the paragraph and the facts list as now.
- Short phones (height under 700px, e.g. 375×667): shrink the name to ~46px; the bottom-anchored layout shortens the sky by itself. If it still doesn't fit, the icon row may drop below the fold, nothing else.
- Check at 390×844, 375×667, 412×915 and 360×780, plus 768×1024, 1280×720 and 1440×900, with screenshots. In each one the nav must not cover any hero text.

**Hero copy:** lede `I work where technology meets business: tech consulting, data, AI and automation.` Paragraph `I project-managed a WhatsApp automation product from architecture to paying customers in four months, did ML research at IIT Mandi, and I'm now building purchasing software for my family's baby and kids store.`

### Navigation: floating bottom nav, "liquid glass" (replaces the top title bar)
- A **pill-shaped glass bar** floating at the bottom centre of the viewport (24px from the bottom, plus `env(safe-area-inset-bottom)`), on every page.
- Items, **in the same order as the sections on the page** (Ron, 2 Dec: the old order Work, Experience, About looked out of order): a **home mark**, then About, Experience, Work, Contact (Archivo 600, 15px), and a small "Résumé" item at the end (dropped on phones if it doesn't fit, as below). If the page order ever changes, the nav order changes with it.
- **Home mark** (Ron asked for a way back to the hero): the first item is a small monogram "R" in Archivo 800 at 125% width (the name's face), in `--text`, inside a 44px square item, `aria-label="Back to top"`. It links to `#hero` (on case-study pages it links to `/` and replaces the "Home" text item). The lens sits behind it while the hero or Signal → Value is the current section. Not a sun or any other picture. Use the same "R" for the favicon in step 4 so the mark and the tab icon match.
- **Glass material:** fill `rgb(14 38 32 / 0.55)`; `backdrop-filter: blur(18px) saturate(160%)` (with the `-webkit-` prefix); a 1px inner border `rgb(255 255 255 / 0.14)`; a thin specular highlight along the top inner edge (a 1px inset light line, 0.25 opacity); a soft shadow `0 8px 32px rgb(0 0 0 / 0.35)`. Height ~56px, horizontal padding 8px, items 44px tall.
- **Active section:** a smaller glass "lens" pill (`rgb(237 232 220 / 0.12)` with its own 1px highlight) sits behind the current section's item and glides to the next item as you scroll (transform only, ~320ms, `cubic-bezier(0.22, 1, 0.36, 1)`). `aria-current="location"` on the active link.
  - **Bug to fix (measured 2 Dec at 390px):** the lens sits ~8px to the left of the active item (for "Contact" it covers 260–336 while the link is 269–346), so the text looks pushed against its right edge. Cause: `clipFor()` in `Nav.astro` uses `a.offsetLeft`, which is measured from the `<ul>` (its offset parent), not from the bar, so it misses the bar's 8px side padding. Fix: measure from the bar, e.g. `const b = bar.getBoundingClientRect(), r = a.getBoundingClientRect(); left = r.left - b.left - bar.clientLeft; right = b.right - r.right - bar.clientLeft;`, and recompute on resize and after fonts load (`document.fonts.ready`). Check that the lens is centred on each of the four items, with equal space left and right of the text, at 360, 390 and 1440 wide.
- Text inside stays readable over every background (hero sky, sun, sea, lagoon): check AA with the blur on; increase the fill opacity if any spot fails.
- Fallbacks: no `backdrop-filter` support, or `prefers-reduced-transparency: reduce` → solid `--sky` fill. Reduced motion → the lens jumps without gliding.
- Phones: the same bottom pill (thumb-friendly). If the items don't fit at 360px, drop "Résumé" from the bar (it's in the hero) before shrinking text below 14px.
- Keyboard: a "Skip to content" link stays first in the tab order; the nav is a `<nav aria-label="Primary">`.
- Development only: disable Astro's dev toolbar (`devToolbar: { enabled: false }` in `astro.config.mjs`), because it sits at the bottom centre and covers the nav while Ron reviews.

### Signal → Value (the section under the hero)
- Background: the OKLCH blend from `--water` into `--lagoon` (above), then `--lagoon`.
- Heading "From signal to value" (Archivo 800, 120%, ~52px) and the line `How I worked at WizeX (BigBytes LLP): from the first conversation with a business owner to a paying customer, and back again.`
- **The main wave**: one smooth line (5px, teal → amber → coral gradient) with a faint parallel line under it, crossing the full width. **Five steps** sit on its crests and troughs as small cream dots (the last one larger and `--amber`). Labels alternate above and below the line: step number and name in Archivo 700, one line of detail in Literata:
  1 Talk to owners: About 20 small businesses
  2 Map the workflow: Enquiries, bookings, follow-ups
  3 Build the ROI case: Automation at 18% of the cost of a hire, an 82% saving
  4 Project-manage the build: Architecture to live customers in 4 months
  5 Live and paying (amber): 16 active clients, ₹11.7 lakh ARR
- **The feedback curve**: ONE simple curve (a single cubic arc, 3.5px, `--amber`, round caps) from step 5 dipping below the main wave and rising back into step 2, ending in a small open arrowhead. Nothing else on it: no second line, no wiggles. Below its lowest point, one italic sentence in `--sun`-ish amber: `Feedback and new requirements from live clients flowed back into the next round of workflows.`
- Footnote: `Client and revenue figures are across WizeX.`
- **Shoreline at the bottom:** the section ends with the same shoreline divider as the hero (sand wave ~30px with the foam line), as a continuation of it. The shoreline is the transition device between the hero, Signal → Value and the rest of the page.
- This **replaces** the earlier Signal → Value design (the Signal/Model/Product/Customers/Value nodes). The research story now lives in the hero waves and the domain adaptation case study.
- Phones: the wave runs vertically (top to bottom) with labels to the right; the feedback curve becomes a curve on the left side going back up from 5 to 2.
- **Bug seen on 2 Dec at ~800px wide:** the vertical line starts at the top of the section and runs through the heading and intro paragraph. The line must start below the intro (at step 1's dot) at every width, and the layout switch between the horizontal and vertical versions must not leave a width where they overlap text. Check 768, 800, 900 and 1024 wide.

### The rest of the page (Experience and everything below: keep the existing design)
- **Keep the Phase 1–5 design** of Experience, Selected work, Other projects, Hackathons, Publications, Skills and Contact as it is now: margin-column dates in the mono face, role and org line, bullets, link buttons, tag rows, cards where they exist. Ron likes it.
- **Undo the Phase 6 restyle of the WizeX experience entry** so it matches the other entries again.
- **Minor changes only:**
  - Every pill shape (tags, link buttons such as "GRL code", chips, small badges) becomes a **squircle**: `border-radius: 12px` plus `corner-shape: squircle` where supported (progressive enhancement; browsers without it show the rounded rectangle). Small tags: 10px. Nothing in these sections stays fully round-ended.
  - Recolour to the final palette: background `--lagoon`, tag fill `--raised`, tag text `--teal`, borders `--line`. Body text stays Literata; the mono face stays for dates and tags.
  - Copy rules still apply: no em dashes in copy.
- Background `--lagoon` down to the footer.
- **Shoreline as the section breaker** (Ron, 2 Dec): use the shoreline divider between the major groups of the page wherever it works, not only under the hero and Signal → Value. Suggested breaks: after Experience, after the work group (Selected work, Other projects, Hackathons), and before Contact. Not between small sub-sections inside a group, and not twice in a row on screen. Vary the wave's phase a little each time so the breaks don't look stamped. Foam drifts only while on screen. On case-study pages use it once or twice at natural breaks (for example before Results).
- Construction tape on Kids Mart stays.
- **Footer as a bookend:** a thin horizon strip (the same glow blend, ~40px tall) with the shoreline line above it, then the footer text on `--sky`.
- **Scrollbar** (fix from the review; it looked odd next to Signal → Value): the page must scroll on the document itself, never on an inner wrapper (check that `html`/`body` aren't creating a second scroll container, e.g. through `overflow` on a layout wrapper, and that ScrollTrigger uses the window as its scroller). Style the native scrollbar to blend: `scrollbar-width: thin; scrollbar-color: rgb(169 185 190 / .45) transparent;` on `html`. No custom scrollbar widgets.
- Case-study pages: the same palette; a short header band on `--sky` with the name of the case study in Archivo and a thin horizon glow strip under it; content on `--lagoon`.

### Length and navigation pass (Ron's review, 2 Dec evening; do this before step 3)
Ron: "the work and experience sections feel too long and tiring to scroll, there's too much text, especially on mobile." Measured in the browser on 2 Dec (after step 2): the home page is **13,076px tall on a 390×844 phone (15.5 screens)**. Experience is 2,912px (3.5 screens) and Work is 3,038px (3.6 screens). On desktop at 1440×900 the page is 11,814px; Work is 3,080px because the selected-work cards sit in the narrow column next to the sticky sidebar. The same WizeX facts appear five times (hero, Signal → Value, Experience, the wizechat card, the case study).
**Target:** the phone page at most ~9,500px (about a third shorter), Experience under ~1,600px and Work under ~2,000px on a 390×844 phone. Measure before and after and report the numbers. The look of the entries (mono dates, tags, link buttons, cards) stays; what changes is the amount of text and the layout around it.

**1. Experience: shorter entries (this copy replaces §6 Experience).** The detail lives in Signal → Value and the case studies, so the timeline only needs the headline facts.
1. **Operations Head, WizeX**, BigBytes LLP, Dec 2025 – Sep 2026
   - Ran customer discovery with ~20 small-business owners and built the ROI case we sold on: automation at ~18% of the cost of hiring an extra employee.
   - Project-managed wizechat, our WhatsApp automation product, from architecture to live customers in 4 months. Across WizeX: 16 active clients, ₹11.7 lakh ARR.
   - Automated internal expense, accounts and work tracking with Google Apps Script and Gemini.
   - Links: Case study (/work/wizex), BigBytes. (wizeflow and the salescamp pilot go in its "More", point 4.)
2. **Research Intern (team lead)**, Indian Institute of Technology Mandi, Feb 2025 – Jun 2025
   - Reduced "device shift", the accuracy drop when audio comes from a different recorder: +12.2% (GRL) and +5.6% (CST) on unseen devices (DCASE TAU 2020), with PyTorch pipelines on PaSST over 16.9k+ clips.
   - Links: GRL code, CST code.
3. **Co-Founder**, TripAmigo, Apr 2024 – Jun 2025
   - Sold custom tours to ~20 colleges (60+ travellers each), and built and ran the company website, tripamigo.in.
   - Link: tripamigo.in.
4. **Vice President**, Kerala Management Association, RSET Chapter, Sep 2024 – Dec 2025
   - Led 5+ events bridging engineering and management students, and supported delegate management at the 42nd KMA Annual Management Convention.
5. **B.Tech, Computer Science & Business Systems**, Rajagiri School of Engineering & Technology, Oct 2022 – May 2026: one line, `CGPA 8.34. MeitY IndiaAI Fellowship (₹1,00,000) for final-year research.`
- Remove the separate "Products:" line and the muted tools lines.
- **Tag rows ("skills used") move inside "More" below 768px** (point 4). On desktop keep them visible, at most one row per entry (trim to the 4–5 most relevant tags).
- Leadership sub-list stays as it is (it's already short).

**2. Work: lighter on phones, wider on desktop.**
- **Desktop (≥1024px): remove the sticky left sidebar** (name, tagline, section list and icons). The bottom nav now does its job, so the sidebar is a second navigation with a different order, and it squeezes the content into a narrow column. Experience keeps its date margin column inside the 1280px page container. Ron liked the entries, not the sidebar; if he wants it back, it's one revert.
- **Selected-work cards on desktop:** image on the left (about 55%), text on the right, one card per row, so each card is about one image tall (~380px) instead of image-above-text (~1,000px). The wizechat and Domain Adaptation cards keep image left; Kids Mart flips to image right, so the three alternate.
- **Selected-work cards on phones:** image above text, but the image at 16:9 and at most ~210px tall; the outcome row is a single line (wrap allowed only at 360px); "Read case study" stays.
- **Other projects:** compact on every size: title and its context on one line, **one sentence**, links, and a "More" toggle (point 4). Tag rows move inside "More" below 768px. Copy (replaces §6 "Other projects"):
  - *Voice Scam Shield* (Hack-Nation Global AI Hackathon, Aug 2025): `I built the backend of a scam-call detector that combines voice-deepfake detection, Whisper transcription and scam-phrase rules into one risk score; Roshan Sherry built the frontend.` Link: Code.
  - *FoodFit* (Hacksus'25, team lead): `A full-stack ML web app, built in 24 hours, that tracks food consumption and predicts waste.` Link: Code.
  - *TripAmigo website* (co-founder): `The production site for the travel company I co-founded.` Links: Live, Code.
  - *Sustania* (team lead, Jul – Nov 2024): `An Arduino IoT irrigation system with a React dashboard and a scikit-learn model.` Link: Code. (Still no accuracy figure and no paper link.)
- **Fold Hackathons into Other projects** and remove the Hackathons section: the two hackathon builds already name their hackathon above, and HackQuest'25 is in Leadership. End Other projects with one muted line: `Also took part in AI Builders Lab Bootcamp, Reply Code Challenge, GenCyS CTF, Hacktivate and HacKernel 2.0.` Remove Hackathons from any nav or list; the numbered section labels renumber in page order.

**3. Leftovers from step 2 (fix in this pass):**
- Contact heading becomes `Contact` with the §6 line under it (`I'm looking for roles where technology, data and business decisions meet: tech consulting, AI and automation, process intelligence. Email is the fastest way to reach me.`). Remove the gradient accent word and the gradient background washes there.
- Remove every em dash from the copy now (not in step 4), e.g. "Process Mining Fundamentals, Celonis Academy (in progress)". Use a colon, comma or parentheses.
- Keep as they are (part of the Phase 1–5 look Ron chose): the numbered section labels and the subtle card hover. Only renumber the labels after removing Hackathons.

**4. Details on demand (Ron, 2 Dec): "More" inside each entry.** The short copy above is what everyone sees, and every key number stays in it (recruiters skim and most won't open anything). The supporting detail that isn't repeated elsewhere goes behind a small toggle at the end of the entry:
- Native `<details>`/`<summary>` (no JS needed, works with the keyboard and screen readers, the text stays in the HTML for search). The summary is a small squircle link button reading "More", which changes to "Less" when open. Opening is instant; the revealed content may fade in (opacity, 200ms). No height animation, no modal, no separate page.
- On phones, the tag row of each entry moves inside its "More" (instead of being hidden). On desktop the tag row stays visible and "More" holds only the extra text.
- What goes inside (only what isn't already shown above it):
  - WizeX: `Planned milestones, delegated work across the tech team, and managed domains and hosting on DigitalOcean and Cloudflare.` `wizeflow, a customisable clinic workflow-management product: 2 clinic clients.` `salescamp, a short outbound sales pilot, run in-house to win customers for wizechat and wizeflow: trained callers with scripts and a progress-tracking web app; ~10 demos and 2–3 paid conversions. It didn't fully work out: cold outbound was slow to convert.`
  - IIT Mandi: `Built modular Python/PyTorch pipelines over 16.9k+ audio clips using PaSST, a pretrained audio transformer, and validated the methods first on SVHN → MNIST (92.5% target accuracy).`
  - TripAmigo: `Designed itineraries, streamlined trip-planning workflows and ran digital marketing.`
  - Voice Scam Shield: `A FastAPI service combining voice-activity detection, Whisper transcription, AASIST-L voice-deepfake detection and scam-phrase rules into one risk score (Safe, Suspicious or Scam). Roshan built the mobile-first frontend.` plus its tags.
  - FoodFit, TripAmigo website, Sustania: their tags only (FoodFit also `Aimed at UN SDG 12, responsible consumption.`).
  - KMA and Education: no "More" (nothing to add).
- Closed is the default on every size. Height targets above are measured with everything closed.

**Check:** 390×844, 360×780 and 1440×900 full-page screenshots before and after, plus the page height and each section's height in a table. Nav: the lens sits on the home mark in the hero and on the right item in every section, in page order.

### Length pass, round 2 (Ron, 2 Dec: "not sure the cutting was effective enough")
Measured in the browser after step 2b at 390×844: the page went from 13,071px to **10,883px (12.9 screens)**, only 17% shorter. The cuts were at the edges; the real repetition is still there. Section heights on the phone: About 1,068, Experience 1,956 (the WizeX entry alone 492), Work 2,544, Skills 1,423, Contact 674. Desktop (9,587px) is fine and should not change except where noted.
**Target:** the phone page under ~9,300px, with these four changes. Report the same height table again.

1. **About: say why, not what (about −450px on phones; applies to every size).** About's second paragraph retells WizeX, TripAmigo, IIT Mandi and Kids Mart, all of which follow directly below it. New copy (replaces §6 About):
   > I studied Computer Science & Business Systems because I grew up in a business family and kept seeing how much better a business runs when the people building its technology understand the business. That's the work I want to do.
   >
   > Right now I'm building purchasing software for my family's baby and kids store and learning process mining, because finding where a process leaks time and money is exactly the problem I like.
   >
   > Off the keyboard: trekking, competitive 10K and trail runs, long cycling rides, and any trip that ends somewhere green.
   Keep the facts row under it as it is.
2. **Experience: one more cut (about −450px on phones).**
   - WizeX visible bullets become two: `Ran customer discovery with ~20 small-business owners, built the ROI case we sold on (automation at ~18% of the cost of a hire) and project-managed wizechat, our WhatsApp automation product, from architecture to live customers in 4 months.` and `Across WizeX: 16 active clients, ₹11.7 lakh ARR.` The Apps Script and Gemini bullet moves into its "More", before the wizeflow and salescamp lines.
   - **Move the KMA Vice President entry into Leadership** (it is a student leadership role, like the others there). Experience then has WizeX, IIT Mandi, TripAmigo and Education.
   - **Leadership becomes three one-line entries** (role and organisation, dates in the mono face, then one short clause), no paragraphs:
     - Vice President, Kerala Management Association, RSET Chapter (Sep 2024 – Dec 2025): `5+ events bridging engineering and management students.`
     - Chairperson, RSET Astronomy Club (May 2025 – Apr 2026): `live data workshops on the NASA Exoplanet Archive, MAST and Galaxy Zoo.`
     - Organizer, HackQuest'25 (Oct 2025): `a 24-hour hackathon at RSET.`
3. **Skills on phones: Build and Run as two tabs (about −650px on phones).** Below 768px, show a two-button segmented control ("Build" and "Run", squircle, the active one filled `--raised` with `--text`), with Build selected first; only the selected column is shown. Use real tab semantics (`role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`, arrow keys move between tabs); both panels stay in the HTML. Switching is instant with a 150ms opacity fade. On tablet and desktop nothing changes: both columns side by side, and the Build ↔ Run highlight stays. Also, on every size, remove the "Events & community" group from Run (it repeats Leadership) and set the Learning box as two plain lines without the box on phones.
4. **Nothing else.** The selected-work cards, Other projects, the body text size and the hero stay as they are (Claude Code's options b and d are not taken; a is replaced by the tabs above, c by the Leadership change).

### Education as its own block (Ron, 2 Dec: "it looks blended in")
After 2c the phone page is 9,679px (11.5 screens, from 15.5), which is accepted; don't chase the remaining ~375px. One more change: Education is still drawn as a fifth timeline entry, identical to the jobs, with only a tiny "Education" label, so it reads as another job.
- Take Education out of the timeline. The timeline is jobs only: WizeX, IIT Mandi, TripAmigo.
- Under the timeline, two blocks in the same boxed style the Leadership block already uses, each with its small heading: **Education** first, then **Leadership**. On desktop (≥1024px) they sit side by side in two columns of equal width; below that they stack (Education on top).
- Education block content: `B.Tech, Computer Science & Business Systems` (Archivo 700), `Rajagiri School of Engineering & Technology` (Literata), `Oct 2022 – May 2026` (mono dates, as elsewhere), then one line `CGPA 8.34. MeitY IndiaAI Fellowship (₹1,00,000) for final-year research.` No "More", no tags.
- The section heading stays "Experience". The page and section heights should not grow on phones (report them); on desktop Experience should get shorter because the two blocks sit side by side.

### Final polish (Ron's review after step 4, 2 Dec night)
Measured in the browser at 390×844 and 1440×900.
1. **Card motion back (Ron: "it lost some animation like the slightly bouncy cards").** Phase 3 removed the scroll reveals, where cards and entries rose in with a stagger, and on phones the cards now have no motion at all (the hover lift only runs with a mouse). Bring back one reveal, for cards and entries only, as the one exception to the reveal ban:
   - What moves: the three selected-work cards, the four Other projects entries, the three Experience timeline entries, the Education and Leadership boxes, and the Publications entry. Headings, paragraphs, About, Skills and Contact do not.
   - How: each rises 16px and fades in (opacity 0 → 1, translateY 16px → 0) once, when about 15% of it is in view, over 650ms with a gentle overshoot, `cubic-bezier(0.34, 1.4, 0.64, 1)` (it settles about 1–2px past its place and back, "slightly bouncy", never a wobble). Items that enter together stagger by 70ms.
   - Safe by default: everything is visible without JavaScript; the hidden start state is only applied by a class the script adds before first paint, and anything already in view on load shows immediately. `prefers-reduced-motion: reduce` → no reveal. Transform and opacity only.
   - Touch: on touch screens, cards and entries with a link get a press response, `scale(0.985)` while pressed, 120ms, released with the same overshoot curve. The desktop hover lift stays as it is.
2. **Contact and the footer fit one screen.** Now Contact is 674px plus the footer 316px on a phone (about 990px on an 844px screen, with the nav covering the bottom 100px), and 630 + 262px on desktop. Make Contact plus the footer one final screen: at 390×844, 360×780 and 1440×900 the Contact heading, line, email button, links and the whole footer are visible at once when scrolled to the bottom, with the footer text clear of the nav.
   - Tighter Contact: less top padding (about 48px on phones, 80px on desktop), heading ~40px on phones; the LinkedIn, GitHub and Résumé buttons in one row (wrapping only below 380px); "Open in mail app" on the same line as the copy button where it fits.
   - Tighter footer: the glow strip 24px, the copyright line and the links in one compact block, and bottom padding just enough to clear the nav (nav height + 16px + `env(safe-area-inset-bottom)`).
   - Report the combined height at the three sizes.
3. **Construction tape covers the photo edge to edge.** On desktop the tape runs x 721–1189 while the photo spans 778–1349: it starts outside the photo and stops 160px short. On phones it stops ~40px short of the right edge. Put the tape inside the photo's frame (clipped by it), make it about 130% of the photo's width and centred so that after the −4° rotation it runs off both edges, and keep it across the lower third of the photo. Same on the Kids Mart case-study page if the same component is used there.
4. **Section separation by background bands.** Add one token, `--lagoon-deep: #092424` (OKLCH lightness 0.03 below `--lagoon`; text 13.3:1, muted 8.0:1, teal 6.5:1), and alternate the major groups on the home page:
   - Signal → Value: `--lagoon` (as now); About: `--lagoon-deep`; Experience: `--lagoon`; Work (Selected work and Other projects): `--lagoon-deep`; Publications and Skills: `--lagoon`; Contact and the footer: `--sky`, so the page ends where it began.
   - Where a shoreline break sits on a boundary, the shoreline is the edge between the two tones. Where there is no shoreline (About → Experience), blend the two tones over about 64px in OKLCH, never a hard line.
   - Run `scripts/contrast.mjs` on both tones. Case-study pages: alternate the same way between their main sections only if it reads well; otherwise leave them.

## 5. Motion (suits the sea; only these things move on their own)

Principle: everything moves like water: slow, eased, continuous. The hero and Signal → Value are the two orchestrated
moments; everything else is static unless the visitor acts. Animate only `transform`, `opacity`, `clip-path`,
SVG `stroke-dashoffset`, and canvas drawing. **`prefers-reduced-motion: reduce` shows every final state with no motion.**

### 5.1 Hero
- **Arrival (once, ~1.6s, `cubic-bezier(0.22, 1, 0.36, 1)`):** the sun rises ~24px into place while the horizon glow
  fades up from 60% to 100% opacity; the waves grow from flat to full (the existing waveform intro). The name and text are
  on screen from the first paint (no word-by-word entrance).
- **Idle:** the waves keep their slow travel and breathing. The sun glints twinkle gently (opacity only, staggered, 3–5s cycles).
  The shoreline foam lines drift sideways very slowly (one full cycle ~20s, a repeated path translated in x), only while on screen.
- **Pointer / touch:** the existing swell under the pointer stays (the "louder sound" effect); the glints brighten near it.
- **Scroll (scrubbed, no pin):** as the hero leaves, the sun sinks ~40px and the glow dims ~30% (sunset continuing),
  the waves calm and converge into one line, which hands off into Signal → Value's main wave.
- Off-screen or hidden tab: pause everything (already built for the canvas).

### 5.2 Signal → Value (rebuild the Phase 3 sequence in this new form)
- Desktop: pin for ~150vh. The main wave **draws left to right** with scroll (`stroke-dashoffset`). Each step's dot appears
  (scale 0.6 → 1, 300ms) and its label fades in as the line reaches it. Figures are final from the start (no counting).
- After step 5 lands, the **feedback curve draws from 5 back to 2** (~0.8s eased), then its arrowhead appears, then the italic sentence fades in.
- Afterwards, small `--sun` dots travel slowly along the main wave (one every few seconds), and occasionally one rides the
  feedback curve back to step 2. Small, slow, no glow.
- Phones: no pin; the vertical line draws as you scroll; the feedback curve draws once step 5 is on screen.
- GSAP + ScrollTrigger, loaded only on the home page.

### 5.3 Small responses (UI, 150–250ms, ease-out)
- Amber button: background lightens slightly on hover, presses down 1px on active. Outline buttons: fill with `--text` and the text turns dark.
  Icon buttons: same fill swap. Links: underline thickens.
- Construction tape marquee: slow, pauses on hover.
- Bottom nav: the lens glides between items as you scroll (see "Navigation"); on hover an item's text brightens to `--text`.
- The compare slider, video, two-sides steps and copy-email behaviour stay as built.
- **Count-up on the case-study result figures (Ron likes it, 2 Dec; the one exception to the count-up ban):** the big figures in /work/wizex Results and the Domain Adaptation headline may count up, with these safeguards so a wrong number is never what someone takes away:
  - The final figure is in the HTML from the first paint (no-JS visitors, search engines and link previews see the real number); the script only animates after the figure is at least 60% in view, once per page load.
  - Duration 700–900ms, ease-out (`cubic-bezier(0.22, 1, 0.36, 1)`), counting from 0 (or the "from" value for 53.9% → 65.5%) to the exact final value, ending on exactly the same formatting (₹11.7L, ~20, 82%).
  - Screen readers hear each figure once, as its final value: the animated digits are `aria-hidden="true"` and a visually hidden copy holds the final text.
  - `prefers-reduced-motion: reduce` → no counting, final values only.
  - Nowhere else on the site: no count-ups on the home page.

### 5.4 Not allowed
Section fade-ins (cards and entries only may rise in, §4 "Final polish"), count-ups (the one exception is in §5.3), hover lifts, magnetic buttons, parallax on content, smooth-scroll libraries, cursor followers.

## 6. Section copy

### About
> I studied Computer Science & Business Systems because I grew up in a business family and kept seeing how much better a
> business runs when the people building its technology understand the business. That's the work I want to do.
>
> At WizeX (BigBytes LLP) I sat with small-business owners, mapped how they handled customers on WhatsApp, built the ROI case
> we sold on, and project-managed our product from architecture to paying customers in four months. Before that I co-founded
> TripAmigo, a college-travel company, and did ML research at IIT Mandi and in my final-year project, work that earned a MeitY
> IndiaAI Fellowship and a first-author IEEE paper. Right now I'm building purchasing software for my family's two-branch
> baby and kids store, and learning process mining, because finding where a process leaks time and money is exactly the
> problem I like.
>
> Off the keyboard: trekking, competitive 10K and trail runs, long cycling rides, and any trip that ends somewhere green.

End the About text with one plain sentence of facts: `B.Tech in Computer Science & Business Systems from RSET (2026, CGPA 8.34), MeitY IndiaAI Fellow, first-author IEEE paper.`

### Experience (dates and place in the margin column; role and org, then 2–5 bullets, then a muted tools line)
1. **Operations Head, WizeX, BigBytes LLP**, Dec 2025 – Sep 2026. Products: wizechat (main), wizeflow, salescamp.
   - **wizechat** (WhatsApp automation for small businesses): ran discovery with ~20 non-technical owners, mapped their customer workflows and designed automations to fit. Across WizeX: 16 active clients, ₹11.7 lakh ARR.
   - Built the ROI case at the core of the sales pitch: automation cost ~18% of hiring an extra employee, an 82% saving.
   - Project-managed the build from architecture to live customers in 4 months: planned milestones, delegated work across the tech team, and managed domains and hosting on DigitalOcean and Cloudflare.
   - **wizeflow**, a customisable clinic workflow-management product: 2 clinic clients. **salescamp**, a short outbound sales pilot: trained callers with scripts and a progress-tracking web app; ~10 demos, 2–3 paid conversions.
   - Automated internal expense, accounts and work tracking in Google Sheets with Apps Script and Gemini.
   - Links: case study → /work/wizex · [BigBytes](https://bigbytes.org)
2. **Research Intern (team lead), Indian Institute of Technology Mandi**, Feb 2025 – Jun 2025
   - Reduced "device shift", the accuracy drop when audio comes from a different phone or recorder than the training data: +12.2% (GRL) and +5.6% (CST) on unseen devices over a no-adaptation baseline (DCASE TAU 2020).
   - Built modular Python/PyTorch pipelines over 16.9k+ audio clips using PaSST, a pretrained audio transformer; validated the methods first on SVHN → MNIST (92.5% target accuracy).
   - Links: github.com/UDA-IIT-Mandi/UDA-Gradient-Reversal-Layer · github.com/UDA-IIT-Mandi/UDA-Cycle-Self-Training
3. **Vice President, Kerala Management Association, RSET Chapter**, Sep 2024 – Dec 2025
   - Led planning and coordination of 5+ events bridging engineering and management students; supported delegate management at the 42nd KMA Annual Management Convention 2025.
4. **Co-Founder, TripAmigo**, Apr 2024 – Jun 2025. A college tours company in Kochi.
   - Sold custom tours to ~20 colleges (60+ travellers each), designing itineraries and streamlining trip-planning workflows.
   - Built and deployed the company website, tripamigo.in, and ran digital marketing.
5. **Education: B.Tech, Computer Science & Business Systems, Rajagiri School of Engineering & Technology**, Oct 2022 – May 2026. CGPA 8.34. MeitY IndiaAI Fellowship (₹1,00,000) for final-year research.

**Leadership** (compact sub-list under the timeline)
- Chairperson, RSET Astronomy Club (May 2025 – Apr 2026; earlier Operations Co-Lead and Acting Chairperson). Ran live data workshops on the NASA Exoplanet Archive, MAST and Galaxy Zoo.
- Organizer, HackQuest'25: core organizing team for a 24-hour hackathon at RSET (Oct 2025).

### Work
Three selected-work entries (large image, title link, one sentence, one plain outcome line; see §4), then four other projects as short text entries.

**Selected work** (in this order)
1. *wizechat at WizeX*: "WhatsApp automation for small businesses, from customer discovery to paying customers in four months." Outcome line: "₹11.7 lakh ARR and 16 active clients across WizeX." Visual: `wizechat-inbox-dark.png` cropped to the chat area, with the WhatsApp customer view overlapping in a phone frame; small wizechat logo.
2. *Kids Mart Purchase & Reorder App*: "Purchasing software for my family's two-branch baby and kids store, built on top of its existing ERP." Outcome line: "In progress. Stage 2, an AI reorder assistant, is planned." Visual: `kids-mart-building.webp`. **Construction tape** across one corner of the image (see §7.3).
3. *Domain Adaptation for Acoustic Scene Classification*: "Keeping sound-recognition models accurate when the recording device changes." Outcome line: "Accuracy on unseen devices up from 53.9% to 65.5%. MeitY IndiaAI Fellowship." Visual: t-SNE before/after thumbnail.

**Other projects** (title, one or two sentences, a muted tools line, text links)
- *Voice Scam Shield*: Hack-Nation Global AI Hackathon (Aug 2025), built with Roshan Sherry. I built the backend: a FastAPI service combining voice-activity detection, Whisper transcription, AASIST-L voice-deepfake detection and scam-phrase rules into one risk score (Safe / Suspicious / Scam); Roshan built the mobile-first frontend. Tools: FastAPI, Whisper, AASIST-L. [Code](https://github.com/Roshan-Sherry/voice-scam-detector). Never imply Ron wrote the whole project.
- *FoodFit*: built in 24 hours at Hacksus'25 as team lead: a full-stack ML web app that tracks food consumption and predicts waste (UN SDG 12). Tools: Python, TypeScript, React, REST API. [Code](https://github.com/RonnMath03/FoodFit).
- *TripAmigo website*: the production site for the travel company I co-founded. Tools: React, TypeScript, Tailwind, Vite. [Live](https://www.tripamigo.in/), [Code](https://github.com/RonnMath03/TripAmigo).
- *Sustania* (last, visually quietest): team lead on an Arduino IoT irrigation system with a React dashboard, SQLite back end and a scikit-learn model (Jul – Nov 2024). Tools: Arduino, React, scikit-learn. [Code](https://github.com/RonnMath03/Sustania). **No accuracy figure, no paper link** (Ron's choice). Image: `Sustania/media/Screenshots/1-dashboard.png`.

### Hackathons (three short text entries plus one "also" sentence; no tiles)
- **Hack-Nation Global AI Hackathon**, Aug 2025: built the backend of Voice Scam Shield
- **Hacksus'25**, Mar 2025: team lead, built FoodFit in 24 hours
- **HackQuest'25**, Oct 2025: organizer
- Also: AI Builders Lab Bootcamp, Reply Code Challenge, GenCyS CTF, Hacktivate and HacKernel 2.0 (Hack Club RSET)

### Publications
- **R. M. Sino**, A. A. Pius, D. James, M. Antony, A. Rao, A. Dileep. *State-of-the-Art Domain Adaptation in Deep Learning for Acoustic Scene Classification.* ICTEST 2026, IEEE Xplore. Links: Paper (https://ieeexplore.ieee.org/abstract/document/11722993), Code (https://github.com/RonnMath03/UDA-mfdwc-wavelet_features). A short muted note: "First author. A literature review."
- Only this paper. Do **not** list the Sustania paper.

### Skills: two columns, "Build" and "Run", plus a "Learning" line
**Build**
- Languages & data: Python, SQL (MS SQL Server, MySQL, Oracle, SQLite), TypeScript / JavaScript, C / C++, Pandas, NumPy
- ML & generative AI: PyTorch, scikit-learn, Whisper, domain adaptation (GRL, CST), LLM integration, prompt and context engineering, LLM workflow automation
- Web & cloud: React, FastAPI, REST APIs, WhatsApp Business API, Google Apps Script, Git / GitHub Actions, Cloudflare, DigitalOcean
- AI-augmented delivery: Claude Code (Anthropic certificate, Nov 2026), Antigravity, Gemini

**Run**
- Customer discovery & requirements: workshops with non-technical owners, mapping workflows, writing PRDs
- Value & sales: ROI cases, sales pitches, client onboarding
- Delivery: project management, milestones, delegation across a tech team
- Operations: procurement & inventory processes, internal process automation
- Events & community: KMA chapter events, Astronomy Club workshops, HackQuest'25

**Learning:** Process Mining Fundamentals, Celonis Academy (in progress). IBM Artificial Intelligence Fundamentals (Dec 2024).

Interaction: hovering/tapping a "Run" item softly highlights related "Build" items (e.g. Operations ↔ SQL, Google Apps Script; Value & sales ↔ WhatsApp Business API). Keep it subtle.

### Contact
- Heading: `Contact`
- Line: `I'm looking for roles where technology, data and business decisions meet: tech consulting, AI and automation, process intelligence. Email is the fastest way to reach me.`
- The email address as a mailto link, with a small "Copy" text button beside it (shows "Copied"; aria-live).
- Text links: LinkedIn (linkedin.com/in/ronnmathewsino), GitHub (github.com/RonnMath03), Résumé (PDF).
- Footer: `© 2026 Ronn Mathew Sino. Built with Astro, hosted on GitHub Pages.` plus a link to the source.

## 7. Case studies (template: summary list → Problem → What I did → Results → What I learned / next)

### 7.1 /work/domain-adaptation
Summary list (Role, When, Team, Tools, Outcome as a definition list; write the values as plain sentences, no " · "): **Role** Team lead (IIT Mandi internship and final-year project) · **Timeline** Feb 2025 – Mar 2026 ·
**Team** Ronn Mathew Sino (lead), Amisha Angel Pius, Ashwin Rao K, Merin Antony · Guide Dr. Divya James (RSET) · Mentor Abhishek Dileep (IIT Mandi) ·
**Stack** PyTorch, PaSST, MFDWC, GRL (DANN), Cycle Self-Training · **Funding** MeitY IndiaAI Fellowship (₹1,00,000) ·
**Outcome** PaSST + GRL raised average accuracy on unseen devices from 53.9% to 65.5%.

- **Problem:** A model trained on audio from one device loses accuracy when the same scenes are recorded on a different phone or recorder. Labelling new data for every device doesn't scale.
- **What I did:** At IIT Mandi we first validated GRL and CST on the SVHN → MNIST digit benchmark, then paired PaSST with GRL and CST on DCASE TAU Urban Acoustic Scenes 2020 Mobile (+12.2% with GRL, +5.6% with CST on unseen devices). Phase 3 (final-year project) added MFDWC, a lightweight wavelet-based feature extractor, and built a modular framework where the feature extractor and adaptation method are swappable, evaluated device-to-device (a → b, c, s1, s2, s3).
- **Results:** show this as a static grouped bar chart (baseline vs best adapted per device) plus the full table below it:

| Evaluation | MFDWC baseline | MFDWC + GRL | PaSST baseline | PaSST + CST | PaSST + GRL |
|---|---|---|---|---|---|
| a → a (source) | 56.97 | 58.79 | 81.21 | 78.48 | 76.67 |
| a → b | 42.25 | 48.63 | 62.92 | 63.83 | 68.69 |
| a → c | 50.15 | 55.62 | 71.73 | 74.77 | 74.16 |
| a → s1 | 30.30 | 34.85 | 48.18 | 47.58 | 63.64 |
| a → s2 | 33.94 | 33.03 | 39.39 | 50.91 | 59.09 |
| a → s3 | 31.82 | 32.76 | 47.27 | 57.58 | 61.82 |
| **Avg, target devices** | 37.69 | 40.98 | 53.90 | 58.93 | **65.48** |

- **Interactive t-SNE compare slider:** before/after drag slider using `results/plots/plots_passt_baseline/tsne_by_domain.png` (left, "No adaptation: each device forms its own cluster") and `results/plots/plots_passt_grl/tsne_by_domain.png` (right, "PaSST + GRL: the device clusters merge"). Source: public repo `RonnMath03/UDA-mfdwc-wavelet_features` (clone it; also see `results/plots/*/per_class_accuracy.png`). Convert to WebP; if the plots have white backgrounds, place them in a light "paper" frame in dark mode rather than inverting.
- **Key findings:** every adapted model beats its baseline on average; GRL aligns devices better than CST; an accuracy–efficiency trade-off (PaSST is far more accurate, MFDWC is much lighter and still gains ~3.3 points from GRL); adaptation costs a few points on the source device.
- **Note:** show only the final-year table above. Don't reproduce the IIT Mandi results table or per-method SVHN → MNIST numbers (the setups differ and the numbers would conflict with Ron's resume). Small footnote: "IIT Mandi and final-year experiments use different setups, so their baselines aren't directly comparable." 
- Links: Code (final-year repo + the two IIT Mandi repos), Paper (ICTEST 2026, literature review).

### 7.2 /work/wizex: "wizechat at WizeX"
Naming (strict): company brand **WizeX** (capital W, capital X); employer **BigBytes LLP**; products **all lowercase**: **wizechat** (main product), **wizeflow** and **salescamp**, even at the start of a sentence or heading. **salescamp (Ron, 2 Dec):** a product, but it was only piloted in-house, to win customers for wizechat and wizeflow; it was never sold to outside clients and earned no revenue of its own. Use the resume wording ("a short outbound sales pilot: trained callers with scripts and a progress-tracking web app"). Never write "I trained callers" (Ron was part of the team), never say it ran sales for clients or "our customers", and never attribute clients or ARR to it.

Summary list (Role, When, Team, Tools, Outcome as a definition list; write the values as plain sentences, no " · "): **Role** Operations Head, WizeX · BigBytes LLP · **Timeline** Dec 2025 – Sep 2026 · **Products** wizechat (main), wizeflow, salescamp (in-house pilot) ·
**What I owned** customer discovery, the ROI case, project management, hosting & domains, client onboarding ·
**Outcome (across WizeX)** live customers in 4 months · ~20 clients onboarded · 16 active · ₹11.7 lakh ARR ·
**Links** [BigBytes](https://bigbytes.org). Product link `https://chat.bigbytes.org` only if `site.ts` has `wizex.productLive = true` (default **false**; Ron will confirm when the app has moved there). **Never link to wizex.tech** (being shut down).
Logos (in `assets-inbox/wizex/`): `wizechat-logo.svg` and `wizeflow-logo.svg` have white wordmarks: inline them and switch the white fills to `currentColor` so they work in light mode; `wizex-logo-on-white.png` sits on a light "paper" chip in dark mode.

- **Problem:** Small businesses (coaching institutes chasing admissions, clinics taking bookings) get most of their enquiries on WhatsApp but can't afford someone to answer them 24/7.
- **The product:** a multi-tenant WhatsApp automation platform:
  - a **shared team inbox** where a bot handles the conversation and a person can *Take Over* or *Resolve* at any point, with contact details, tags and the active bot alongside;
  - a **visual no-code flow builder** (messages, buttons, list menus, ask for text / phone / email, conditions, delays, templates) with a simulator and publish/pause;
  - native WhatsApp **list menus and buttons** for things like booking an appointment, choosing a service or editing a booking;
  - campaigns, contacts and per-company admin; light and dark themes.
- **What I did:**
  - Ran discovery with ~20 non-technical owners, mapped their customer workflows and designed automations to fit.
  - Built the ROI case at the core of the sales pitch: automation cost ~18% of hiring an extra employee, an 82% saving. (It's one ROI case used across the pitch, never "each client saved 82%".)
  - Project-managed the build from architecture to live customers in 4 months: planned milestones, delegated work across the tech team, managed domains and hosting on DigitalOcean and Cloudflare. **Ron did not code the product.** Never write "I built" for wizechat; use "project-managed", "led", "delegated", "designed the automations".
  - Onboarded clients.
- **Results (large static figures in a simple list, headed "Across WizeX"):** 4 months from architecture to live customers; ~20 clients onboarded; 16 active; ₹11.7 lakh ARR; 82% cheaper than hiring an extra employee (the ROI case).
- **Beyond wizechat:** two short text entries side by side (no boxes, no badges).
  - **wizeflow**: a customisable clinic workflow-management product (patient queue and tokens, calendar, patient records, doctors, services); 2 clinic clients. Use `wizeflow-logo.svg` and the screenshot `assets-inbox/wizex/wizeflow-queue.png` (today's patient queue; patient names already blurred; keep them blurred, never crop to the names).
  - **salescamp** (label "Pilot"): `A short outbound sales pilot, run in-house to win customers for wizechat and wizeflow: trained callers with scripts and a web app to track their progress.` Stats: ~10 demos, 2–3 paid conversions (those clients are part of the ~20 above). Lesson: `It didn't fully work out. Cold outbound was slow to convert; most demos stopped at the demo or the trial.` (No "for our customers": the pilot only sold WizeX's own products, and it was never sold to outside clients.) (Ron may refine the lesson.)
- **Internal automation:** automated the company's own expense, accounts and work tracking in Google Sheets with Apps Script and Gemini. (Do not mention Claude here.)
- **What I learned:** shipping fast depends on clear milestones, ownership and talking to customers every week. (Ron may refine.)

**Visuals (all in `assets-inbox/wizechat/`):**
- **Signature, "Two sides of one conversation":** `wizechat-inbox-dark.png` (agent view) on the left and `wizechat-whatsapp-customer-view.png` in a phone frame on the right, showing the same bot flow (Welcome → role → #1 goal). On scroll, matching bubbles highlight in sync, step by step. Mobile: stack them, phone first.
- **List-menu gallery:** `whatsapp-list-menu-services.png` (Our Services → Hair → Hair Treatment list) and `whatsapp-list-menu-edit-booking.png` (booking confirm / edit), in phone frames, slight overlap and parallax. Caption: "Booking flows built from native WhatsApp list menus and buttons."
- **Campaign demo video (already processed, don't re-encode):** `wizechat-campaign-demo.mp4` (portrait 630×1108, 12.3 s, muted, H.264, 0.4 MB) + `wizechat-campaign-demo-poster.jpg`. It shows a personalised car-wash offer campaign on WhatsApp turning into a booking in three taps (offer → "Premium + Vacuum" → "Today" → "Confirmed"). Show it inside a phone frame at a moderate size (it's low resolution), next to the copy about campaigns. `autoplay muted loop playsinline preload="none"`, lazy-load, pause off-screen; reduced motion → poster with a play button. Caption: "A campaign that turns into a booking in three taps." Ignore the raw `wizechat-demo.mov` (gitignored).
- **Flow builder:** `wizechat-flow-builder.png` (no-code canvas: message → ask → condition → buttons → notify) as a wide image in a browser frame; `wizechat-flow-simulator.png` (the same flow being tested in the built-in WhatsApp simulator) as a second, smaller image or a crossfade on scroll. Caption: "Flows are built visually and tested in a simulator before they go live." The node text is deliberately too small to read; don't zoom in on it.
- Screenshot rules: never show phone numbers, client names or real customer messages; never show dashboard stats that contradict the numbers above.

### 7.3 /work/kids-mart  (status: under construction)
Summary list (Role, When, Team, Tools, Outcome as a definition list; write the values as plain sentences, no " · "): **Role** Product owner: requirements, data design, building it · **Timeline** Oct 2026 – present ·
**Client** Kids Mart ("The One Stop Shop for Babies & Kids"), my family's two-branch store in Changanacherry, Kottayam ·
**Stakeholders** the owner (my father, non-technical) and each branch's purchase manager ·
**Stack** Microsoft SQL Server (the store's ERP, via a read-only login), SQL · **Status** Stage 1 in progress (purchasing not live yet); Stage 2 planned ·
**Link** [Kids Mart on Google Maps](https://share.google/Rjz4qHbKBIGM5mDwl)
**Never name the ERP vendor.** Say "the store's ERP" or "its SQL Server ERP".

- **The store:** clothes, toys, accessories, cradles, ride-ons and more for babies and children up to about 8: thousands of items across many brands, sizes and suppliers. Sales are seasonal: Onam is by far the biggest peak, with Christmas and school opening behind it.
- **Problem:** The branches track purchases, shelf checks and supplier orders on paper and WhatsApp. The ERP gives the same item a new product code every time it's re-purchased, so an item's history is scattered and it's hard to know what to reorder, and when.
- **What I'm doing:**
  - Gathered requirements from the non-technical owner and wrote them up as a PRD for the purchase-to-shelf process: supplier orders, stock counts, WhatsApp purchase lists and delivery tracking.
  - **Stage 1 (in progress):** integrating with the store's SQL Server ERP through a read-only SQL login, using SQL to link item records whose codes change on every repurchase, so reorders are tracked by brand, category and size. Purchasing first, then stock counting.
  - **Stage 2 (planned; always label it "planned"):** a RAG assistant for the purchase managers that retrieves sales history, supplier catalogues and past orders to answer stock questions and draft reorder suggestions that account for seasonal peaks such as Onam.
- **Results:** `TODO(Ron)`, fill after go-live. Until then show a "What success looks like" list, clearly labelled as goals, not results.

**Photos (`assets-inbox/kids-mart/`):** `kids-mart-building.webp` (hero of the case study; building with the "One Stop Shop for Babies & Kids" sign), `kids-mart-storefront-rideons.webp` (storefront with ride-on cars), `kids-mart-interior.webp` (shelves and counter). Treat them with a consistent subtle grade so they sit well on the dark theme; use them in an asymmetric gallery.

**Under-construction treatment (fun but classy):**
- **Construction tape:** a strip of diagonal stripes in `--amber` and `--bg` (stay on palette, not hazard yellow/black), rotated ≈ −4°, with bold Literata capitals scrolling along it (it's a sign, so capitals are right here):
  `WORK IN PROGRESS ● STAGE 1: PURCHASING & STOCK ● STAGE 2: AI REORDER ASSISTANT (PLANNED) ●`. On the home card it crosses one corner; on the case-study page it runs across the full width under the title. Slow marquee, pauses on hover, static with reduced motion.
- **Build-progress tracker** like a construction schedule: `PRD ✓` → `Stage 1: purchasing (building, not live yet)` (animated striped progress bar) → `Stock counting (next)` → `Stage 2: RAG reorder assistant (planned)`. Don't show any go-live dates.
- Optional micro-detail: a small original hard-hat or traffic-cone SVG next to the status.
- Stage labels and status live in `site.ts` (`kidsMart.stages`) so Ron can update them; `kidsMart.underConstruction = false` removes the tape.

## 8. SEO & meta
- Title: `Ronn Mathew Sino: tech consulting, data, AI and automation`
- Description: `Working where technology meets business: led a WhatsApp automation SaaS (WizeX, BigBytes LLP) from discovery to ₹11.7 lakh ARR, ML research at IIT Mandi (MeitY IndiaAI Fellow), and retail purchasing software in progress.`
- Generate an OG image (1200×630) at build time or as a static PNG: dark forest background, sunset-gradient waveform, name + one-liner.
- `sitemap` integration, `robots.txt`, canonical URLs, JSON-LD `Person` (name, url, sameAs LinkedIn/GitHub, alumniOf RSET).
- Favicon: a Literata "R" on `--bg` (regenerate with `scripts/make-icons.mjs` after the font change).
- Custom 404: flat waveform with the line "No signal here." + link home.

## 9. Assets
`assets-inbox/` (already prepared; raw → optimise via `astro:assets` → never ship raw):
```
assets-inbox/
  resume.pdf                                   # web copy of Ron's resume, phone number removed → public/resume.pdf
  wizex/      wizechat-logo.svg  wizeflow-logo.svg  wizex-logo-on-white.png  wizeflow-queue.png
  wizechat/   wizechat-inbox-dark.png (phone number already removed)
              wizechat-whatsapp-customer-view.png
              whatsapp-list-menu-services.png  whatsapp-list-menu-edit-booking.png
              wizechat-flow-builder.png  wizechat-flow-simulator.png
              wizechat-campaign-demo.mp4  wizechat-campaign-demo-poster.jpg   (wizechat-demo.mov = raw, gitignored)
  kids-mart/  kids-mart-building.webp  kids-mart-storefront-rideons.webp  kids-mart-interior.webp
```
- From public repos (clone; don't hotlink): t-SNE & per-class plots (`RonnMath03/UDA-mfdwc-wavelet_features/results/plots/`), Sustania dashboard (`RonnMath03/Sustania/media/Screenshots/`), FoodFit, TripAmigo visuals.
- Ron's local folders may be added with `/add-dir` for specific files; copy only what's needed into `assets-inbox/`, never datasets.
- Never commit files > 1 MB to `src/`.

## 10. Phases (do one phase per session unless told otherwise; each ends with CLAUDE.md "Verification" + PR)

**Phase 0: Clean slate & skeleton**
- Tag the last old-site commit as `old-site-2024` and push the tag. Remove the old site files (index.html, style*.css, images, readme.md); history keeps them. Keep CLAUDE.md, SPEC.md and `assets-inbox/`.
- Scaffold Astro + TS + Tailwind; add `withastro/action` deploy workflow, `.nojekyll`, `.gitignore` (include `node_modules`, `dist`, `.astro`, `.screenshots/`, `.overnight/`, `assets-inbox/**/*.mov`), `PROGRESS.md`.
- Tokens (`tokens.css`), Fontsource fonts, theme toggle with no-flash bootstrap, Base layout, nav, footer, placeholder home.
- Playwright screenshot script (`npm run shots`).
- If `.claude/skills/` doesn't already contain Emil Kowalski's skills (Ron installs them before an overnight run), try `npx skills@latest add emilkowalski/skills`, but only in an interactive session; in overnight mode skip it and note it in PROGRESS.md.
- ✅ Acceptance: builds, deploy workflow valid, theme toggle works without flash, screenshots taken, first deploy to ronnmath03.github.io succeeds after Ron's OK.

**Phase 1: All content, static**
- `src/content/site.ts` with every piece of copy above; all home sections built responsive in both themes, no fancy motion yet.
- Résumé link, project cards, publications, skills, contact with copy-to-clipboard.
- ✅ Acceptance: every section readable and polished at 390px and 1440px; no `TODO(Ron)` visible in the UI.

**Phase 2: Hero waveform (standout 1)**
- Canvas waveform per §5.1, SplitText headline entrance, scroll handoff, reduced-motion and touch behaviour.
- ✅ Acceptance: 60 fps feel, pauses off-screen, looks great in both themes, Lighthouse perf still ≥ 90 mobile.

**Phase 3: Signal → Value (standout 2) and the remaining motion** (rescoped 2 Dec 2026)
- Unfinished work from the overnight run is in `git stash` (see PROGRESS.md). Pop it, resolve conflicts, then keep only what §4 and §5 still allow:
  - **Keep/finish:** the Signal → Value sequence per §5.2 (pinned on desktop, drawn line on phones, small slow dots, no counting), the slow construction-tape marquee, and the Build ↔ Run highlight in Skills (it answers hover/tap).
  - **Remove:** section scroll reveals, staggered list reveals, Lenis, magnetic buttons, nav show/hide on scroll. Uninstall Lenis if nothing uses it.
- Style Signal → Value per the revised §4 (Literata, no mono, no uppercase, no glow) so Phase 6 doesn't redo it.
- ✅ Acceptance: GSAP only loads on the home page; reduced motion shows the static diagram; Lighthouse stays at 100 for performance.

**Phase 4: Case studies**
- `/work/[slug]` pages per §7 (wizex, domain-adaptation, kids-mart): summary card, sections, animated results chart, t-SNE compare slider, big-number counters, demo video, phone-frame galleries, next/previous case-study links, page transition (View Transitions API via Astro's `<ClientRouter />` if it plays well with GSAP; otherwise simple fade).
- ✅ Acceptance: all three pages complete, images optimised, TODOs only in `site.ts`, never visible.

**Phase 5: Polish & launch**
- SEO/meta/OG/sitemap/JSON-LD/favicon/404 per §8; accessibility pass; performance pass; final screenshots; Lighthouse scores in PROGRESS.md.
- Update the GitHub profile README (`RonnMath03/RonnMath03`) only if Ron asks; not part of this repo.
- ✅ Acceptance: quality bar in CLAUDE.md met.

**Phase 6: Design revision ("sunset over the sea")**
- Step 1 (hero + Signal → Value) is built. Ron reviewed it on 2 Dec. Remaining work, in this order, stopping for Ron's OK after each:
  1. **Fixes from the review:** hero alignment pass (§4 "Alignment"), the scrollbar (§4 "The rest of the page"), the floating glass bottom nav replacing the top bar (§4 "Navigation"), and disable the Astro dev toolbar.
  2. **Lower sections:** revert the WizeX experience entry to the existing design; change every pill to a squircle and recolour to the final palette (§4 "The rest of the page"). (Done.)
  2b. **Length and navigation pass** (§4 "Length and navigation pass"): nav in page order with the home mark, shorter Experience and Other projects, Hackathons folded in, sidebar removed, selected-work cards side by side on desktop, Contact heading and em dashes. (Done.)
  2c. **Length pass, round 2** (§4 "Length pass, round 2"): shorter About, WizeX in two bullets, KMA moved into a one-line Leadership list, Skills as Build/Run tabs on phones. (Done.)
  2d. **Education as its own block** (§4 "Education as its own block"): jobs-only timeline, then Education and Leadership boxes, side by side on desktop.
  3. **Footer bookend and case-study pages** in the final palette with the new nav (keep their existing content and components; same squircle and recolour rule).
  4. **OG image, favicons, tests and final review:** regenerate `scripts/make-icons.mjs` output in the new look; update tests for the new markup (bottom nav, no light theme); add checks for no "—" in built HTML and no light-theme CSS.
  5. **Final polish** (§4 "Final polish"): the card reveal with a slight overshoot and touch press, Contact and the footer on one screen, the tape across the whole photo, background bands between sections. Then launch.
- Dark only throughout: remove the light theme, its tokens, the toggle and its tests.
- Remove every em dash from `site.ts` and page copy.
- ✅ Acceptance: all tests pass, Lighthouse 100 for performance (mobile), AA contrast everywhere, none of the §4 tells left.
- (The earlier "Ask me" chips idea is dropped.)
