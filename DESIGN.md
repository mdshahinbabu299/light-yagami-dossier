# DESIGN.md — Visual & Motion System

## 1. Color Palette

| Token | Hex / Value | Usage |
|---|---|---|
| `--bg-void` | `#070709` | Primary canvas background (near-black obsidian) |
| `--bg-elevated` | `#0E0E13` | Dossier cards, timeline nodes, drawers |
| `--bg-subtle` | `#15151C` | Hover states, inset panels |
| `--bg-paper` | `#F2ECE1` | Warm archival notebook paper (Contact section & dossier accents) |
| `--ink-primary` | `#EDE8DF` | Primary body & headline text on dark |
| `--ink-secondary` | `#A39D93` | Subtitles, descriptions, secondary copy |
| `--ink-muted` | `#66615A` | Case IDs, timestamps, metadata |
| `--ink-dark` | `#161412` | Ink color on warm paper (`--bg-paper`) |
| `--accent-crimson` | `#9E1B24` | Primary accent — Kira seal, active states, Light's chess pieces |
| `--accent-crimson-bright` | `#C8232E` | Hover highlights, focus rings |
| `--accent-apple` | `#D93829` | Subtle Ryuk apple-red particle & detail touches |
| `--accent-l` | `#6B8CAE` | Cool analytical slate-blue for L's counter-moves |
| `--border-subtle` | `rgba(237, 232, 223, 0.09)` | Hairline dossier dividers |
| `--border-crimson` | `rgba(158, 27, 36, 0.45)` | Active card borders, stamped seals |

---

## 2. Typography (Self-Hosted via `next/font/google`)

- **Display / Editorial Serif (`--font-serif`):** `Cormorant Garamond` (400, 500, 600, 700, italic)
  - Used for hero title, section headings, case titles, and pull quotes.
- **Body Sans (`--font-sans`):** `Plus Jakarta Sans` (400, 500, 600)
  - Used for dossier paragraphs, UI controls, form labels, and navigation.
- **Archival Mono (`--font-mono`):** `JetBrains Mono` (400, 500)
  - Used for case numbers (`CASE // 01`), chess notation (`14. Nf3`), timestamps, and `[REDACTED]` tags.

### Type Scale (Responsive)
- **Hero Display:** `clamp(2.75rem, 7vw, 6.25rem)` · leading `0.98` · tracking `-0.02em`
- **Section Heading (`h2`):** `clamp(2rem, 4vw, 3.5rem)` · leading `1.08` · tracking `-0.015em`
- **Card Title (`h3`):** `clamp(1.35rem, 2vw, 1.75rem)` · leading `1.2`
- **Body:** `1rem` (`16px`) to `1.125rem` (`18px`) · leading `1.65`
- **Micro / Meta:** `0.75rem` (`12px`) · uppercase · tracking `0.16em`

---

## 3. Spacing & Layout Grid

- **Container:** Max width `1200px` (`max-w-6xl`), horizontal padding `20px` (mobile), `32px` (tablet), `48px` (desktop).
- **Section Rhythm:** `py-20 md:py-28 lg:py-32` for clear editorial breathing room.
- **Border Radius:** Sharp archival geometry (`2px` to `4px` on dossier cards, `9999px` only on radial gauges and status dots).

---

## 4. Motion Principles

1. **Editorial Easing:** `ease = [0.22, 1, 0.36, 1]` — fast initial intent, long silk-smooth deceleration.
2. **Handwritten Ink Reveal:** Text lines reveal via animated `clip-path: inset(0 100% 0 0)` → `inset(0 0% 0 0)` or staggered opacity/y-translate, evoking ink flowing across paper.
3. **GPU-Only Animation:** Animate only `transform`, `opacity`, `clip-path`, and SVG `stroke-dashoffset`. Never animate `width`, `height`, `top`, or `left`.
4. **Mobile 60 FPS Budget:**
   - Canvas particle count capped (`<= 28` desktop, `<= 12` mobile), `devicePixelRatio` capped at `2`.
   - Custom cursor disabled automatically on touch/coarse-pointer devices (`(pointer: fine)` only).
5. **Reduced Motion:** Wrap app in `<MotionConfig reducedMotion="user">` and respect `prefers-reduced-motion` in canvas & scroll hooks.

---

## 5. Original SVG & Texture Strategy

- Zero copyrighted artwork, screenshots, or official logos.
- **Subtle Film/Paper Grain:** Inline SVG `<feTurbulence>` noise overlay at `2.5%` opacity.
- **Custom SVG Motifs:**
  - *Dossier Crest / Kira Seal* (geometric octagon + calligraphy stroke)
  - *Geometric Apple* (faceted minimal apple silhouette for Ryuk / Hero)
  - *Chess Pieces* (King & Knight silhouettes for Light vs. L)
  - *Radial Precision Gauges* (concentric SVG arcs with tick marks)
