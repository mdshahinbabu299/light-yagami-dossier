export interface NavLink {
  label: string;
  href: string;
  code: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const SITE_CONFIG = {
  title: "Light Yagami — The Prodigy's Dossier",
  shortTitle: "Yagami Dossier",
  japaneseName: "夜神 月",
  classification: "FILE // KIRA-01 · CLASSIFIED",
  tagline:
    "A mind that calculates ten moves ahead. Order is not discovered in the noise—it is authored in silence.",
  description:
    "An unofficial fan-tribute portfolio framing Light Yagami as a calculating strategist whose intellect, operations, and psychological duel with L are documented in a private archival dossier.",
  siteUrl: "https://light-yagami-dossier.pages.dev",
  email: "[YOUR_EMAIL]",
  copyrightYear: "2026",
  disclaimer:
    "Unofficial fan tribute — No affiliation with official Death Note properties.",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Profile", href: "#profile", code: "01" },
  { label: "Abilities", href: "#abilities", code: "02" },
  { label: "Case Files", href: "#cases", code: "03" },
  { label: "The Duel", href: "#timeline", code: "04" },
  { label: "Network", href: "#network", code: "05" },
  { label: "Contact", href: "#contact", code: "06" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "[YOUR_GITHUB]",
    href: "https://github.com/[YOUR_GITHUB]",
  },
  {
    label: "X / Twitter",
    handle: "[YOUR_X]",
    href: "https://x.com/[YOUR_X]",
  },
  {
    label: "LinkedIn",
    handle: "[YOUR_LINKEDIN]",
    href: "https://linkedin.com/in/[YOUR_LINKEDIN]",
  },
];
