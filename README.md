# Light Yagami — The Prodigy's Dossier

> **Disclaimer:** This is an **unofficial fan tribute** portfolio project. It has no affiliation with, endorsement from, or connection to the official *Death Note* manga, anime, creators, or rights holders.

An editorial, dark-archival portfolio website framing Light Yagami as a calculating strategist whose intellect, operational case files, and psychological duel with L are documented in a private classified dossier. Built with Next.js (App Router, static export), TypeScript, Tailwind CSS, and Framer Motion.

---

## Features & Signature Interactions

- **Archival Dossier Aesthetic:** Deep void (`#070709`), elevated obsidian (`#0E0E13`), bone-parchment ink (`#EDE8DF`), and Kira crimson (`#9E1B24` / `#C8232E`) accents paired with `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Serif JP`.
- **Handwritten Ink-Stroke Reveals:** Editorial headings and hero typography animate with ink-stroke and mask reveals (`HandwrittenReveal`), respecting `prefers-reduced-motion`.
- **Precision Custom Cursor & Magnetic Controls:** Desktop-only pointer-tracked reticle (`CustomCursor`) and tactile `MagneticButton` interactions that gracefully disable on touch devices.
- **Interactive Dossier Sections:**
  - **Hero & Classification Header:** `FILE // KIRA-01` badge, Japanese seal (`夜神 月`), and quick navigation anchors.
  - **Subject Profile (`#profile`):** Biographical metrics, academic record, and psychological dossier.
  - **Cognitive & Tactical Abilities (`#abilities`):** Categorized skill matrix (`src/data/skills.ts`).
  - **Operational Case Files (`#cases`):** Interactive case dossiers (`src/data/cases.ts`) with classification tags and expandable/filterable details.
  - **The Duel Timeline (`#timeline`):** Chronological breakdown of the Light vs. L cat-and-mouse confrontation (`src/data/timeline.ts`).
  - **Task Force & Network (`#network`):** Key associates and adversaries (`src/data/profiles.ts`).
  - **Encrypted Contact & Footer (`#contact`):** Direct contact and social links (`src/data/site.ts`).
- **SEO & Accessibility Ready:** Includes a keyboard skip link (`Skip to dossier content`), high-contrast `:focus-visible` outlines, geometric SVG favicon (`src/app/icon.svg`), Open Graph card (`public/og-image.svg`), and static-export-compatible `sitemap.xml` & `robots.txt`.

---

## Editing Dossier Content

All dossier copy, metrics, and links live in typed data files under `src/data/`:

| File | Purpose |
| --- | --- |
| `src/data/site.ts` | Site title, tagline, `siteUrl`, navigation links, email, social handles, and disclaimer |
| `src/data/cases.ts` | Operational case files, codenames, classifications, summaries, and outcomes |
| `src/data/skills.ts` | Cognitive, tactical, and analytical ability categories and ratings |
| `src/data/timeline.ts` | Chronological milestones of the Light vs. L psychological duel |
| `src/data/profiles.ts` | Network dossiers (allies, Task Force members, and adversaries) |

---

## Placeholders Checklist

Before publishing your customized version, replace these placeholder values in `src/data/site.ts`:

- [ ] `siteUrl` — Set to your production Cloudflare Pages or custom domain URL (used for `metadataBase`, `sitemap.xml`, and `robots.txt`)
- [ ] `[YOUR_EMAIL]` — Your contact email address
- [ ] `[YOUR_GITHUB]` — Your GitHub username/handle
- [ ] `[YOUR_X]` — Your X (Twitter) handle
- [ ] `[YOUR_LINKEDIN]` — Your LinkedIn profile slug

---

## Local Development

```bash
pnpm install
pnpm dev
```

To lint, typecheck, and generate the static export in `out/`:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

---

## Deployment (Cloudflare Pages)

This project is configured with `output: "export"` in `next.config.ts`, producing a static bundle in `out/`.

### Option 1: GitHub Actions (Recommended)

Use the included workflow [`.github/workflows/deploy-cloudflare.yml`](.github/workflows/deploy-cloudflare.yml) (triggered via `workflow_dispatch`) after adding `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to your repository secrets.

### Option 2: Wrangler CLI

```bash
pnpm build
npx wrangler pages deploy out --project-name=light-yagami-dossier
```
