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
Top nav (minimal, appears after hero on desktop; compact menu on mobile): Work · Experience · About · Contact · theme toggle · Résumé button.
Order of selected-work entries on the home page: WizeX → Kids Mart → Domain Adaptation (business first, matching the positioning).

## 4. Visual design (revised 2 Dec 2026: "less AI, more person")

Ron's verdict on the first build: it looked AI-generated. Pill boxes, blinking dots, chips, mono labels and gradient accents
are the giveaways. This section replaces the original design rules. **If anything elsewhere in this spec or in the current
code contradicts this section, this section wins.**

**The brief in one line:** a well-set personal site that reads like a confident CV written by a person: typography and real
content do the work, the waveform is the one bold visual, and everything else is quiet.

### What to remove everywhere (the "tells")
- Pills, chips, badges and tag lozenges of any kind (status pill, metric chips, stack tags, "Pilot" badges). Use plain text.
- Blinking, pulsing or glowing dots and status lights.
- Monospace for labels, dates or numbers. Uppercase or letter-spaced labels. Eyebrow labels above headings.
- Numbered section labels ("01 — About"). Numbering only where the content really is a sequence (Signal → Value steps, the Kids Mart build stages, the two-sides steps).
- A single accent word in a headline set in italic, another font or a gradient. No gradient text anywhere.
- Meta strings joined with middle dots ("A · B · C"). Use commas, line breaks or a small definition list.
- "→" appended to links and buttons.
- Content chopped into identical bordered cards with hover lift, glow or shadows. Grain overlays. Glassy blurred nav.
- Count-up numbers, fade-and-rise reveals on every section, magnetic buttons, smooth-scroll hijacking (Lenis).
- Emoji and decorative icons. Icons only where they're the control itself (theme toggle, menu, video play).
- **Em dashes (—) in any site copy.** Use a colon, comma, full stop or parentheses instead. En dashes stay only in number and date ranges ("2024–2025"), unspaced.
- Clichéd copy: "Let's build something that matters", "passionate", "crafting", "seamless", "leverage".

### Colour (keep the forest + teal + sunset idea, but as colour, not tinted black)
Dark (default):
| token | value | use |
|---|---|---|
| `--bg` | `#0E2620` | page background: a deep forest green that clearly reads as green, not near-black |
| `--raised` | `#143129` | the few raised areas (device frames, table header, tooltip) |
| `--line` | `#2A4A40` | hairlines, only where they separate entries |
| `--text` | `#EDE8DC` | body |
| `--muted` | `#A3B5AC` | dates, secondary text |
| `--teal` | `#4FB3A9` | links, focus ring |
| `--amber` | `#F2A65A` | sunset: waveform, key figures in case-study results, construction tape |
| `--coral` | `#E8805E` | sunset: waveform only |

Light: `--bg #F1F4EF` (a pale sage, not cream) · `--raised #E4EBE4` · `--line #C9D5CC` · `--text #13261F` · `--muted #4E6058` ·
`--teal #17607A` · `--amber #985616` (Ron approved the darker amber) · `--coral #B5492B`.

The sunset gradient (teal → amber → coral) is used **only** by the waveform canvases (hero, 404, OG image). Check AA
contrast in both themes with `scripts/contrast.mjs` and adjust lightness slightly if needed.

### Type
- **One family: Literata** (variable, with optical sizes; self-host `@fontsource-variable/literata`, roman and italic). A
  contemporary book serif: it sets Ron apart from the default sans-serif developer portfolio and suits a consulting reader.
  Remove Geist, Geist Mono and Instrument Serif.
