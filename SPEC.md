# SPEC.md: Portfolio of Ronn Mathew Sino

Site: https://ronnmath03.github.io · Repo: `RonnMath03/RonnMath03.github.io`
Read CLAUDE.md first for stack, rules and verification. This file records **what** the site is and **why** it looks the way it does.

**Status: launched 2 Dec 2026** (merge commit 0d96516 on `main`, deployed by GitHub Actions). The final copy lives in `src/content/site.ts`, which is the source of truth for wording; this spec holds the design rules, the content rules and the case-study facts. Condensed after launch: the review-by-review history is in git (`git log -- SPEC.md`), and the full pre-launch version is commit 0d96516's SPEC.md.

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
If anything here conflicts with `public/resume.pdf`, stop and ask Ron.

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
  #hero                  Standout moment 1: sunset over the sea, waves = audio waveform
  #signal-to-value       Standout moment 2: the WizeX process wave (pinned on desktop)
  #about
  #experience            jobs timeline, then Education and Leadership boxes
  #work                  3 selected-work cards + 4 other projects (hackathons folded in)
  #publications
  #skills                "Build" | "Run" (+ "Learning"); tabs on phones
  #contact               + footer: one final screen
/work/wizex              Case study (wizechat at WizeX)
/work/domain-adaptation  Case study
/work/kids-mart          Case study (under construction)
/404
/resume.pdf              (public/resume.pdf, the phone-free web copy)
```
Navigation: the floating bottom nav (§4), items in page order: "R" home mark, About, Experience, Work, Contact, plus Résumé on desktop. Dark only. Selected-work order: WizeX → Kids Mart → Domain Adaptation (business first).

## 4. Visual design (final, 2 Dec 2026: "sunset over the sea")

Chosen by Ron on a design canvas on 2 Dec (artboard "G" for the hero, "Signal → Value on the lagoon" under it) and reviewed
step by step in the browser; the decisions from those reviews are folded into the sections below. The site is **dark only**:
no light theme, no theme toggle.

**The idea:** the hero is a sunset over the sea. The waves are the audio waveform (Ron's research) and also the sea, and as
you scroll they flow into the Signal → Value process (the business side). Bold in one place, the hero; quiet and well set
everywhere else.

### Still banned (the "tells")
Applies to the hero, Signal → Value and all new work. The existing lower sections keep their current styling as Ron asked
(their mono dates and tags are fine), but their pill shapes become squircles, and the copy rules below apply everywhere.
- Pills, chips, badges, tag lozenges; blinking or pulsing dots; glows; gradient text; gradient washes used as decoration.
- Monospace labels, ALL-CAPS or letter-spaced labels, eyebrow labels above headings, numbered section labels ("01 — About").
  Numbers only where content is a real sequence (the Signal → Value steps, the Kids Mart build stages, the two-sides steps).
- A single accent word in a headline set in italic, another font or a colour.
- " · " meta strings and "→" appended to links or buttons.
- Identical bordered cards with hover lift. Count-up numbers (except the case-study result figures, see §5.3). Fade-and-rise reveals on every section (the one exception is the card rise-in in §5.4). Magnetic buttons. Smooth-scroll hijacking.
- Emoji. **Em dashes (—) in any site copy** (use a colon, comma, full stop or parentheses; unspaced en dashes only in ranges).
- Clichéd copy ("Let's build something that matters", "passionate", "crafting", "seamless", "leverage").

### Colour (dark only)
| token | value | use |
|---|---|---|
| `--sky` | `#0E2620` | hero sky, nav, footer |
| `--water` | `#0A1D18` | hero sea (night water) |
| `--water-near` | `#18322B` → `#122822` | the strip of sea at the horizon (vertical blend into `--water`) |
| `--lagoon` | `#0B2C2C` | page background from Signal → Value down |
| `--lagoon-deep` | `#092424` | alternate band (About, Work); OKLCH lightness 0.03 below `--lagoon` |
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
- Self-host both via Fontsource. Preload Archivo 800 (the name) and Literata 400. Geist Mono stays only for the mono dates, tags and labels the lower sections kept (see "Lower sections"); no other fonts (Geist and Instrument Serif removed 2 Dec).
- Sentence case everywhere. Lining tabular figures for dates, tables and results.

### Page layout
- One page container for every section: `max-width: 1280px`, side padding `clamp(24px, 5.5vw, 80px)`. Every section shares this left edge.
- Must look excellent at 390px and 1440px; check 360, 375, 412, 768, 1024 and 1280 too.

