# SPEC.md — Portfolio of Ronn Mathew Sino

Site: https://ronnmath03.github.io · Repo: `RonnMath03/RonnMath03.github.io`
Read CLAUDE.md first for stack, rules and verification. This file is **what** to build, the **copy**, and the **phases**.

---

## 1. Positioning

**One line:** working where technology meets business — tech consulting, data, AI & automation.
(Same framing as Ron's LinkedIn headline: "Tech Consulting · Data · AI & Automation".)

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
- **Layout:** brittanychiang.com — after the hero, a two-column layout on desktop: name, short tagline, section nav and socials sticky on the left; content scrolls on the right. Single column on mobile.
- **Case studies:** marcossaade.github.io — each case study opens with a summary card: Role, Timeline, Team, Stack, Outcome. Results first.
- **Publications:** christiansteinmetz.com — compact entries with small pill links `[Paper] [Code]`.
- **Motion quality:** emilkowal.ski, rauno.me — small, precise, purposeful interactions.
- **Hero tone:** slxmanagement.com/fr — confident one-line claim, very little else above the fold.
- Distinctiveness: the audio waveform hero + "Signal → Value" sequence must make this unmistakably *not* a Brittany-Chiang clone.

## 3. Information architecture
```
/                        Home (one page)
  #hero                  Standout moment 1
  #signal-to-value       Standout moment 2 (pinned scroll sequence)
  #about
  #experience            incl. a small "Leadership" sub-list
  #work                  3 case-study cards + 4 smaller project cards
  #hackathons            compact strip
  #publications
  #skills                "Build" | "Run" (+ "Learning")
  #contact
/work/wizex              Case study (wizechat at WizeX)
/work/domain-adaptation  Case study
/work/kids-mart          Case study (under construction)
/404
/resume.pdf              (assets-inbox/resume.pdf — the phone-free web copy)
```
Top nav (minimal, appears after hero on desktop; compact menu on mobile): Work · Experience · About · Contact · theme toggle · Résumé button.
Order of case-study cards on the home page: WizeX → Kids Mart → Domain Adaptation (business first, matching the positioning).

## 4. Visual design

### Colour tokens ("teal + forest at sunset")
Dark (default):
| token | value | use |
|---|---|---|
| `--bg` | `#0B1210` | page background (forest at night) |
| `--surface` | `#121C19` | cards |
| `--surface-2` | `#1A2622` | hover / raised |
| `--line` | `#24332E` | borders, dividers |
| `--text` | `#ECE6D8` | body (warm parchment) |
| `--muted` | `#9AA69F` | secondary text |
| `--teal` | `#2F9C95` | primary accent, links, focus |
| `--teal-deep` | `#17607A` | resume teal, secondary accent |
| `--amber` | `#F2A65A` | sunset accent, highlights, numbers |
| `--coral` | `#E4734F` | sunset accent, sparingly |

Light:
`--bg #F5F0E6` · `--surface #FBF8F2` · `--surface-2 #EDE6D8` · `--line #DDD4C3` · `--text #14201C` · `--muted #5B6660` ·
`--teal #17607A` · `--teal-deep #0F4A5E` · `--amber #B8691F` · `--coral #B5492B`

Signature gradient `--sunset`: `linear-gradient(90deg, var(--teal) 0%, var(--amber) 65%, var(--coral) 100%)` —
used for the waveform, the hero accent word, and thin underlines. Use it rarely so it stays special.
Verify AA contrast for text in both themes; adjust lightness slightly if needed and note it in PROGRESS.md.

Optional texture: very subtle grain/noise overlay (≤4% opacity, CSS or tiny PNG) for warmth.

### Typography
- Display: **Geist** 600, tight tracking (−0.02em), with **Instrument Serif italic** for one or two accent words per heading
  (e.g. "ML engineer who *ships* products").
- Body: Geist 400, 17–18px, line-height 1.6.
- Labels, dates, metrics: **Geist Mono**, uppercase small labels with +0.08em tracking.
- Fluid type with `clamp()`. Hero H1 ~ clamp(2.6rem, 7vw, 6rem).

### Components
- Cards: `--surface`, 1px `--line` border, 16px radius, subtle hover lift (translateY −2px) + border glow in `--teal` at low opacity.
- Metric chips: Geist Mono, `--amber` number + muted label, e.g. `+11.6 pts · avg accuracy, unseen devices`.
- Tags: small mono pills for stack.
- Custom cursor: **no** (keeps it classy and accessible). Magnetic hover on primary buttons only (desktop).

## 5. The two standout moments

### 5.1 Hero — living waveform (standout 1)
- Full-viewport hero. Behind/below the headline, a `<canvas>` audio waveform: 3–4 layered, slightly offset wave lines
  (sum of sines + low-frequency noise), stroked with the `--sunset` gradient, gentle "breathing" when idle.
- **Cursor:** amplitude swells near the pointer's x-position (smooth falloff), like the sound got louder there; a faint
  spectrogram-like column of small dots fades out where the cursor passes.
- **Scroll:** as the hero scrolls away, the waveform's amplitude calms and the lines converge toward a single line,
  handing off visually to the Signal → Value section.
- **Mobile/touch:** respond to touch drag; otherwise idle animation only. **Reduced motion:** static, drawn once.
- Headline enters with SplitText (words rise + fade, 40ms stagger). Accent word in Instrument Serif italic with the sunset gradient.
- Performance: one canvas, rAF loop paused off-screen, DPR ≤ 2.

**Hero copy**
- Eyebrow (mono): `RONN MATHEW SINO · KOCHI, INDIA`
- H1: `Tech that *works* for the business.`
  (Alternatives Ron may swap in via `site.ts`: `Where technology meets *business*.` · `I turn business problems into *working* systems.`)
- Sub: `Tech consulting, data, AI & automation. I took a WhatsApp automation SaaS from architecture to paying customers in four months, did ML research at IIT Mandi, and I'm now building purchasing software for my family's retail store.`
- Status pill: `Open to tech consulting, data & AI roles · available now` (small pulsing teal dot)
- CTAs: `See my work` (→ #work) · `Résumé` (→ /resume.pdf) · small icon links: GitHub, LinkedIn, email
- Scroll cue: tiny mono `scroll` label with a 1px line that animates down.

### 5.2 Signal → Value (standout 2) — the business side
A pinned scroll sequence (desktop; ~250vh of scroll) that tells Ron's story as a **process flow**, a nod to process mining:
1. The single line from the hero flows in from the left and becomes the first edge of a horizontal flow graph.
2. Five nodes reveal one by one as you scroll, each with a mono label and one real metric:
   - **Signal** — `Audio from 6 devices · 10 scenes`
   - **Model** — `+11.6 pts avg accuracy on unseen devices` (53.9% → 65.5%, PaSST + GRL)
   - **Product** — `Architecture → live customers in 4 months` (wizechat)
   - **Customers** — `~20 businesses onboarded · 16 active` (across WizeX)
   - **Value** — `₹11.7L ARR · ROI pitch: 82% cheaper than a hire`
3. Small "tokens" (dots) travel along the edges between nodes, like events moving through a process map; numbers count up as nodes appear.
4. Section caption (big, then fades): `From signal to value.` Small line under it:
   `I care about the whole path — the model, the product, and the people who pay for it.`
- **Mobile:** no pinning. Vertical flow: nodes stacked with a connecting line that draws as you scroll; numbers count up once.
- **Reduced motion:** static diagram, all nodes visible.
- Build in SVG (crisp, accessible): include an accessible text list of the five steps for screen readers.

## 6. Section copy

### About
> I studied Computer Science & Business Systems because I grew up in a business family and kept seeing how much better a
> business runs when the people building its technology understand the business. That's the work I want to do.
>
> At WizeX (BigBytes LLP) I sat with small-business owners, mapped how they handled customers on WhatsApp, built the ROI case
> we sold on, and project-managed our product from architecture to paying customers in four months. Before that I co-founded
> TripAmigo, a college-travel company, and did ML research at IIT Mandi and in my final-year project — work that earned a MeitY
> IndiaAI Fellowship and a first-author IEEE paper. Right now I'm building purchasing software for my family's two-branch
> baby and kids store, and learning process mining, because finding where a process leaks time and money is exactly the
> problem I like.
>
> Off the keyboard: trekking, competitive 10K and trail runs, long cycling rides, and any trip that ends somewhere green.

Small fact row (mono chips): `B.Tech CSBS · RSET · 2026` · `CGPA 8.34` · `MeitY IndiaAI Fellow` · `First-author IEEE paper`

### Experience (timeline; each row: role, org, dates, 2–5 bullets, hover reveals tags)
1. **Operations Head, WizeX · BigBytes LLP** · Dec 2025 – Sep 2026 · *wizechat (main product), wizeflow, salescamp*
   - **wizechat** (WhatsApp automation for small businesses): ran discovery with ~20 non-technical owners, mapped their customer workflows and designed automations to fit. Across WizeX: 16 active clients, ₹11.7 lakh ARR.
   - Built the ROI case at the core of the sales pitch: automation cost ~18% of hiring an extra employee, an 82% saving.
   - Project-managed the build from architecture to live customers in 4 months: planned milestones, delegated work across the tech team, and managed domains and hosting on DigitalOcean and Cloudflare.
   - **wizeflow**, a customisable clinic workflow-management product: 2 clinic clients. **salescamp**, a short outbound sales pilot: trained callers with scripts and a progress-tracking web app; ~10 demos, 2–3 paid conversions.
   - Automated internal expense, accounts and work tracking in Google Sheets with Apps Script and Gemini.
   - Links: case study → /work/wizex · [BigBytes](https://bigbytes.org)
2. **Research Intern (team lead) — Indian Institute of Technology Mandi** · Feb 2025 – Jun 2025
   - Reduced "device shift", the accuracy drop when audio comes from a different phone or recorder than the training data: +12.2% (GRL) and +5.6% (CST) on unseen devices over a no-adaptation baseline (DCASE TAU 2020).
   - Built modular Python/PyTorch pipelines over 16.9k+ audio clips using PaSST, a pretrained audio transformer; validated the methods first on SVHN → MNIST (92.5% target accuracy).
   - Links: github.com/UDA-IIT-Mandi/UDA-Gradient-Reversal-Layer · github.com/UDA-IIT-Mandi/UDA-Cycle-Self-Training
3. **Vice President — Kerala Management Association, RSET Chapter** · Sep 2024 – Dec 2025
   - Led planning and coordination of 5+ events bridging engineering and management students; supported delegate management at the 42nd KMA Annual Management Convention 2025.
4. **Co-Founder — TripAmigo** · Apr 2024 – Jun 2025 · *college tours company, Kochi*
   - Sold custom tours to ~20 colleges (60+ travellers each), designing itineraries and streamlining trip-planning workflows.
   - Built and deployed the company website, tripamigo.in, and ran digital marketing.
5. **Education — B.Tech, Computer Science & Business Systems, Rajagiri School of Engineering & Technology** · Oct 2022 – May 2026 · CGPA 8.34 · MeitY IndiaAI Fellowship (₹1,00,000) for final-year research

**Leadership** (compact sub-list under the timeline)
- Chairperson, RSET Astronomy Club (May 2025 – Apr 2026; earlier Operations Co-Lead and Acting Chairperson) — ran live data workshops on the NASA Exoplanet Archive, MAST and Galaxy Zoo.
- Organizer, HackQuest'25 — core organizing team for a 24-hour hackathon at RSET (Oct 2025).

### Work
Three large case-study cards (visual, title, one-line outcome, 2–3 metric chips, "Read case study →"), then four compact project cards.

**Case-study cards** (in this order)
1. *wizechat at WizeX* — "WhatsApp automation for small businesses: from customer discovery to paying customers in 4 months." Chips: `₹11.7L ARR across WizeX` · `16 active clients` · `82% ROI pitch`. Visual: `wizechat-inbox-dark.png` cropped to the chat area, with the WhatsApp customer view overlapping in a phone frame; small wizechat logo.
2. *Kids Mart Purchase & Reorder App* — "Purchasing software for my family's two-branch baby and kids store, built on top of its existing ERP." Chips: `Procurement & inventory` · `SQL Server` · `Stage 2: RAG assistant (planned)`. Visual: `kids-mart-building.webp`. **Construction tape** across one corner of the card (see §7.3).
3. *Domain Adaptation for Acoustic Scene Classification* — "Keeping sound-recognition models accurate when the recording device changes." Chips: `53.9% → 65.5% on unseen devices` · `MeitY IndiaAI Fellowship` · `Team lead`. Visual: t-SNE before/after thumbnail.

**Compact project cards** (title, one line, tags, links)
- *Voice Scam Shield* — Hack-Nation Global AI Hackathon (Aug 2025), built with Roshan Sherry. I built the backend: a FastAPI service combining voice-activity detection, Whisper transcription, AASIST-L voice-deepfake detection and scam-phrase rules into one risk score (Safe / Suspicious / Scam); Roshan built the mobile-first frontend. `FastAPI` `Whisper` `AASIST-L` · [Code](https://github.com/Roshan-Sherry/voice-scam-detector). Never imply Ron wrote the whole project.
- *FoodFit* — Built in 24 hours at Hacksus'25 as team lead: a full-stack ML web app that tracks food consumption and predicts waste (UN SDG 12). `Python` `TypeScript` `React` `REST API` · [Code](https://github.com/RonnMath03/FoodFit).
- *TripAmigo website* — Production site for the travel company I co-founded. `React` `TypeScript` `Tailwind` `Vite` · [Live](https://www.tripamigo.in/) [Code](https://github.com/RonnMath03/TripAmigo).
- *Sustania* (last, visually quietest) — Team lead on an Arduino IoT irrigation system with a React dashboard, SQLite back end and a scikit-learn model (Jul – Nov 2024). `Arduino` `React` `scikit-learn` · [Code](https://github.com/RonnMath03/Sustania). **No accuracy figure, no paper link** (Ron's choice). Image: `Sustania/media/Screenshots/1-dashboard.png`.

### Hackathons (compact strip of 3 tiles + a one-line "also")
- **Hack-Nation Global AI Hackathon** · Aug 2025 · built the backend of Voice Scam Shield
- **Hacksus'25** · Mar 2025 · team lead, FoodFit in 24 hours
- **HackQuest'25** · Oct 2025 · organizer
- Also: AI Builders Lab Bootcamp, Reply Code Challenge, GenCyS CTF, Hacktivate and HacKernel 2.0 (Hack Club RSET)

### Publications
- **R. M. Sino**, A. A. Pius, D. James, M. Antony, A. Rao, A. Dileep. *State-of-the-Art Domain Adaptation in Deep Learning for Acoustic Scene Classification.* ICTEST 2026, IEEE Xplore. `[Paper](https://ieeexplore.ieee.org/abstract/document/11722993)` `[Code](https://github.com/RonnMath03/UDA-mfdwc-wavelet_features)` — tag: `Literature review` · `First author`
- Only this paper. Do **not** list the Sustania paper.

### Skills — two columns, "Build" and "Run", plus a "Learning" line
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

**Learning:** Process Mining Fundamentals — Celonis Academy (in progress) · IBM Artificial Intelligence Fundamentals (Dec 2024)

Interaction: hovering/tapping a "Run" item softly highlights related "Build" items (e.g. Operations ↔ SQL, Google Apps Script; Value & sales ↔ WhatsApp Business API). Keep it subtle.

### Contact
- Big heading: `Let's build something that *matters*.`
- Line: `I'm looking for roles where technology, data and business decisions meet — tech consulting, AI & automation, process intelligence. The fastest way to reach me is email.`
- Email button `ronnmathewsino@gmail.com` with copy-to-clipboard (toast "Copied") + mailto fallback.
- Links: LinkedIn (linkedin.com/in/ronnmathewsino), GitHub (github.com/RonnMath03), Résumé PDF.
- Footer: `© 2026 Ronn Mathew Sino · Built with Astro, hosted on GitHub Pages` + source link to the repo.

## 7. Case studies (template: summary card → Problem → What I did → Results → What I learned / next)

### 7.1 /work/domain-adaptation
Summary card: **Role** Team lead (IIT Mandi internship and final-year project) · **Timeline** Feb 2025 – Mar 2026 ·
**Team** Ronn Mathew Sino (lead), Amisha Angel Pius, Ashwin Rao K, Merin Antony · Guide Dr. Divya James (RSET) · Mentor Abhishek Dileep (IIT Mandi) ·
**Stack** PyTorch, PaSST, MFDWC, GRL (DANN), Cycle Self-Training · **Funding** MeitY IndiaAI Fellowship (₹1,00,000) ·
**Outcome** PaSST + GRL raised average accuracy on unseen devices from 53.9% to 65.5%.

- **Problem:** A model trained on audio from one device loses accuracy when the same scenes are recorded on a different phone or recorder. Labelling new data for every device doesn't scale.
- **What I did:** At IIT Mandi we first validated GRL and CST on the SVHN → MNIST digit benchmark, then paired PaSST with GRL and CST on DCASE TAU Urban Acoustic Scenes 2020 Mobile (+12.2% with GRL, +5.6% with CST on unseen devices). Phase 3 (final-year project) added MFDWC, a lightweight wavelet-based feature extractor, and built a modular framework where the feature extractor and adaptation method are swappable, evaluated device-to-device (a → b, c, s1, s2, s3).
- **Results:** render this table as an animated grouped bar chart (baseline vs best adapted per device) plus the full table below it:

| Evaluation | MFDWC baseline | MFDWC + GRL | PaSST baseline | PaSST + CST | PaSST + GRL |
|---|---|---|---|---|---|
| a → a (source) | 56.97 | 58.79 | 81.21 | 78.48 | 76.67 |
| a → b | 42.25 | 48.63 | 62.92 | 63.83 | 68.69 |
| a → c | 50.15 | 55.62 | 71.73 | 74.77 | 74.16 |
| a → s1 | 30.30 | 34.85 | 48.18 | 47.58 | 63.64 |
| a → s2 | 33.94 | 33.03 | 39.39 | 50.91 | 59.09 |
| a → s3 | 31.82 | 32.76 | 47.27 | 57.58 | 61.82 |
| **Avg, target devices** | 37.69 | 40.98 | 53.90 | 58.93 | **65.48** |

- **Interactive t-SNE compare slider:** before/after drag slider using `results/plots/plots_passt_baseline/tsne_by_domain.png` (left, "No adaptation — devices form separate clusters") and `results/plots/plots_passt_grl/tsne_by_domain.png` (right, "PaSST + GRL — device clusters merge"). Source: public repo `RonnMath03/UDA-mfdwc-wavelet_features` (clone it; also see `results/plots/*/per_class_accuracy.png`). Convert to WebP; if the plots have white backgrounds, place them in a light "paper" frame in dark mode rather than inverting.
- **Key findings:** every adapted model beats its baseline on average; GRL aligns devices better than CST; accuracy–efficiency trade-off — PaSST is far more accurate, MFDWC is much lighter and still gains ~3.3 pts from GRL; adaptation costs a few points on the source device.
- **Note:** show only the final-year table above. Don't reproduce the IIT Mandi results table or per-method SVHN → MNIST numbers (the setups differ and the numbers would conflict with Ron's resume). Small footnote: "IIT Mandi and final-year experiments use different setups, so their baselines aren't directly comparable." 
- Links: Code (final-year repo + the two IIT Mandi repos), Paper (ICTEST 2026, literature review).

### 7.2 /work/wizex — "wizechat at WizeX"
Naming (strict): company brand **WizeX** (capital W, capital X); employer **BigBytes LLP**; products **all lowercase**: **wizechat** (main product), **wizeflow**, **salescamp** — even at the start of a sentence or heading.

Summary card: **Role** Operations Head, WizeX · BigBytes LLP · **Timeline** Dec 2025 – Sep 2026 · **Products** wizechat (main), wizeflow, salescamp ·
**What I owned** customer discovery, the ROI case, project management, hosting & domains, client onboarding ·
**Outcome (across WizeX)** live customers in 4 months · ~20 clients onboarded · 16 active · ₹11.7 lakh ARR ·
**Links** [BigBytes](https://bigbytes.org). Product link `https://chat.bigbytes.org` only if `site.ts` has `wizex.productLive = true` (default **false**; Ron will confirm when the app has moved there). **Never link to wizex.tech** (being shut down).
Logos: `assets-inbox/wizex/` — `wizechat-logo.svg` and `wizeflow-logo.svg` have white wordmarks: inline them and switch the white fills to `currentColor` so they work in light mode; `wizex-logo-on-white.png` sits on a light "paper" chip in dark mode.

- **Problem:** Small businesses — coaching institutes chasing admissions, clinics taking bookings — get most of their enquiries on WhatsApp but can't afford someone to answer them 24/7.
- **The product:** a multi-tenant WhatsApp automation platform:
  - a **shared team inbox** where a bot handles the conversation and a person can *Take Over* or *Resolve* at any point, with contact details, tags and the active bot alongside;
  - a **visual no-code flow builder** (messages, buttons, list menus, ask for text / phone / email, conditions, delays, templates) with a simulator and publish/pause;
  - native WhatsApp **list menus and buttons** for things like booking an appointment, choosing a service or editing a booking;
  - campaigns, contacts and per-company admin; light and dark themes.
- **What I did:**
  - Ran discovery with ~20 non-technical owners, mapped their customer workflows and designed automations to fit.
  - Built the ROI case at the core of the sales pitch: automation cost ~18% of hiring an extra employee, an 82% saving. (It's one ROI case used across the pitch — never "each client saved 82%".)
  - Project-managed the build from architecture to live customers in 4 months: planned milestones, delegated work across the tech team, managed domains and hosting on DigitalOcean and Cloudflare. **Ron did not code the product** — never write "I built" for wizechat; use "project-managed", "led", "delegated", "designed the automations".
  - Onboarded clients.
- **Results (big animated numbers, labelled "across WizeX"):** `4 months` architecture → live · `~20` clients onboarded · `16` active · `₹11.7L` ARR · `82%` cheaper than hiring an extra employee (the ROI case).
- **Beyond wizechat:** two short cards side by side.
  - **wizeflow** — a customisable clinic workflow-management product (patient queue and tokens, calendar, patient records, doctors, services); 2 clinic clients. Use `wizeflow-logo.svg` and the screenshot `assets-inbox/wizex/wizeflow-queue.png` (today's patient queue; patient names already blurred — keep them blurred, never crop to the names).
  - **salescamp** — a short outbound sales pilot: trained callers with scripts and a web app to track their progress; ~10 demos, 2–3 paid conversions (those clients are part of the ~20 above). Present it honestly as a pilot that didn't fully work out, with the lesson: cold outbound was slow to convert for our customers; most demos stopped at the demo or the trial. (Ron may refine the lesson.)
- **Internal automation:** automated the company's own expense, accounts and work tracking in Google Sheets with Apps Script and Gemini. (Do not mention Claude here.)
- **What I learned:** shipping fast depends on clear milestones, ownership and talking to customers every week. (Ron may refine.)

**Visuals (all in `assets-inbox/wizechat/`):**
- **Signature — "Two sides of one conversation":** `wizechat-inbox-dark.png` (agent view) on the left and `wizechat-whatsapp-customer-view.png` in a phone frame on the right, showing the same bot flow (Welcome → role → #1 goal). On scroll, matching bubbles highlight in sync, step by step. Mobile: stack them, phone first.
- **List-menu gallery:** `whatsapp-list-menu-services.png` (Our Services → Hair → Hair Treatment list) and `whatsapp-list-menu-edit-booking.png` (booking confirm / edit), in phone frames, slight overlap and parallax. Caption: "Booking flows built from native WhatsApp list menus and buttons."
- **Campaign demo video (already processed — don't re-encode):** `wizechat-campaign-demo.mp4` (portrait 630×1108, 12.3 s, muted, H.264, 0.4 MB) + `wizechat-campaign-demo-poster.jpg`. It shows a personalised car-wash offer campaign on WhatsApp turning into a booking in three taps (offer → "Premium + Vacuum" → "Today" → "Confirmed"). Show it inside a phone frame at a moderate size (it's low resolution), next to the copy about campaigns. `autoplay muted loop playsinline preload="none"`, lazy-load, pause off-screen; reduced motion → poster with a play button. Caption: "A campaign that turns into a booking in three taps." Ignore the raw `wizechat-demo.mov` (gitignored).
- **Flow builder:** `wizechat-flow-builder.png` (no-code canvas: message → ask → condition → buttons → notify) as a wide image in a browser frame; `wizechat-flow-simulator.png` (the same flow being tested in the built-in WhatsApp simulator) as a second, smaller image or a crossfade on scroll. Caption: "Flows are built visually and tested in a simulator before they go live." The node text is deliberately too small to read; don't zoom in on it.
- Screenshot rules: never show phone numbers, client names or real customer messages; never show dashboard stats that contradict the numbers above.

### 7.3 /work/kids-mart  (status: under construction)
Summary card: **Role** Product owner — requirements, data design, building it · **Timeline** Oct 2026 – present ·
**Client** Kids Mart — "The One Stop Shop for Babies & Kids" — my family's two-branch store in Changanacherry, Kottayam ·
**Stakeholders** the owner (my father, non-technical) and each branch's purchase manager ·
**Stack** Microsoft SQL Server (the store's ERP, via a read-only login), SQL · **Status** Stage 1 in progress (purchasing not live yet); Stage 2 planned ·
**Link** [Kids Mart on Google Maps](https://share.google/Rjz4qHbKBIGM5mDwl)
**Never name the ERP vendor.** Say "the store's ERP" or "its SQL Server ERP".

- **The store:** clothes, toys, accessories, cradles, ride-ons and more for babies and children up to about 8 — thousands of items across many brands, sizes and suppliers. Sales are seasonal: Onam is by far the biggest peak, with Christmas and school opening behind it.
- **Problem:** The branches track purchases, shelf checks and supplier orders on paper and WhatsApp. The ERP gives the same item a new product code every time it's re-purchased, so an item's history is scattered and it's hard to know what to reorder, and when.
- **What I'm doing:**
  - Gathered requirements from the non-technical owner and wrote them up as a PRD for the purchase-to-shelf process: supplier orders, stock counts, WhatsApp purchase lists and delivery tracking.
  - **Stage 1 (in progress):** integrating with the store's SQL Server ERP through a read-only SQL login, using SQL to link item records whose codes change on every repurchase, so reorders are tracked by brand, category and size. Purchasing first, then stock counting.
  - **Stage 2 (planned — always label it "planned"):** a RAG assistant for the purchase managers that retrieves sales history, supplier catalogues and past orders to answer stock questions and draft reorder suggestions that account for seasonal peaks such as Onam.
- **Results:** `TODO(Ron)` — fill after go-live. Until then show a "What success looks like" list, clearly labelled as goals, not results.

**Photos (`assets-inbox/kids-mart/`):** `kids-mart-building.webp` (hero of the case study; building with the "One Stop Shop for Babies & Kids" sign), `kids-mart-storefront-rideons.webp` (storefront with ride-on cars), `kids-mart-interior.webp` (shelves and counter). Treat them with a consistent subtle grade so they sit well on the dark theme; use them in an asymmetric gallery.

**Under-construction treatment (fun but classy):**
- **Construction tape:** a strip of diagonal stripes in `--amber` and `--bg` (stay on palette, not hazard yellow/black), rotated ≈ −4°, with mono text scrolling along it:
  `WORK IN PROGRESS ● STAGE 1: PURCHASING & STOCK ● STAGE 2: AI REORDER ASSISTANT — PLANNED ●`. On the home card it crosses one corner; on the case-study page it runs across the full width under the title. Slow marquee, pauses on hover, static with reduced motion.
- **Build-progress tracker** like a construction schedule: `PRD ✓` → `Stage 1: purchasing — building, not live yet` (animated striped progress bar) → `Stock counting — next` → `Stage 2: RAG reorder assistant — planned`. Don't show any go-live dates.
- Optional micro-detail: a small original hard-hat or traffic-cone SVG next to the status.
- Stage labels and status live in `site.ts` (`kidsMart.stages`) so Ron can update them; `kidsMart.underConstruction = false` removes the tape.

## 8. SEO & meta
- Title: `Ronn Mathew Sino — Tech consulting, data, AI & automation`
- Description: `Working where technology meets business: led a WhatsApp automation SaaS (WizeX, BigBytes LLP) from discovery to ₹11.7 lakh ARR, ML research at IIT Mandi (MeitY IndiaAI Fellow), and retail purchasing software in progress.`
- Generate an OG image (1200×630) at build time or as a static PNG: dark forest background, sunset-gradient waveform, name + one-liner.
- `sitemap` integration, `robots.txt`, canonical URLs, JSON-LD `Person` (name, url, sameAs LinkedIn/GitHub, alumniOf RSET).
- Favicon: monogram "R" or "RMS" in Geist Mono on `--bg` with a teal → amber stroke; SVG + PNG fallbacks.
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

**Phase 0 — Clean slate & skeleton**
- Tag the last old-site commit as `old-site-2024` and push the tag. Remove the old site files (index.html, style*.css, images, readme.md) — history keeps them. Keep CLAUDE.md, SPEC.md and `assets-inbox/`.
- Scaffold Astro + TS + Tailwind; add `withastro/action` deploy workflow, `.nojekyll`, `.gitignore` (include `node_modules`, `dist`, `.astro`, `.screenshots/`, `.overnight/`, `assets-inbox/**/*.mov`), `PROGRESS.md`.
- Tokens (`tokens.css`), Fontsource fonts, theme toggle with no-flash bootstrap, Base layout, nav, footer, placeholder home.
- Playwright screenshot script (`npm run shots`).
- If `.claude/skills/` doesn't already contain Emil Kowalski's skills (Ron installs them before an overnight run), try `npx skills@latest add emilkowalski/skills` — but only in an interactive session; in overnight mode skip it and note it in PROGRESS.md.
- ✅ Acceptance: builds, deploy workflow valid, theme toggle works without flash, screenshots taken, first deploy to ronnmath03.github.io succeeds after Ron's OK.

**Phase 1 — All content, static**
- `src/content/site.ts` with every piece of copy above; all home sections built responsive in both themes, no fancy motion yet.
- Résumé link, project cards, publications, skills, contact with copy-to-clipboard.
- ✅ Acceptance: every section readable and polished at 390px and 1440px; no `TODO(Ron)` visible in the UI.

**Phase 2 — Hero waveform (standout 1)**
- Canvas waveform per §5.1, SplitText headline entrance, scroll handoff, reduced-motion and touch behaviour.
- ✅ Acceptance: 60 fps feel, pauses off-screen, looks great in both themes, Lighthouse perf still ≥ 90 mobile.

**Phase 3 — Signal → Value (standout 2) + site-wide motion**
- Pinned SVG process-flow sequence per §5.2 (desktop) and vertical version (mobile).
- Subtle scroll reveals for sections, staggered lists, nav show/hide on scroll, Lenis on fine pointers, magnetic primary buttons, Build ↔ Run highlight.
- ✅ Acceptance: run Review Animations / Animation Performance skills if installed; nothing janky; reduced motion fully respected.

**Phase 4 — Case studies**
- `/work/[slug]` pages per §7 (wizex, domain-adaptation, kids-mart): summary card, sections, animated results chart, t-SNE compare slider, big-number counters, demo video, phone-frame galleries, next/previous case-study links, page transition (View Transitions API via Astro's `<ClientRouter />` if it plays well with GSAP; otherwise simple fade).
- ✅ Acceptance: all three pages complete, images optimised, TODOs only in `site.ts`, never visible.

**Phase 5 — Polish & launch**
- SEO/meta/OG/sitemap/JSON-LD/favicon/404 per §8; accessibility pass; performance pass; final screenshots; Lighthouse scores in PROGRESS.md.
- Update the GitHub profile README (`RonnMath03/RonnMath03`) only if Ron asks — not part of this repo.
- ✅ Acceptance: quality bar in CLAUDE.md met.

**Phase 6 (optional, ask first) — "Ask me" prompt chips**
- Inspired by slxmanagement.com: 4 chips under the contact heading (e.g. "What would you do for my team?", "Tech or business?", "Show me something you shipped", "How do you use AI?"). Clicking one types out a short pre-written answer from `site.ts`. No LLM, no API — fully static.
