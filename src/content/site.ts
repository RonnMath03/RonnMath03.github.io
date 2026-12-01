// Single source of truth for all copy and data (CLAUDE.md). Components never hard-code copy.
// Phase 0 holds only what the skeleton needs; Phase 1 fills in every section from SPEC.md §5–§7.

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

export const ui = {
  skipLink: 'Skip to content',
  resumeButton: 'Résumé',
  themeToggle: 'Toggle colour theme',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  footer: `© ${meta.year} Ronn Mathew Sino · Built with Astro, hosted on GitHub Pages`,
  footerSource: 'Source',
} as const;

export const hero = {
  eyebrow: 'Ronn Mathew Sino · Kochi, India',
  // `*word*` marks the Instrument Serif accent word.
  headline: 'Tech that *works* for the business.',
  headlineAlternatives: [
    'Where technology meets *business*.',
    'I turn business problems into *working* systems.',
  ],
  sub: "Tech consulting, data, AI & automation. I took a WhatsApp automation SaaS from architecture to paying customers in four months, did ML research at IIT Mandi, and I'm now building purchasing software for my family's retail store.",
  status: 'Open to tech consulting, data & AI roles · available now',
  ctaPrimary: { label: 'See my work', href: '/#work' },
} as const;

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
