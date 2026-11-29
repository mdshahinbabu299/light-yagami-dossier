# PLAN.md — "The Prodigy's Dossier"

## 1. Research Synthesis (5–8 Benchmark Studies)

Before designing Light Yagami's portfolio, we studied six benchmark digital experiences across dark editorial portfolios and scroll-driven storytelling:

1. **Aristide Benoist** — Masterclass in editorial pacing, restrained dark-mode negative space, and magazine-like typography where every scroll feels deliberate and tactile.
2. **Dennis Snellenberg** — Balances bold personal branding with crisp structural clarity, magnetic micro-interactions, and clean case-study metadata (role, timeline, outcome).
3. **Rauno Freiberg** — "Devouring details": treats the interface as an interaction specimen with custom cursors, subtle physics, and zero template feel.
4. **Active Theory** — Atmospheric depth, subtle ambient particle systems, and cohesive dark-cinema lighting without sacrificing frame rate.
5. **Studio Freight** — "Brutal elegance" and "Design Everything": sharp grid discipline, high-contrast type hierarchy, and intentional motion curves.
6. **Awwwards Storytelling & Scrolling Benchmarks** (e.g., *Cinema Typography*, chronological interactive broadsheets) — Sticky narrative containers paired with scrubbable `ScrollTrigger`-style progression so the user controls the temporal pace.

### Key Takeaways Applied
- **The Site Is the Artifact:** Visitors should feel they are opening a classified, leather-bound dossier rather than browsing a generic developer template.
- **Restraint Over Noise:** Deep obsidian backgrounds (`#070709`), warm archival paper (`#F2ECE1`), and surgical crimson (`#9E1B24`) create cinematic tension without visual clutter.
- **Weighted Motion:** All transitions use deliberate, heavy easing (`[0.22, 1, 0.36, 1]`) and GPU-composited properties (`transform`, `opacity`) for 60 FPS on mid-range mobile devices.

---

## 2. Core Concept: "The Prodigy's Dossier"

An unofficial fan-tribute portfolio framing Light Yagami (夜神 月) as a calculating strategist whose life, intellect, and covert operations are documented in a private, classified dossier. The tone is stylish, psychological, and cinematic—never gory.

---

## 3. Technical Architecture

- **Framework:** Next.js 15 (App Router, `output: 'export'` for static Cloudflare Pages deployment)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS custom properties for design tokens
- **Motion:** Framer Motion (`useScroll`, `useTransform`, `AnimatePresence`, `MotionConfig reducedMotion="user"`)
- **Fonts:** Self-hosted via `next/font/google` (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Icons & Art:** `lucide-react` for minimal UI icons + original custom SVG illustrations (L-monogram crest, geometric apple, chess pieces, notebook rule lines, archival stamps)
- **Data Layer (Typed & Modular):**
  - `data/site.ts` — Metadata, navigation, placeholders (`[YOUR_EMAIL]`, `[YOUR_GITHUB]`, `[YOUR_X]`, `[YOUR_LINKEDIN]`)
  - `data/skills.ts` — 6 core abilities (Strategy, Deduction, Persuasion, Planning, Composure, Tennis) with gauge values and dossier notes
  - `data/cases.ts` — 5 Case Files (Task Force Infiltration, Sakura TV Broadcast Network, The Duel with L, Misa Alliance, The Notebook Protocol)
  - `data/timeline.ts` — Scroll-driven "Chess Duel" timeline (Light vs. L moves with algebraic chess notation)
  - `data/profiles.ts` — Allies & Rivals (Ryuk, L, Misa Amane, Soichiro Yagami, Near, Mello)

---

## 4. Sections & Signature Interactions

1. **Hero (`#hero`)**
   - Animated handwritten/ink-reveal of `Light Yagami` and `夜神 月`.
   - Tagline about a mind that plans ten moves ahead.
   - **Signature Interaction #2:** Lightweight HTML5 Canvas with slow falling ink droplets and subtle floating geometric apple-red embers.
   - Magnetic CTAs: `"Open the dossier"` (scrolls to Profile) and `"Contact"` (scrolls to Notebook Contact).

2. **Profile (`#profile`)**
   - Background, family (father Soichiro Yagami of the National Police Agency, mother Sachiko, sister Sayu), academic record (top-ranked Kanto student, To-Oh University), composure, and ambition.
   - **Signature Interaction #1:** Handwritten-reveal text blocks that unveil line by line like ink drying on archival paper.

3. **Abilities (`#abilities`)**
   - Strategy, Deduction, Persuasion, Planning, Composure, Tennis.
   - Rendered as **custom animated SVG radial/precision dial gauges** (never progress bars), with tabular numeric readouts and hover/tap dossier annotations.

4. **Case Files (`#cases`)**
   - 5 interactive dossier cards: *Task Force Infiltration*, *Sakura TV Broadcast Network*, *The Duel with L*, *Misa Alliance*, *The Notebook Protocol*.
   - Filterable by classification tag; clicking any card opens a smooth **expandable detail drawer/modal** with objective, methodology, outcome, and tactical notes.

5. **The Duel of Minds (`#timeline`)**
   - **Signature Interaction #3:** Scroll-driven "chess duel" timeline of Light vs. L.
   - Uses Framer Motion `useScroll` + `useTransform` on a vertical central spine with chess move coordinates (`1. e4`, `1... c5`, etc.), alternating Light (crimson/white) and L (slate/cyan-tint) tactical moves.

6. **Allies & Rivals (`#network`)**
   - Profile cards for Ryuk, L, Misa Amane, Soichiro Yagami, Near, and Mello, each with an original custom SVG emblem, role classification, and relationship dynamic.

7. **Contact (`#contact`)**
   - **Signature Interaction #4:** Styled as a physical **ruled notebook page** (`#F2ECE1` warm paper) where the visitor's message appears to "write itself" onto the ruled lines with an animated ink-nib indicator.
   - Simple `mailto:[YOUR_EMAIL]` submission + clear social placeholders (`[YOUR_GITHUB]`, `[YOUR_X]`, `[YOUR_LINKEDIN]`).

8. **Footer**
   - Clear `"Unofficial fan tribute — No affiliation with official Death Note properties"` notice, copyright year (`2026`), and back-to-top dossier seal.

---

## 5. Multi-Pass Execution Plan

- **Pass 1:** Research & Concept (`PLAN.md`, `DESIGN.md`)
- **Pass 2:** Foundation (GitHub repo, CI/CD, tokens, fonts, layout, custom cursor, magnetic buttons, data files)
- **Pass 3:** Complete v1 of all 8 sections
- **Pass 4 (Polish 1 — Visual):** CI Playwright screenshots at `360px`, `768px`, `1280px` → harsh critique (10 weakest points) → fix
- **Pass 5 (Polish 2 — Motion & Feel):** 60 FPS mobile optimization, `prefers-reduced-motion`, touch feedback → re-screenshot & fix
- **Pass 6 (Polish 3 — Quality):** Accessibility, SEO metadata, Open Graph image, `sitemap.ts`, `robots.ts`, SVG favicon, `README.md`, final green CI
