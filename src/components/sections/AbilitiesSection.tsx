"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ABILITIES, type AbilitySkill } from "@/data/skills";

const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const TICK_ANGLES = Array.from({ length: 12 }, (_, idx) => idx * 30);

function RadialGaugeCard({
  skill,
  index,
}: {
  skill: AbilitySkill;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const targetOffset = CIRCUMFERENCE * (1 - skill.score / 100);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col justify-between rounded-[2px] border border-subtle bg-elevated p-6 transition-colors duration-300 hover:border-crimson"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-bright">
            {skill.code}
          </span>
          <h3 className="mt-1 font-serif text-2xl font-medium text-ink-primary">
            {skill.name}
          </h3>
        </div>

        <div className="relative h-24 w-24 shrink-0">
          <svg
            viewBox="0 0 100 100"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label={`${skill.name} rating: ${skill.score} out of 100`}
          >
            {/* Outer calibration ring */}
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="rgba(237, 232, 223, 0.08)"
              strokeWidth="0.75"
            />

            {/* Precision tick marks */}
            {TICK_ANGLES.map((angle) => (
              <line
                key={angle}
                x1="50"
                y1="4"
                x2="50"
                y2="7.5"
                stroke="rgba(237, 232, 223, 0.22)"
                strokeWidth="1"
                transform={`rotate(${angle} 50 50)`}
              />
            ))}

            {/* Track circle */}
            <circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              stroke="rgba(237, 232, 223, 0.1)"
              strokeWidth="4"
            />

            {/* Animated crimson arc */}
            <motion.circle
              cx="50"
              cy="50"
              r={RADIUS}
              fill="none"
              stroke="var(--accent-crimson-bright)"
              strokeWidth="4"
              strokeLinecap="butt"
              strokeDasharray={CIRCUMFERENCE}
              initial={
                prefersReducedMotion
                  ? { strokeDashoffset: targetOffset }
                  : { strokeDashoffset: CIRCUMFERENCE }
              }
              whileInView={{ strokeDashoffset: targetOffset }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: prefersReducedMotion ? 0 : 1.05,
                delay: prefersReducedMotion ? 0 : 0.1 + index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            />

            {/* Inner hairline ring */}
            <circle
              cx="50"
              cy="50"
              r="33"
              fill="none"
              stroke="rgba(237, 232, 223, 0.08)"
              strokeWidth="0.75"
              strokeDasharray="2 3"
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-lg font-medium tabular-nums text-ink-primary">
              {skill.score}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink-muted">
              /100
            </span>
          </div>
        </div>
      </div>

      <p className="mt-5 border-t border-subtle pt-4 text-sm leading-[1.65] text-ink-secondary">
        {skill.note}
      </p>
    </motion.article>
  );
}

export function AbilitiesSection() {
  return (
    <section id="abilities" className="border-t border-subtle py-20 md:py-28">
      <div className="relative mb-12">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-0 select-none font-serif text-[7rem] font-bold leading-none text-ink-primary/[0.04] sm:text-[9rem]"
        >
          02
        </span>
        <div className="relative z-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
            02 // CAPABILITY ASSESSMENT
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
            Calibrated Aptitudes
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
            Evaluated across tactical planning, deductive synthesis, social engineering, and
            unflinching composure under direct observation.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {ABILITIES.map((skill, index) => (
          <RadialGaugeCard key={skill.id} skill={skill} index={index} />
        ))}
      </div>
    </section>
  );
}