- Body 18px / line-height 1.6, measure 60–68 characters. Left-aligned, ragged right. Hanging punctuation where supported.
- Scale (≈1.25, Elements of Typographic Style): 14 · 16 · 18 · 22 · 28 · 36 · 46 · 60px; fluid with `clamp()` only for the top two.
- Headings: sentence case, weight 600 at display optical size, normal tracking. The H1 (Ron's name) is the only very large type.
- Figures: `font-variant-numeric: lining-nums tabular-nums` for dates, tables and results; old-style figures are fine in running text.
- Italic only for its real jobs: publication titles, the occasional emphasis in a sentence.
- Small secondary text (dates, tools) is just smaller and `--muted`, in sentence case.

### Layout
A CV-like grid: a narrow margin column for dates and places, and one text column. No sticky sidebar.
```
desktop ≥ 1024px                                   phone
┌──────────────────────────────────────────┐       ┌─────────────────────┐
│ Ronn Mathew Sino            (nav, theme)  │       │ Ronn Mathew Sino  ≡ │
│                                           │       │                     │
│ RONN MATHEW SINO  (H1, very large)        │       │ H1                  │
│ one-sentence positioning                  │       │ positioning         │
│ short factual paragraph · text links      │       │ paragraph, links    │
│ ~~~~~~~~ waveform (full bleed) ~~~~~~~~~~ │       │ ~~~ waveform ~~~    │
│                                           │       │                     │
│ Signal → Value (full width, sequence)     │       │ vertical sequence   │
│                                           │       │                     │
│ 2025–26     │ Experience entry            │       │ Dec 2025 – Sep 2026 │
│ Kochi       │ role, org, 2–5 bullets      │       │ entry               │
│             │                             │       │                     │
│ Selected work: large image, title, one    │       │ image, title, line  │
│ sentence, one outcome line (no card box)  │       │                     │
└──────────────────────────────────────────┘       └─────────────────────┘
```
- Margin column ~11rem, text column ≤ 40rem, generous vertical space between sections (≈ 6–8rem desktop).
- Sections are separated by space and a sentence-case heading, not by boxes. A hairline only between repeated entries where it helps.
- Images and device frames: 6px radius, no shadow (device frames may have a very soft one). Everything else has square corners.
- Nav: name on the left; Work, Experience, About, Contact, theme toggle on the right; solid `--bg`, no blur. Phones: a menu.

### Components
- **Links:** `--teal`, underlined (1px, offset 0.2em). Hover darkens or thickens the underline. No arrows.
- **Buttons:** almost none. "Résumé (PDF)", "Email", "LinkedIn", "GitHub" are text links. The email address has a small
  "Copy" text button beside it that changes to "Copied" (keep the aria-live toast behaviour).
- **Tools/stack:** a plain muted line, e.g. "Python, PyTorch, FastAPI".
- **Selected work entries (home):** a large image (full text-column width or wider), the title as a link, one sentence, and
  one outcome line in plain text, e.g. "₹11.7 lakh ARR and 16 active clients across WizeX". No border, background or hover lift.
- **Case-study summary:** a small definition list (Role, When, Team, Tools, Outcome) in two columns on desktop, not a card.
- **Results:** a plain table or a short list with large Literata figures in `--amber`. Static: no count-up.
- **Chart (domain adaptation):** keep the grouped bars and table, but draw them static (no grow-in).
- **Construction tape (Kids Mart): keep it.** It is specific and playful, the one deliberate exception, and Ron asked for it.
  The slow marquee stays (pauses on hover, static under reduced motion).

## 5. The two standout moments (and nothing else moves on its own)

Motion rules: the hero waveform and the Signal → Value sequence are the only motion that happens without the visitor doing
something. Motion that answers an action is welcome when it shows what changed (theme toggle, menu, copy, compare slider,
video play, the two-sides steps following scroll). No section reveals, no count-ups, no hover lifts.

### 5.1 Hero: the living waveform (standout 1)
- Keep the built waveform (layered lines with the sunset gradient, pointer/touch swell with spectrogram dots, calm-and-converge
  on scroll, off-screen pause, DPR ≤ 2, static under reduced motion). It sits full-bleed under the text.
- Remove the per-word headline entrance. The text is simply there on first paint.
- Remove the eyebrow, the status pill and the `scroll` cue.

**Hero copy**
- H1: `Ronn Mathew Sino`
- Lede (one sentence, larger than body): `I work where technology meets business: tech consulting, data, AI and automation.`
- Paragraph: `I project-managed a WhatsApp automation product from architecture to paying customers in four months, did ML research at IIT Mandi, and I'm now building purchasing software for my family's retail store in Kerala. Based in Kochi and available now.`
- Links (text, one line, comma-free spacing is fine): `Selected work` (→ #work), `Résumé (PDF)`, `Email`, `LinkedIn`, `GitHub`.

### 5.2 Signal → Value (standout 2): the business side
A scroll sequence that tells Ron's story as a **process flow**, a nod to process mining. Numbered steps are right here because
it really is a sequence.
1. The single line from the hero flows in and becomes the first edge of a horizontal flow (desktop, pinned for ~200vh).
2. Five steps appear one by one as you scroll; each has a sentence-case name, one figure and one short line:
   - **Signal:** 10 scenes, audio from 6 devices
   - **Model:** +11.6 points average accuracy on unseen devices (53.9% → 65.5%, PaSST + GRL)
   - **Product:** architecture to live customers in 4 months (wizechat)
   - **Customers:** ~20 businesses onboarded, 16 active (across WizeX)
   - **Value:** ₹11.7 lakh ARR; the ROI pitch: 82% cheaper than hiring
3. Small dots travel along the edges between steps, like events moving through a process map. Keep them small and slow; no glow. Figures appear with the step (no counting).
4. Heading: `From signal to value`. Line under it: `I care about the whole path: the model, the product, and the people who pay for it.`
- **Phones:** no pinning. A vertical flow; the connecting line draws as you scroll.
- **Reduced motion:** the static diagram, all steps visible.
- SVG plus a real ordered list for screen readers (already built in Phase 1).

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
Naming (strict): company brand **WizeX** (capital W, capital X); employer **BigBytes LLP**; products **all lowercase**: **wizechat** (main product), **wizeflow**, **salescamp**, even at the start of a sentence or heading.

Summary list (Role, When, Team, Tools, Outcome as a definition list; write the values as plain sentences, no " · "): **Role** Operations Head, WizeX · BigBytes LLP · **Timeline** Dec 2025 – Sep 2026 · **Products** wizechat (main), wizeflow, salescamp ·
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
  - **salescamp**: a short outbound sales pilot: trained callers with scripts and a web app to track their progress; ~10 demos, 2–3 paid conversions (those clients are part of the ~20 above). Present it honestly as a pilot that didn't fully work out, with the lesson: cold outbound was slow to convert for our customers; most demos stopped at the demo or the trial. (Ron may refine the lesson.)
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

**Phase 6: Design revision ("less AI, more person")**
- Apply the revised §4 across every page: Literata only (remove Geist, Geist Mono, Instrument Serif), the new colour tokens, the CV-like margin-column layout (remove the sticky sidebar), plain text instead of every pill, chip, tag and badge, no status dot, no eyebrows, no uppercase labels, no numbered section labels, no gradient text, no "→" on links, no " · " meta strings, no card boxes, hover lifts or count-ups.
- Rewrite the hero per §5.1 and the contact section per §6.
- Remove every em dash (—) from `site.ts` and all page copy (use a colon, comma, full stop or parentheses). Keep unspaced en dashes in ranges.
- Regenerate the OG image and favicons with the new type (`scripts/make-icons.mjs`).
- Update the tests (`check-*.mjs`) for the new markup. Add a check that the built HTML has no "—", no "→" in link text and no uppercase-transformed labels.
- Review the screenshots against §4's list of tells, page by page, before finishing. Remove anything that still reads as a template.
- ✅ Acceptance: all tests pass, Lighthouse still 100 (404 SEO aside), AA contrast in both themes, and none of the §4 tells left.
- (The earlier "Ask me" chips idea is dropped.)
