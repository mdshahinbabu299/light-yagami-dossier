import { SITE_CONFIG } from "@/data/site";
import { HandwrittenReveal } from "@/components/ui/HandwrittenReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KiraSealIcon } from "@/components/ui/OriginalIcons";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8 lg:px-12">
      <section
        id="hero"
        className="flex min-h-[calc(100vh-4rem)] flex-col justify-center py-20 md:py-28"
      >
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
          <KiraSealIcon size={18} />
          <span>{SITE_CONFIG.classification}</span>
        </div>

        <HandwrittenReveal as="h1" className="font-serif text-5xl font-medium leading-[0.98] tracking-[-0.02em] text-ink-primary sm:text-7xl lg:text-8xl">
          Light Yagami{" "}
          <span className="block text-2xl font-normal italic text-ink-secondary sm:text-4xl">
            {SITE_CONFIG.japaneseName}
          </span>
        </HandwrittenReveal>

        <HandwrittenReveal
          as="p"
          delay={0.15}
          className="mt-8 max-w-2xl text-base leading-[1.65] text-ink-secondary sm:text-lg"
        >
          {SITE_CONFIG.tagline}
        </HandwrittenReveal>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton href="#profile" variant="primary">
            Open the dossier
          </MagneticButton>
          <MagneticButton href="#contact" variant="secondary">
            Contact
          </MagneticButton>
        </div>
      </section>

      {/* Section anchors scaffolded for Pass 3 */}
      <section id="profile" className="border-t border-subtle py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          01 // PROFILE — INITIALIZING ARCHIVE
        </p>
      </section>
      <section id="abilities" className="border-t border-subtle py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          02 // ABILITIES — CALIBRATING GAUGES
        </p>
      </section>
      <section id="cases" className="border-t border-subtle py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          03 // CASE FILES — INDEXING RECORDS
        </p>
      </section>
      <section id="timeline" className="border-t border-subtle py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          04 // THE DUEL OF MINDS — PREPARING BOARD
        </p>
      </section>
      <section id="network" className="border-t border-subtle py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          05 // ALLIES & RIVALS — MAPPING NETWORK
        </p>
      </section>
      <section id="contact" className="border-t border-subtle py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          06 // NOTEBOOK CONTACT — PREPARING PAPER
        </p>
      </section>
    </div>
  );
}
