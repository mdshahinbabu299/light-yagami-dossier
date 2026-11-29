"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  NETWORK_PROFILES,
  type Alignment,
  type MotifType,
} from "@/data/profiles";
import {
  ChessKnightIcon,
  DossierShieldIcon,
  GeometricAppleIcon,
  KiraSealIcon,
  LCrestIcon,
  ShinigamiEyeIcon,
} from "@/components/ui/OriginalIcons";

function ProfileMotif({ motifType }: { motifType: MotifType }) {
  switch (motifType) {
    case "apple":
      return <GeometricAppleIcon size={24} className="text-apple" />;
    case "l-crest":
      return <LCrestIcon size={24} className="text-l-slate" />;
    case "seal":
      return <KiraSealIcon size={24} className="text-crimson-bright" />;
    case "shield":
      return <DossierShieldIcon size={24} className="text-ink-primary" />;
    case "knight":
      return <ChessKnightIcon size={24} className="text-l-slate" />;
    case "ember":
      return <ShinigamiEyeIcon size={24} className="text-crimson-bright" />;
  }
}

const ALIGNMENT_STYLES: Record<Alignment, string> = {
  Shinigami: "border-apple/40 text-apple bg-apple/10",
  Rival: "border-l-slate/40 text-l-slate bg-l-slate/10",
  Ally: "border-crimson/50 text-crimson-bright bg-crimson/10",
  Family: "border-subtle text-ink-primary bg-subtle",
  Successor: "border-l-slate/40 text-l-slate bg-l-slate/10",
};

export function NetworkSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="network" className="border-t border-subtle py-20 md:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
            05 // NETWORK &amp; ADVERSARIES
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
            Allies &amp; Rivals
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
          Every actor orbiting the Kira dossier—from Shinigami spectators to Wammy&apos;s
          House successors.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {NETWORK_PROFILES.map((profile, index) => (
          <motion.article
            key={profile.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col justify-between rounded-[2px] border border-subtle bg-elevated p-6 transition-colors duration-300 hover:border-crimson/70"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[2px] border border-subtle bg-subtle/80">
                  <ProfileMotif motifType={profile.motifType} />
                </div>

                <span
                  className={`rounded-[2px] border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                    ALIGNMENT_STYLES[profile.alignment]
                  }`}
                >
                  {profile.alignment}
                </span>
              </div>

              <div className="mt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif text-2xl font-medium text-ink-primary">
                    {profile.name}
                  </h3>
                  <span className="font-serif text-sm italic text-ink-muted">
                    {profile.jpName}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary">
                  {profile.role}
                </p>
              </div>

              <blockquote className="mt-5 border-l-2 border-crimson/60 pl-3.5 font-serif text-base italic leading-relaxed text-ink-primary">
                &ldquo;{profile.quote}&rdquo;
              </blockquote>
            </div>

            <p className="mt-5 border-t border-subtle pt-4 text-sm leading-[1.65] text-ink-secondary">
              {profile.dossierNote}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
