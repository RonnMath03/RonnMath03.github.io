// Single source of truth for all copy and data (CLAUDE.md). Components never hard-code copy.
// Facts come only from SPEC.md. Markup conventions inside strings:
//   *word*    → Instrument Serif accent word (headings only, via splitAccent)
//   **text**  → <strong> (body copy, via the Rich component)

export const meta = {
  name: 'Ronn Mathew Sino',
  title: 'Ronn Mathew Sino — Tech consulting, data, AI & automation',
  description:
    'Working where technology meets business: led a WhatsApp automation SaaS (WizeX, BigBytes LLP) from discovery to ₹11.7 lakh ARR, ML research at IIT Mandi (MeitY IndiaAI Fellow), and retail purchasing software in progress.',
  url: 'https://ronnmath03.github.io',
  repo: 'https://github.com/RonnMath03/RonnMath03.github.io',
  year: 2026,
} as const;

export const links = {
  email: 'ronnmathewsino@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ronnmathewsino',
  github: 'https://github.com/RonnMath03',
  resume: '/resume.pdf',
} as const;

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;

/**
 * Case-study pages (/work/*) exist since Phase 4. false hides every link to them again
 * (cards show `ui.caseStudySoon` instead), e.g. if a page needs to come down.
 */
export const caseStudiesPublished = true;

export const ui = {
  skipLink: 'Skip to content',
  resumeButton: 'Résumé',
  themeToggle: 'Toggle colour theme',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  footer: `© ${meta.year} Ronn Mathew Sino · Built with Astro, hosted on GitHub Pages`,
  footerSource: 'Source',
  scrollCue: 'Scroll',
  readCaseStudy: 'Read case study',
  caseStudySoon: 'Full case study coming soon',
  sectionNav: 'Sections',
  newTab: '(opens in a new tab)',
  copyEmail: 'Copy email address',
  copied: 'Copied',
  copyFailed: 'Copy failed — opening your mail app',
  openMail: 'Open in mail app',
  also: 'Also',
  learning: 'Learning',
  leadership: 'Leadership',
  srFlowIntro: 'The path from signal to value, in five steps:',
  quickFacts: 'Quick facts',
  elsewhere: 'Elsewhere',
  skillsUsed: 'Skills used',
  stack: 'Stack',
  links: 'Links',
  backToWork: 'All work',
  caseStudy: 'Case study',
  previousCase: 'Previous case study',
  nextCase: 'Next case study',
  summary: 'Summary',
  playVideo: 'Play video',
  pauseVideo: 'Pause video',
  compareHint: 'Drag to compare',
  compareLabel: 'Compare t-SNE plots: move left to see more of the adapted model',
  showTable: 'Full results table',
  chartLegendTitle: 'Legend',
} as const;

