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
 * Case-study pages (/work/*) are built in Phase 4. Until then, cards show `ui.caseStudySoon`
 * instead of a link, so nothing on the home page points at a 404. Phase 4 flips this to true.
 */
export const caseStudiesPublished = false;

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
