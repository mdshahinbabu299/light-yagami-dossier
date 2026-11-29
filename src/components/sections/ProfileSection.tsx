"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HandwrittenReveal } from "@/components/ui/HandwrittenReveal";
import { DossierShieldIcon } from "@/components/ui/OriginalIcons";

const METADATA_ROWS = [
  { label: "Subject ID", value: "KIRA-01 // YAGAMI, LIGHT" },
  { label: "Origin", value: "Kanto Region, Japan" },
  { label: "Institution", value: "To-Oh University (Law)" },
  { label: "Family", value: "Soichiro (NPA), Sachiko, Sayu" },
  { label: "Academic Standing", value: "1st — National Entrance Exam" },
  { label: "Recreation", value: "Tennis (Former Jr. Champion)" },
] as const;

export function ProfileSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="profile" className="border-t border-subtle py-20 md:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
            01 // SUBJECT PROFILE
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
            The Model Prodigy
          </h2>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          ARCHIVAL RECORD · VERIFIED
        </span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-7">
          <HandwrittenReveal
            as="p"
            className="text-base leading-[1.8] text-ink-secondary sm:text-lg"
          >
            Raised in the disciplined household of National Police Agency Chief{" "}
            <span className="text-ink-primary">Soichiro Yagami</span> alongside his mother{" "}
            <span className="text-ink-primary">Sachiko</span> and younger sister{" "}
            <span className="text-ink-primary">Sayu</span>, Light Yagami learned early how
            institutions operate—and where their reach ends.
          </HandwrittenReveal>

          <HandwrittenReveal
            as="p"
            delay={0.08}
            className="text-base leading-[1.8] text-ink-secondary sm:text-lg"
          >
            Ranked first across Kanto mock examinations and admitted with a perfect score to{" "}
            <span className="text-ink-primary">To-Oh University</span>, he projects effortless
            grace. Beneath the polite smile of an honor student lies a mind that treats every
            room as a chessboard and every conversation as reconnaissance.
          </HandwrittenReveal>

          <HandwrittenReveal
            as="p"
            delay={0.16}
            className="text-base leading-[1.8] text-ink-secondary sm:text-lg"
          >
            His defining weapon is composure: an unwavering pulse under wiretaps, polygraphs,
            and direct interrogation, paired with an ambition to rewrite the moral architecture
            of the world from the shadows.
          </HandwrittenReveal>
        </div>

        <motion.aside
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Archival dossier metadata"
          className="rounded-[2px] border border-subtle bg-elevated p-6 sm:p-8 lg:col-span-5"
        >
          <div className="mb-6 flex items-center justify-between border-b border-subtle pb-4">
            <div className="flex items-center gap-3">
              <DossierShieldIcon size={22} className="text-crimson-bright" />
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-primary">
                Dossier Metadata
              </span>
            </div>
            <span className="rounded-[2px] border border-crimson px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-crimson-bright">
              Eyes Only
            </span>
          </div>

          <dl className="divide-y divide-subtle">
            {METADATA_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {row.label}
                </dt>
                <dd className="font-sans text-sm text-ink-primary sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </section>
  );
}