export const socials = [
  { label: 'GitHub', href: links.github, icon: 'github' },
  { label: 'LinkedIn', href: links.linkedin, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${links.email}`, icon: 'mail' },
] as const;

/* ------------------------------------------------------------------ Hero (§5.1) */

export const hero = {
  eyebrow: 'Ronn Mathew Sino · Kochi, India',
  headline: 'Tech that *works* for the business.',
  headlineAlternatives: [
    'Where technology meets *business*.',
    'I turn business problems into *working* systems.',
  ],
  sub: "Tech consulting, data, AI & automation. I took a WhatsApp automation SaaS from architecture to paying customers in four months, did ML research at IIT Mandi, and I’m now building purchasing software for my family’s retail store.",
  status: 'Open to tech consulting, data & AI roles · available now',
  ctaPrimary: { label: 'See my work', href: '/#work' },
} as const;

/* ------------------------------------------------------------------ Sticky sidebar (§2) */

export const sidebar = {
  tagline: 'Tech Consulting · Data · AI & Automation',
  sections: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'hackathons', label: 'Hackathons' },
    { id: 'publications', label: 'Publications' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;

/* ------------------------------------------------------------------ Signal → Value (§5.2) */

export const signalToValue = {
  label: 'Signal → Value',
  caption: 'From signal to *value*.',
  line: 'I care about the whole path — the model, the product, and the people who pay for it.',
  nodes: [
    { step: 'Signal', value: '10 scenes', metric: 'Audio from 6 devices', detail: 'DCASE TAU 2020' },
    { step: 'Model', value: '+11.6 pts', metric: 'Avg accuracy on unseen devices', detail: '53.9% → 65.5%, PaSST + GRL' },
    { step: 'Product', value: '4 months', metric: 'Architecture → live customers', detail: 'wizechat' },
    { step: 'Customers', value: '~20', metric: 'Businesses onboarded · 16 active', detail: 'Across WizeX' },
    { step: 'Value', value: '₹11.7L', metric: 'ARR across WizeX', detail: 'ROI pitch: 82% cheaper than a hire' },
  ],
} as const;

/* ------------------------------------------------------------------ About (§6) */

export const about = {
  label: 'About',
  paragraphs: [
    'I studied Computer Science & Business Systems because I grew up in a business family and kept seeing how much better a business runs when the people building its technology understand the business. That’s the work I want to do.',
    'At WizeX (BigBytes LLP) I sat with small-business owners, mapped how they handled customers on WhatsApp, built the ROI case we sold on, and project-managed our product from architecture to paying customers in four months. Before that I co-founded TripAmigo, a college-travel company, and did ML research at IIT Mandi and in my final-year project — work that earned a MeitY IndiaAI Fellowship and a first-author IEEE paper. Right now I’m building purchasing software for my family’s two-branch baby and kids store, and learning process mining, because finding where a process leaks time and money is exactly the problem I like.',
    'Off the keyboard: trekking, competitive 10K and trail runs, long cycling rides, and any trip that ends somewhere green.',
  ],
  facts: ['B.Tech CSBS · RSET · 2026', 'CGPA 8.34', 'MeitY IndiaAI Fellow', 'First-author IEEE paper'],
} as const;

/* ------------------------------------------------------------------ Experience (§6) */

export interface ExperienceLink {
  label: string;
  href: string;
  /** Internal case-study link: hidden until `caseStudiesPublished`. */
  caseStudy?: boolean;
}

export interface ExperienceItem {
  role: string;
  org: string;
  dates: string;
  note?: string;
  bullets: string[];
  tags: string[];
  links?: ExperienceLink[];
}

export const experience = {
  label: 'Experience',
  items: [
    {
      role: 'Operations Head, WizeX',
      org: 'BigBytes LLP',
      dates: 'Dec 2025 – Sep 2026',
      note: 'wizechat (main product), wizeflow, salescamp',
      bullets: [
        '**wizechat** (WhatsApp automation for small businesses): ran discovery with ~20 non-technical owners, mapped their customer workflows and designed automations to fit. Across WizeX: 16 active clients, ₹11.7 lakh ARR.',
        'Built the ROI case at the core of the sales pitch: automation cost ~18% of hiring an extra employee, an 82% saving.',
        'Project-managed the build from architecture to live customers in 4 months: planned milestones, delegated work across the tech team, and managed domains and hosting on DigitalOcean and Cloudflare.',
        '**wizeflow**, a customisable clinic workflow-management product: 2 clinic clients. **salescamp**, a short outbound sales pilot: trained callers with scripts and a progress-tracking web app; ~10 demos, 2–3 paid conversions.',
        'Automated internal expense, accounts and work tracking in Google Sheets with Apps Script and Gemini.',
      ],
      tags: ['Customer discovery', 'ROI case', 'Project management', 'WhatsApp Business API', 'DigitalOcean', 'Cloudflare', 'Google Apps Script'],
      links: [
        { label: 'Case study', href: '/work/wizex', caseStudy: true },
        { label: 'BigBytes', href: 'https://bigbytes.org' },
      ],
    },
    {
      role: 'Research Intern (team lead)',
      org: 'Indian Institute of Technology Mandi',
      dates: 'Feb 2025 – Jun 2025',
      bullets: [
        'Reduced “device shift”, the accuracy drop when audio comes from a different phone or recorder than the training data: +12.2% (GRL) and +5.6% (CST) on unseen devices over a no-adaptation baseline (DCASE TAU 2020).',
        'Built modular Python/PyTorch pipelines over 16.9k+ audio clips using PaSST, a pretrained audio transformer; validated the methods first on SVHN → MNIST (92.5% target accuracy).',
      ],
      tags: ['Python', 'PyTorch', 'PaSST', 'Domain adaptation', 'GRL', 'CST'],
      links: [
        { label: 'GRL code', href: 'https://github.com/UDA-IIT-Mandi/UDA-Gradient-Reversal-Layer' },
        { label: 'CST code', href: 'https://github.com/UDA-IIT-Mandi/UDA-Cycle-Self-Training' },
      ],
    },
    {
      role: 'Vice President',
      org: 'Kerala Management Association, RSET Chapter',
      dates: 'Sep 2024 – Dec 2025',
      bullets: [
        'Led planning and coordination of 5+ events bridging engineering and management students; supported delegate management at the 42nd KMA Annual Management Convention 2025.',
      ],
      tags: ['Event planning', 'Coordination'],
    },
    {
      role: 'Co-Founder',
      org: 'TripAmigo',
      dates: 'Apr 2024 – Jun 2025',
      note: 'College tours company, Kochi',
      bullets: [
        'Sold custom tours to ~20 colleges (60+ travellers each), designing itineraries and streamlining trip-planning workflows.',
        'Built and deployed the company website, tripamigo.in, and ran digital marketing.',
      ],
      tags: ['Sales', 'Operations', 'React', 'Digital marketing'],
      links: [{ label: 'tripamigo.in', href: 'https://www.tripamigo.in/' }],
    },
    {
      role: 'B.Tech, Computer Science & Business Systems',
      org: 'Rajagiri School of Engineering & Technology',
      dates: 'Oct 2022 – May 2026',
      note: 'Education',
      bullets: ['CGPA 8.34 · MeitY IndiaAI Fellowship (₹1,00,000) for final-year research.'],
      tags: [],
    },
  ] as ExperienceItem[],
  leadership: [
    {
      role: 'Chairperson, RSET Astronomy Club',
      dates: 'May 2025 – Apr 2026',
      text: 'Earlier Operations Co-Lead and Acting Chairperson. Ran live data workshops on the NASA Exoplanet Archive, MAST and Galaxy Zoo.',
    },
    {
      role: 'Organizer, HackQuest’25',
      dates: 'Oct 2025',
      text: 'Core organizing team for a 24-hour hackathon at RSET.',
    },
  ],
} as const;

/* ------------------------------------------------------------------ Work (§6) */

export interface Chip {
  /** Number-like part, shown in amber. Optional: plain chips have only a label. */
  value?: string;
  label: string;
}

export type CaseStudyVisual = 'wizechat' | 'kids-mart' | 'tsne';

export interface CaseStudyCard {
  slug: 'wizex' | 'kids-mart' | 'domain-adaptation';
  title: string;
  kicker: string;
  outcome: string;
  chips: Chip[];
  visual: CaseStudyVisual;
  alt: string;
}

export const wizex = {
  /** Link https://chat.bigbytes.org only once Ron confirms the app has moved there. */
  productLive: false,
  productUrl: 'https://chat.bigbytes.org',
  companyUrl: 'https://bigbytes.org',
} as const;

export const kidsMart = {
  /** false removes the construction tape everywhere. */
  underConstruction: true,
  tape: 'WORK IN PROGRESS ● STAGE 1: PURCHASING & STOCK ● STAGE 2: AI REORDER ASSISTANT — PLANNED ●',
  stages: [
    { label: 'PRD', status: 'done' },
    { label: 'Stage 1: purchasing', status: 'building, not live yet' },
    { label: 'Stock counting', status: 'next' },
    { label: 'Stage 2: RAG reorder assistant', status: 'planned' },
  ],
  // TODO(Ron): results after go-live (SPEC §7.3). Hidden until filled.
  results: [] as string[],
} as const;

export const work = {
  label: 'Selected work',
  caseStudies: [
    {
      slug: 'wizex',
      title: 'wizechat at WizeX',
      kicker: 'Operations Head · BigBytes LLP',
      outcome: 'WhatsApp automation for small businesses: from customer discovery to paying customers in 4 months.',
      chips: [
        { value: '₹11.7L', label: 'ARR across WizeX' },
        { value: '16', label: 'active clients' },
        { value: '82%', label: 'ROI pitch' },
      ],
      visual: 'wizechat',
      alt: 'The wizechat team inbox, where a bot runs the conversation, next to the same conversation in WhatsApp on a phone.',
    },
    {
      slug: 'kids-mart',
      title: 'Kids Mart Purchase & Reorder App',
      kicker: 'Product owner · In progress',
      outcome: 'Purchasing software for my family’s two-branch baby and kids store, built on top of its existing ERP.',
      chips: [{ label: 'Procurement & inventory' }, { label: 'SQL Server' }, { label: 'Stage 2: RAG assistant (planned)' }],
      visual: 'kids-mart',
      alt: 'The Kids Mart store building, with its “One Stop Shop for Babies & Kids” sign.',
    },
    {
      slug: 'domain-adaptation',
      title: 'Domain Adaptation for Acoustic Scene Classification',
      kicker: 'Team lead · IIT Mandi & final-year project',
      outcome: 'Keeping sound-recognition models accurate when the recording device changes.',
      chips: [
        { value: '53.9% → 65.5%', label: 'on unseen devices' },
        { label: 'MeitY IndiaAI Fellowship' },
        { label: 'Team lead' },
      ],
      visual: 'tsne',
      alt: 't-SNE plots of audio features coloured by recording device: separate device clusters without adaptation, mixed together after PaSST + GRL.',
    },
  ] satisfies CaseStudyCard[],
  tsneLabels: { before: 'No adaptation', after: 'PaSST + GRL' },
  projectsLabel: 'Other projects',
  projects: [
    {
      title: 'Voice Scam Shield',
      meta: 'Hack-Nation Global AI Hackathon · Aug 2025',
      text: 'Built with Roshan Sherry. I built the backend: a FastAPI service combining voice-activity detection, Whisper transcription, AASIST-L voice-deepfake detection and scam-phrase rules into one risk score (Safe / Suspicious / Scam); Roshan built the mobile-first frontend.',
      tags: ['FastAPI', 'Whisper', 'AASIST-L'],
      links: [{ label: 'Code', href: 'https://github.com/Roshan-Sherry/voice-scam-detector' }],
      quiet: false,
    },
    {
      title: 'FoodFit',
      meta: 'Hacksus’25 · Team lead',
      text: 'Built in 24 hours at Hacksus’25 as team lead: a full-stack ML web app that tracks food consumption and predicts waste (UN SDG 12).',
      tags: ['Python', 'TypeScript', 'React', 'REST API'],
      links: [{ label: 'Code', href: 'https://github.com/RonnMath03/FoodFit' }],
      quiet: false,
    },
    {
      title: 'TripAmigo website',
      meta: 'Co-founder',
      text: 'Production site for the travel company I co-founded.',
      tags: ['React', 'TypeScript', 'Tailwind', 'Vite'],
      links: [
        { label: 'Live', href: 'https://www.tripamigo.in/' },
        { label: 'Code', href: 'https://github.com/RonnMath03/TripAmigo' },
      ],
      quiet: false,
    },
    {
      title: 'Sustania',
      meta: 'Team lead · Jul – Nov 2024',
      text: 'An Arduino IoT irrigation system with a React dashboard, SQLite back end and a scikit-learn model.',
      tags: ['Arduino', 'React', 'scikit-learn'],
      links: [{ label: 'Code', href: 'https://github.com/RonnMath03/Sustania' }],
      quiet: true,
    },
  ],
} as const;

/* ------------------------------------------------------------------ Hackathons (§6) */

export const hackathons = {
  label: 'Hackathons',
  items: [
    { name: 'Hack-Nation Global AI Hackathon', date: 'Aug 2025', text: 'Built the backend of Voice Scam Shield' },
    { name: 'Hacksus’25', date: 'Mar 2025', text: 'Team lead, FoodFit in 24 hours' },
    { name: 'HackQuest’25', date: 'Oct 2025', text: 'Organizer' },
  ],
  also: 'AI Builders Lab Bootcamp, Reply Code Challenge, GenCyS CTF, Hacktivate and HacKernel 2.0 (Hack Club RSET)',
} as const;

/* ------------------------------------------------------------------ Publications (§6) */

export const publications = {
  label: 'Publications',
  items: [
    {
      // The ICTEST 2026 paper is a literature review. It is the only paper listed (CLAUDE.md).
      authors: [
        { name: 'R. M. Sino', me: true },
        { name: 'A. A. Pius' },
        { name: 'D. James' },
        { name: 'M. Antony' },
        { name: 'A. Rao' },
        { name: 'A. Dileep' },
      ],
      title: 'State-of-the-Art Domain Adaptation in Deep Learning for Acoustic Scene Classification',
      venue: 'ICTEST 2026, IEEE Xplore',
      tags: ['Literature review', 'First author'],
      links: [
        { label: 'Paper', href: 'https://ieeexplore.ieee.org/abstract/document/11722993' },
        { label: 'Code', href: 'https://github.com/RonnMath03/UDA-mfdwc-wavelet_features' },
      ],
    },
  ],
} as const;

/* ------------------------------------------------------------------ Skills (§6) */

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
  /** Run → Build highlight targets (exact Build item names). Wired up in Phase 3. */
  related?: string[];
}

export const skills = {
  label: 'Skills',
  build: {
    title: 'Build',
    groups: [
      { id: 'lang', title: 'Languages & data', items: ['Python', 'SQL (MS SQL Server, MySQL, Oracle, SQLite)', 'TypeScript / JavaScript', 'C / C++', 'Pandas', 'NumPy'] },
      { id: 'ml', title: 'ML & generative AI', items: ['PyTorch', 'scikit-learn', 'Whisper', 'Domain adaptation (GRL, CST)', 'LLM integration', 'Prompt and context engineering', 'LLM workflow automation'] },
      { id: 'web', title: 'Web & cloud', items: ['React', 'FastAPI', 'REST APIs', 'WhatsApp Business API', 'Google Apps Script', 'Git / GitHub Actions', 'Cloudflare', 'DigitalOcean'] },
      { id: 'ai', title: 'AI-augmented delivery', items: ['Claude Code (Anthropic certificate, Nov 2026)', 'Antigravity', 'Gemini'] },
    ] satisfies SkillGroup[],
  },
  run: {
    title: 'Run',
    groups: [
      { id: 'discovery', title: 'Customer discovery & requirements', items: ['Workshops with non-technical owners', 'Mapping workflows', 'Writing PRDs'] },
      { id: 'value', title: 'Value & sales', items: ['ROI cases', 'Sales pitches', 'Client onboarding'], related: ['WhatsApp Business API'] },
      { id: 'delivery', title: 'Delivery', items: ['Project management', 'Milestones', 'Delegation across a tech team'], related: ['Cloudflare', 'DigitalOcean'] },
      { id: 'ops', title: 'Operations', items: ['Procurement & inventory processes', 'Internal process automation'], related: ['SQL (MS SQL Server, MySQL, Oracle, SQLite)', 'Google Apps Script'] },
      { id: 'community', title: 'Events & community', items: ['KMA chapter events', 'Astronomy Club workshops', 'HackQuest’25'] },
    ] satisfies SkillGroup[],
  },
  learning: [
    'Process Mining Fundamentals — Celonis Academy (in progress)',
    'IBM Artificial Intelligence Fundamentals (Dec 2024)',
  ],
} as const;

/* ------------------------------------------------------------------ Contact (§6) */

export const contact = {
  label: 'Contact',
  heading: 'Let’s build something that *matters*.',
  line: 'I’m looking for roles where technology, data and business decisions meet — tech consulting, AI & automation, process intelligence. The fastest way to reach me is email.',
  links: [
    { label: 'LinkedIn', href: links.linkedin, icon: 'linkedin' },
    { label: 'GitHub', href: links.github, icon: 'github' },
    { label: 'Résumé PDF', href: links.resume, icon: 'file' },
  ],
} as const;

/* ------------------------------------------------------------------ Case studies (§7) */

export type CaseSlug = CaseStudyCard['slug'];

export interface SummaryItem {
  label: string;
  /** Plain text or **bold** markup. */
  value: string;
  links?: { label: string; href: string }[];
}

export interface CaseMeta {
  slug: CaseSlug;
  title: string;
  /** Page <title> and meta description. */
  seoTitle: string;
  description: string;
  kicker: string;
  lede: string;
  summary: SummaryItem[];
}

/** Order of the case-study pages for previous/next links: same as the home cards (business first). */
export const caseOrder: CaseSlug[] = ['wizex', 'kids-mart', 'domain-adaptation'];

export const caseSections = {
  problem: 'Problem',
  product: 'The product',
  did: 'What I did',
  doing: 'What I’m doing',
  results: 'Results',
  beyond: 'Beyond wizechat',
  internal: 'Internal automation',
  learned: 'What I learned',
  findings: 'Key findings',
  store: 'The store',
  progress: 'Build progress',
  success: 'What success looks like',
  links: 'Code & paper',
} as const;

export const wizexCase = {
  meta: {
    slug: 'wizex',
    title: 'wizechat at WizeX',
    seoTitle: 'wizechat at WizeX — case study · Ronn Mathew Sino',
    description:
      'How I took wizechat, a WhatsApp automation platform for small businesses, from customer discovery to paying customers in 4 months as Operations Head of WizeX (BigBytes LLP).',
    kicker: 'Case study · WizeX · BigBytes LLP',
    lede: 'WhatsApp automation for small businesses: from customer discovery to paying customers in 4 months.',
    summary: [
      { label: 'Role', value: 'Operations Head, WizeX · BigBytes LLP' },
      { label: 'Timeline', value: 'Dec 2025 – Sep 2026' },
      { label: 'Products', value: 'wizechat (main), wizeflow, salescamp' },
      { label: 'What I owned', value: 'Customer discovery, the ROI case, project management, hosting & domains, client onboarding' },
      {
        label: 'Outcome (across WizeX)',
        value: 'Live customers in 4 months · ~20 clients onboarded · 16 active · ₹11.7 lakh ARR',
      },
      { label: 'Links', value: '', links: [{ label: 'BigBytes', href: wizex.companyUrl }] },
    ],
  } satisfies CaseMeta,
  problem:
    'Small businesses — coaching institutes chasing admissions, clinics taking bookings — get most of their enquiries on WhatsApp but can’t afford someone to answer them 24/7.',
  productIntro: 'wizechat is a multi-tenant WhatsApp automation platform:',
  productPoints: [
    'A **shared team inbox** where a bot handles the conversation and a person can Take Over or Resolve at any point, with contact details, tags and the active bot alongside.',
    'A **visual no-code flow builder** (messages, buttons, list menus, ask for text / phone / email, conditions, delays, templates) with a simulator and publish/pause.',
    'Native WhatsApp **list menus and buttons** for things like booking an appointment, choosing a service or editing a booking.',
    'Campaigns, contacts and per-company admin; light and dark themes.',
  ],
  twoSides: {
    title: 'Two sides of one *conversation*',
    intro: 'The same bot flow, seen by the team in the wizechat inbox and by the customer in WhatsApp.',
    inboxLabel: 'wizechat inbox · team view',
    phoneLabel: 'WhatsApp · customer view',
    inboxAlt:
      'The wizechat team inbox showing a bot conversation: a welcome message, a question about the customer’s role, the answer Owner/Director, and a question about their #1 goal, with Resolve and Take Over buttons at the top.',
    phoneAlt:
      'The same conversation in WhatsApp on a phone: the welcome message, the role question with three reply buttons, the customer choosing Owner/Director, and the #1 goal question with three reply buttons.',
    steps: [
      { title: 'Hello', text: 'A customer messages the business on WhatsApp.' },
      { title: 'Welcome', text: 'The bot answers straight away with a welcome message — no one has to be online.' },
      { title: 'Role', text: 'It asks for the customer’s role, with buttons to tap instead of typing.' },
      { title: 'Answer', text: 'The customer taps Owner/Director. The team sees the answer arrive in the shared inbox.' },
      { title: '#1 goal', text: 'The bot asks for their #1 goal. A person can Take Over or Resolve at any point.' },
    ],
  },
  listMenus: {
    caption: 'Booking flows built from native WhatsApp list menus and buttons.',
    servicesAlt: 'A WhatsApp list menu titled Our Services, open at Hair, listing hair treatments to choose from.',
    bookingAlt: 'A WhatsApp booking confirmation with buttons to confirm or edit the booking.',
  },
  campaign: {
    title: 'Campaigns that *convert*',
    text: 'Campaigns send personalised offers to a business’s contacts. Replies land in the same automated flows, so an offer can turn straight into a booking.',
    caption: 'A campaign that turns into a booking in three taps.',
    videoLabel:
      'Screen recording: a personalised car-wash offer arrives on WhatsApp; the customer taps Premium + Vacuum, then Today, and gets a Confirmed message.',
  },
  flowBuilder: {
    caption: 'Flows are built visually and tested in a simulator before they go live.',
    builderAlt: 'The wizechat no-code flow builder: a message node, an ask node, a condition, buttons and a notify step joined on a canvas.',
    simulatorAlt: 'The same flow being tested in wizechat’s built-in WhatsApp simulator.',
    builderLabel: 'Flow builder',
    simulatorLabel: 'Simulator',
  },
  did: [
    'Ran discovery with ~20 non-technical owners, mapped their customer workflows and designed automations to fit.',
    'Built the ROI case at the core of the sales pitch: automation cost ~18% of hiring an extra employee, an 82% saving.',
    'Project-managed the build from architecture to live customers in 4 months: planned milestones, delegated work across the tech team, and managed domains and hosting on DigitalOcean and Cloudflare.',
    'Onboarded clients.',
  ],
  resultsNote: 'Across WizeX',
  results: [
    { value: 4, prefix: '', suffix: ' months', label: 'Architecture → live customers' },
    { value: 20, prefix: '~', suffix: '', label: 'Clients onboarded' },
    { value: 16, prefix: '', suffix: '', label: 'Active clients' },
    { value: 11.7, prefix: '₹', suffix: 'L', decimals: 1, label: 'ARR' },
    { value: 82, prefix: '', suffix: '%', label: 'Cheaper than hiring an extra employee (the ROI case)' },
  ],
  beyond: {
    wizeflow: {
      name: 'wizeflow',
      text: 'A customisable clinic workflow-management product: patient queue and tokens, calendar, patient records, doctors and services.',
      stat: { value: '2', label: 'clinic clients' },
      alt: 'wizeflow’s Today screen: a patient queue with token numbers and Complete / No show buttons. Patient names are blurred.',
    },
    salescamp: {
      name: 'salescamp',
      tag: 'Pilot',
      text: 'A short outbound sales pilot: I trained callers with scripts and a web app to track their progress.',
      stats: [
        { value: '~10', label: 'demos' },
        { value: '2–3', label: 'paid conversions' },
      ],
      note: 'Those clients are part of the ~20 above.',
      lesson:
        'It didn’t fully work out. Cold outbound was slow to convert for our customers; most demos stopped at the demo or the trial.',
    },
  },
  internal:
    'I automated the company’s own expense, accounts and work tracking in Google Sheets with Apps Script and Gemini.',
  learned: 'Shipping fast depends on clear milestones, ownership and talking to customers every week.',
  wizexLogoAlt: 'WizeX',
} as const;

export interface ResultRow {
  eval: string;
  /** Short device label for the chart axis. */
  short: string;
  values: [number, number, number, number, number];
  source?: boolean;
  average?: boolean;
}

export const domainCase = {
  meta: {
    slug: 'domain-adaptation',
    title: 'Domain Adaptation for Acoustic Scene Classification',
    seoTitle: 'Domain adaptation for acoustic scene classification — case study · Ronn Mathew Sino',
    description:
      'Keeping sound-recognition models accurate when the recording device changes: PaSST + GRL raised average accuracy on unseen devices from 53.9% to 65.5%. IIT Mandi internship and final-year project, MeitY IndiaAI Fellowship.',
    kicker: 'Case study · IIT Mandi & final-year project',
    lede: 'Keeping sound-recognition models accurate when the recording device changes.',
    summary: [
      { label: 'Role', value: 'Team lead (IIT Mandi internship and final-year project)' },
      { label: 'Timeline', value: 'Feb 2025 – Mar 2026' },
      {
        label: 'Team',
        value:
          'Ronn Mathew Sino (lead), Amisha Angel Pius, Ashwin Rao K, Merin Antony · Guide Dr. Divya James (RSET) · Mentor Abhishek Dileep (IIT Mandi)',
      },
      { label: 'Stack', value: 'PyTorch, PaSST, MFDWC, GRL (DANN), Cycle Self-Training' },
      { label: 'Funding', value: 'MeitY IndiaAI Fellowship (₹1,00,000)' },
      { label: 'Outcome', value: 'PaSST + GRL raised average accuracy on unseen devices from **53.9% to 65.5%**.' },
    ],
  } satisfies CaseMeta,
  problem:
    'A model trained on audio from one device loses accuracy when the same scenes are recorded on a different phone or recorder. Labelling new data for every device doesn’t scale.',
  did: [
    'At IIT Mandi we first validated GRL and CST on the SVHN → MNIST digit benchmark, then paired PaSST with GRL and CST on DCASE TAU Urban Acoustic Scenes 2020 Mobile (+12.2% with GRL, +5.6% with CST on unseen devices).',
    'Phase 3 (final-year project) added MFDWC, a lightweight wavelet-based feature extractor, and built a modular framework where the feature extractor and adaptation method are swappable, evaluated device-to-device (a → b, c, s1, s2, s3).',
  ],
  headline: { from: 53.9, to: 65.5, label: 'Average accuracy on unseen devices, PaSST baseline → PaSST + GRL' },
  chart: {
    title: 'Accuracy by device: PaSST baseline vs best adapted model',
    caption:
      'Trained on device a (the source), tested on every device. “Best adapted” is the stronger of PaSST + CST and PaSST + GRL for that device; hover or focus a bar for details.',
    seriesBaseline: 'PaSST baseline',
    seriesAdapted: 'Best adapted (PaSST + CST or GRL)',
    axis: 'Accuracy (%)',
  },
  table: {
    caption: 'Final-year results: accuracy (%) when training on device a.',
    columns: ['Evaluation', 'MFDWC baseline', 'MFDWC + GRL', 'PaSST baseline', 'PaSST + CST', 'PaSST + GRL'],
    rows: [
      { eval: 'a → a (source)', short: 'a', values: [56.97, 58.79, 81.21, 78.48, 76.67], source: true },
      { eval: 'a → b', short: 'b', values: [42.25, 48.63, 62.92, 63.83, 68.69] },
      { eval: 'a → c', short: 'c', values: [50.15, 55.62, 71.73, 74.77, 74.16] },
      { eval: 'a → s1', short: 's1', values: [30.3, 34.85, 48.18, 47.58, 63.64] },
      { eval: 'a → s2', short: 's2', values: [33.94, 33.03, 39.39, 50.91, 59.09] },
      { eval: 'a → s3', short: 's3', values: [31.82, 32.76, 47.27, 57.58, 61.82] },
      { eval: 'Avg, target devices', short: 'Avg', values: [37.69, 40.98, 53.9, 58.93, 65.48], average: true },
    ] as ResultRow[],
    footnote:
      'IIT Mandi and final-year experiments use different setups, so their baselines aren’t directly comparable.',
  },
  compare: {
    title: 'Devices stop forming their own *clusters*',
    text: 'Each dot is one audio clip, placed by t-SNE from the model’s features and coloured by recording device.',
    before: 'No adaptation — devices form separate clusters',
    after: 'PaSST + GRL — device clusters merge',
    beforeShort: 'No adaptation',
    afterShort: 'PaSST + GRL',
    beforeAlt: 't-SNE plot of PaSST baseline features coloured by device: each device forms its own separate cluster.',
    afterAlt: 't-SNE plot of PaSST + GRL features coloured by device: clips from different devices are mixed together.',
  },
  findings: [
    'Every adapted model beats its baseline on average.',
    'GRL aligns devices better than CST.',
    'Accuracy–efficiency trade-off: PaSST is far more accurate; MFDWC is much lighter and still gains ~3.3 pts from GRL.',
    'Adaptation costs a few points on the source device.',
  ],
  links: [
    { label: 'Final-year code', href: 'https://github.com/RonnMath03/UDA-mfdwc-wavelet_features' },
    { label: 'GRL code (IIT Mandi)', href: 'https://github.com/UDA-IIT-Mandi/UDA-Gradient-Reversal-Layer' },
    { label: 'CST code (IIT Mandi)', href: 'https://github.com/UDA-IIT-Mandi/UDA-Cycle-Self-Training' },
    { label: 'Paper · ICTEST 2026 (literature review)', href: 'https://ieeexplore.ieee.org/abstract/document/11722993' },
  ],
  paperNote:
    'The ICTEST 2026 paper is a literature review of domain adaptation for acoustic scene classification; the results above come from our own experiments.',
} as const;

export const kidsMartCase = {
  meta: {
    slug: 'kids-mart',
    title: 'Kids Mart Purchase & Reorder App',
    seoTitle: 'Kids Mart purchase & reorder app — case study · Ronn Mathew Sino',
    description:
      'Purchasing software for my family’s two-branch baby and kids store, built on top of its existing SQL Server ERP. Stage 1 in progress; a RAG reorder assistant is planned.',
    kicker: 'Case study · In progress',
    lede: 'Purchasing software for my family’s two-branch baby and kids store, built on top of its existing ERP.',
    summary: [
      { label: 'Role', value: 'Product owner — requirements, data design, building it' },
      { label: 'Timeline', value: 'Oct 2026 – present' },
      {
        label: 'Client',
        value: 'Kids Mart — “The One Stop Shop for Babies & Kids” — my family’s two-branch store in Changanacherry, Kottayam',
      },
      { label: 'Stakeholders', value: 'The owner (my father, non-technical) and each branch’s purchase manager' },
      { label: 'Stack', value: 'Microsoft SQL Server (the store’s ERP, via a read-only login), SQL' },
      { label: 'Status', value: 'Stage 1 in progress (purchasing not live yet); Stage 2 planned' },
      { label: 'Link', value: '', links: [{ label: 'Kids Mart on Google Maps', href: 'https://share.google/Rjz4qHbKBIGM5mDwl' }] },
    ],
  } satisfies CaseMeta,
  store:
    'Clothes, toys, accessories, cradles, ride-ons and more for babies and children up to about 8 — thousands of items across many brands, sizes and suppliers. Sales are seasonal: Onam is by far the biggest peak, with Christmas and school opening behind it.',
  problem:
    'The branches track purchases, shelf checks and supplier orders on paper and WhatsApp. The ERP gives the same item a new product code every time it’s re-purchased, so an item’s history is scattered and it’s hard to know what to reorder, and when.',
  doing: [
    {
      title: 'Requirements',
      status: 'done',
      text: 'Gathered requirements from the non-technical owner and wrote them up as a PRD for the purchase-to-shelf process: supplier orders, stock counts, WhatsApp purchase lists and delivery tracking.',
    },
    {
      title: 'Stage 1 · in progress',
      status: 'active',
      text: 'Integrating with the store’s SQL Server ERP through a read-only SQL login, using SQL to link item records whose codes change on every repurchase, so reorders are tracked by brand, category and size. Purchasing first, then stock counting.',
    },
    {
      title: 'Stage 2 · planned',
      status: 'planned',
      text: 'A RAG assistant for the purchase managers that retrieves sales history, supplier catalogues and past orders to answer stock questions and draft reorder suggestions that account for seasonal peaks such as Onam.',
    },
  ],
  successIntro: 'These are goals, not results — results go here after go-live.',
  success: [
    'One history per item, even when the ERP gives it a new code on every repurchase.',
    'Reorders tracked by brand, category and size instead of on paper.',
    'Supplier orders, WhatsApp purchase lists and deliveries tracked in one place, from purchase to shelf.',
    'Stock counts recorded in the system, after purchasing.',
    'Reorder suggestions that plan for Onam and the other seasonal peaks (Stage 2, planned).',
  ],
  gallery: {
    building: 'The Kids Mart store building, with its “One Stop Shop for Babies & Kids” sign.',
    storefront: 'The Kids Mart storefront with children’s ride-on cars lined up outside.',
    interior: 'Inside Kids Mart: shelves of products and the counter.',
  },
} as const;

export const caseStudies = {
  wizex: wizexCase.meta,
  'kids-mart': kidsMartCase.meta,
  'domain-adaptation': domainCase.meta,
} satisfies Record<CaseSlug, CaseMeta>;

/* ------------------------------------------------------------------ Helpers */

/** Splits "Tech that *works* for the business." into plain and accent parts. */
export function splitAccent(text: string): { text: string; accent: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('*') && part.endsWith('*')
        ? { text: part.slice(1, -1), accent: true }
        : { text: part, accent: false },
    );
}

/** Splits body copy on **bold** markers. */
export function splitBold(text: string): { text: string; bold: boolean }[] {
  return text
    .split(/(\*\*[^*]+\*\*)/)
    .filter(Boolean)
    .map((part) =>
      part.startsWith('**') && part.endsWith('**')
        ? { text: part.slice(2, -2), bold: true }
        : { text: part, bold: false },
    );
}