### Hero (exactly one screen tall, `100svh`, min 600px)
- No top bar. The name (Archivo 800, 125% width, ~124px at 1440, ~8.6vw, pulled left −0.07em optically) sits top-left on the `--sky`; three lines on phones (~52–56px, ~46px on screens under 700px tall).
- Horizon glow: one smooth OKLCH blend from `--sky` through `--teal-band`, `--amber` and `--coral` to the horizon. Sun: a flat `--sun` disc half set into the sea (≈220px desktop, ≈120px phones), on the right.
- Sea edge: a slow swell with a faint `--sun` line; sea from `--water-near` into `--water`. The canvas waveform (4 lines, teal → amber → coral → teal, glints under the sun) is the sea.
- Desktop text on a 12-column grid: lede (Literata 27px), paragraph (column 6), facts list (column 10: Based in, Previously; no availability line, Ron removed it on 2 Dec), then the actions row: amber "See selected work", outlined "Résumé (PDF)", and 52px square icon buttons (Email, LinkedIn, GitHub from `simple-icons`). Square corners on all hero buttons. Everything at least 24px above the nav.
- Phones: laid out from the bottom (text block 24px above the nav, waves 32–40px above the lede, horizon right above the waves, the sky takes what's left). Lede, then `Based in Kochi, Kerala.`, the two buttons side by side ("Selected work" below 380px), then the icon row. No paragraph and no facts list on phones.
- Shoreline divider (sand wave ~30px with a foam line) along the bottom.
- Copy: lede `I work where technology meets business: tech consulting, data, AI and automation.` Paragraph `I project-managed a WhatsApp automation product from architecture to paying customers in four months, did ML research at IIT Mandi, and I'm now building purchasing software for my family's baby and kids store.`

### Navigation: floating bottom nav, "liquid glass"
- A pill-shaped glass bar at the bottom centre (24px from the edge plus `env(safe-area-inset-bottom)`), on every page; no top bar and no sidebar.
- Items in page order: the "R" home mark (Archivo 800, 125% width, `aria-label="Back to top"`, links to `#hero`, or to `/` labelled "Home" on case-study pages), About, Experience, Work, Contact, and Résumé on desktop. If the page order changes, the nav changes with it.
- Glass: fill `rgb(14 38 32 / 0.55)`, `backdrop-filter: blur(18px) saturate(160%)`, 1px inner border, a 1px top highlight, soft shadow; ~56px tall, items 44px.
- The lens (a smaller glass pill) sits behind the current section's item and glides between items (clip-path, ~320ms ease-out), measured from the bar itself; it sits on the R over the hero and Signal → Value. `aria-current="location"` on the active link.
- Fallbacks: no `backdrop-filter` or `prefers-reduced-transparency` → solid `--sky`; reduced motion → the lens jumps. A "Skip to content" link comes first.

### Signal → Value
- Background: the OKLCH blend from `--water` into `--lagoon`, then `--lagoon`. Heading "From signal to value" and the line `How I worked at WizeX (BigBytes LLP): from the first conversation with a business owner to a paying customer, and back again.`
- One smooth main wave (teal → amber → coral) with five steps on its crests and troughs: 1 Talk to owners (About 20 small businesses), 2 Map the workflow (Enquiries, bookings, follow-ups), 3 Build the ROI case (Automation at 18% of the cost of a hire, an 82% saving), 4 Project-manage the build (Architecture to live customers in 4 months), 5 Live and paying, in amber (16 active clients, ₹11.7 lakh ARR).
- One amber feedback curve (a single cubic arc with a small open arrowhead) from step 5 back into step 2, with the italic line `Feedback and new requirements from live clients flowed back into the next round of workflows.`
- Footnote `Client and revenue figures are across WizeX.` Shoreline at the bottom.
- Phones: the wave runs vertically with labels to the right, starting at step 1 (never through the heading); the feedback curve goes back up on the left.

### Lower sections (Experience and below)
They keep the Phase 1–5 look Ron chose (mono dates, tags, link buttons, cards), recoloured to the final palette, with every pill shape a squircle (`border-radius: 12px`, 10px on small tags, plus `corner-shape: squircle`). Decisions made in the review rounds of 2 Dec:
- **Length, phones first.** The phone page went from 15.5 to about 11.5 screens. Key numbers stay visible; supporting detail sits behind native `<details>` "More" toggles (closed by default, "More"/"Less", no height animation), and on phones each entry's tags move inside its "More". Report page and section heights at 390×844 after any change here.
- **About** says why, not what: two short paragraphs plus the hobbies line, then the facts row.
- **Experience**: a jobs-only timeline (WizeX in two visible bullets, IIT Mandi, TripAmigo), then two boxes, **Education** first and **Leadership** (KMA Vice President, Astronomy Club Chairperson, HackQuest'25 organizer, one line each), side by side from 1024px and stacked below.
- **Work**: selected-work cards with image and text side by side on desktop (alternating sides) and a 16:9 image (max ~210px) above text on phones; Other projects as title, context, one sentence, links and "More". Hackathons are folded into Other projects with one "Also took part in…" line.
- **Skills**: Build and Run side by side on tablet and desktop (with the Build ↔ Run highlight); accessible Build/Run tabs on phones; no "Events & community" group.
- **Contact and the footer are one final screen** at 390×844, 360×780 and 1440×900: heading "Contact", one line, the email button with copy, LinkedIn/GitHub/Résumé in one row; the footer with a 24px glow strip, copyright `© 2026 Ronn Mathew Sino. Built with Astro, hosted on GitHub Pages.`, links, and bottom padding that clears the nav.
- **Background bands**: Signal → Value `--lagoon`, About `--lagoon-deep`, Experience `--lagoon`, Work `--lagoon-deep`, Publications and Skills `--lagoon`, Contact and the footer `--sky`. Shoreline breaks after Signal → Value, after Experience, after Work and before Contact mark the colour change; elsewhere the tones blend over ~64px, never a hard line.
- **Construction tape** (Kids Mart): amber and lagoon stripes, rotated −4°, about 130% of the photo's width so it runs off both edges, clipped to the photo, in its lower third; slow marquee that pauses on hover.
- **Case-study pages**: a short `--sky` header band with the title in Archivo and a thin glow strip, content on `--lagoon`, one shoreline break, no bands.
- Scrollbar: the document scrolls (never an inner wrapper), `scrollbar-width: thin; scrollbar-color: rgb(169 185 190 / .45) transparent;`.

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

### 5.2 Signal → Value
- Desktop: pin for ~120vh. The main wave **draws left to right** with scroll (`stroke-dashoffset`). Each step's dot appears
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

### 5.4 Card rise-in (the one reveal; Ron asked for the "slightly bouncy cards" back)
- Only the three selected-work cards, the four Other projects entries, the three timeline entries, the Education and Leadership boxes and the Publications entry. Headings, paragraphs, About, Skills and Contact never animate in.
- Each rises 16px and fades in once, when ~15% is in view, over 650ms with `cubic-bezier(0.34, 1.4, 0.64, 1)` (settles 1–2px past and back); items arriving together stagger 70ms.
- Never hidden without JavaScript, with reduced motion, or when landing on an anchor; things already in view show at once.
- Touch: cards and entries with a link press to `scale(0.985)` (120ms) and spring back. The desktop hover lift (−2px with a teal edge) stays.

### 5.5 Not allowed
Section fade-ins (only cards and entries rise in, §5.4), count-ups (the one exception is in §5.3), hover lifts, magnetic buttons, parallax on content, smooth-scroll libraries, cursor followers.

## 6. Section copy
The launched copy is in `src/content/site.ts`; change wording there (not here), following the CLAUDE.md content rules. A few wordings carry facts and must stay exact:
- About opening (Ron's pick, 2 Dec): `Growing up in a business family, I kept seeing the same pattern: a business runs better when the people building its technology understand the business. That's what led me to Computer Science & Business Systems, and it's the work I want to do.`
- WizeX experience: `Ran customer discovery with ~20 small-business owners, built the ROI case we sold on (automation at ~18% of the cost of a hire) and project-managed wizechat, our WhatsApp automation product, from architecture to live customers in 4 months.` and `Across WizeX: 16 active clients, ₹11.7 lakh ARR.` Its "More": milestones, delegation, DigitalOcean and Cloudflare; Apps Script and Gemini; wizeflow (2 clinic clients); salescamp (`a short outbound sales pilot, run in-house to win customers for wizechat and wizeflow: trained callers with scripts and a progress-tracking web app; ~10 demos and 2–3 paid conversions. It didn't fully work out: cold outbound was slow to convert.`).
- IIT Mandi: +12.2% (GRL) and +5.6% (CST) on unseen devices (DCASE TAU 2020), PaSST, 16.9k+ clips; SVHN → MNIST 92.5% in its "More".
- Education: B.Tech, Computer Science & Business Systems, RSET, Oct 2022 – May 2026, CGPA 8.34, MeitY IndiaAI Fellowship (₹1,00,000).
- Voice Scam Shield: Ron built the backend; Roshan Sherry built the frontend. Sustania: no accuracy figure, no paper link.
- Publications: only the ICTEST 2026 paper, marked "First author" and "Literature review".
- Learning: Process Mining Fundamentals, Celonis Academy (in progress); IBM Artificial Intelligence Fundamentals (Dec 2024).
- Contact: `I'm looking for roles where technology, data and business decisions meet: tech consulting, AI and automation, process intelligence. Email is the fastest way to reach me.`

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
  `WORK IN PROGRESS ● STAGE 1: PURCHASING & STOCK ● STAGE 2: AI REORDER ASSISTANT (PLANNED) ●`. On the home card it crosses the lower third of the photo edge to edge (§4 "Lower sections"); on the case-study page it runs across the full width under the title. Slow marquee, pauses on hover, static with reduced motion.
- **Build-progress tracker** like a construction schedule: `PRD ✓` → `Stage 1: purchasing (building, not live yet)` (animated striped progress bar) → `Stock counting (next)` → `Stage 2: RAG reorder assistant (planned)`. Don't show any go-live dates.
- Optional micro-detail: a small original hard-hat or traffic-cone SVG next to the status.
- Stage labels and status live in `site.ts` (`kidsMart.stages`) so Ron can update them; `kidsMart.underConstruction = false` removes the tape.

## 8. SEO & meta
- Title: `Ronn Mathew Sino: tech consulting, data, AI and automation`
- Description: `Working where technology meets business: led a WhatsApp automation SaaS (WizeX, BigBytes LLP) from discovery to ₹11.7 lakh ARR, ML research at IIT Mandi (MeitY IndiaAI Fellow), and retail purchasing software in progress.`
- Generate an OG image (1200×630) at build time or as a static PNG: dark forest background, sunset-gradient waveform, name + one-liner.
- `sitemap` integration, `robots.txt`, canonical URLs, JSON-LD `Person` (name, url, sameAs LinkedIn/GitHub, alumniOf RSET).
- Favicon and app icons: the nav's "R" (Archivo 800) on `--sky`, from `scripts/make-icons.mjs`.
- Custom 404: flat waveform with the line "No signal here." + link home.

## 9. Assets
Shipped assets live in `src/assets/` (optimised through `astro:assets`: images and the campaign poster in `work/`, logos in `logos/`, fonts) and `public/` (`resume.pdf`, the campaign video in `media/`, icons, OG image). The file names in §7 are the original names Ron dropped in; the optimised copies keep them.
- `assets-inbox/` is Ron's **local** drop zone for raw files and is untracked by git (since the 2 Dec cleanup). Optimise from it into `src/assets/` or `public/`; never ship raw files and never import from it. Rules for the raw files still apply: no phone numbers, client names or real customer messages; keep the wizeflow patient names blurred.
- **Résumé:** to update it, replace `public/resume.pdf` with the new phone-free web copy (rendered from `resume_web.html` in the job-search project).
- From public repos (clone; don't hotlink): t-SNE & per-class plots (`RonnMath03/UDA-mfdwc-wavelet_features/results/plots/`), Sustania dashboard (`RonnMath03/Sustania/media/Screenshots/`), FoodFit, TripAmigo visuals.
- Ron's local folders may be added with `/add-dir` for specific files; copy only what's needed into `assets-inbox/` (local) and optimise from there, never datasets.
- Never commit files > 1 MB to `src/`.

## 10. Build history and changes after launch
- Built 26 Nov – 2 Dec 2026 in phases: 0 skeleton and deploy, 1 static content, 2 hero waveform, 3 Signal → Value, 4 case studies, 5 SEO and polish (partly overnight with `overnight.sh`, removed after launch), then 6, the "sunset over the sea" redesign in review rounds with Ron (hero and nav, lower sections, two length passes, Education box, footer and case studies, OG image and favicons, final polish). Launched 2 Dec 2026; the old site is tagged `old-site-2024`.
- **Cleanup (2 Dec, after launch):** removed the overnight tooling and its CLAUDE.md section, the merged `overnight-build` branch, the unused Geist and Instrument Serif fonts, and untracked `assets-inbox/`; PROGRESS.md cut to a short current state.
- **Changes after launch:** work on a branch from up-to-date `main`, follow CLAUDE.md "Verification", show Ron, and merge and push only with his OK (pushing `main` deploys). Keep PROGRESS.md current.
- **Open items:** set `wizex.productLive = true` once chat.bigbytes.org is live (then the case study links the product); update the Kids Mart stages and results when purchasing goes live; Stage 2 stays "planned" until it exists.
