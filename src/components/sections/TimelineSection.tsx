"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { TIMELINE_MOVES, type TimelineMove } from "@/data/timeline";
import { ChessKingIcon, LCrestIcon } from "@/components/ui/OriginalIcons";

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.7", "end 0.75"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      TIMELINE_MOVES.length - 1,
      Math.max(0, Math.floor(latest * TIMELINE_MOVES.length))
    );
    setActiveIndex(idx);
  });

  const activeMove: TimelineMove = TIMELINE_MOVES[activeIndex] ?? TIMELINE_MOVES[0];

  return (
    <section id="timeline" className="border-t border-subtle py-20 md:py-28">
      <div className="mb-12 text-center">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px flex-1 bg-subtle" />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
            04 // THE DUEL OF MINDS
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-subtle" />
        </div>
        <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
          Light vs. L — The Chessboard
        </h2>

        {/* Active chess move indicator */}
        <div
          aria-live="polite"
          className="mx-auto mt-6 inline-flex max-w-full items-center gap-4 rounded-[2px] border border-subtle bg-elevated px-4 py-3 text-left"
        >
          {activeMove.side === "light" ? (
            <ChessKingIcon size={20} className="shrink-0 text-crimson-bright" />
          ) : (
            <LCrestIcon size={20} className="shrink-0 text-l-slate" />
          )}
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Active Position · Move {activeMove.moveNumber}
            </p>
            <p className="truncate font-mono text-xs uppercase tracking-[0.12em] text-ink-primary">
              <span
                className={
                  activeMove.side === "light" ? "text-crimson-bright" : "text-l-slate"
                }
              >
                {activeMove.notation}
              </span>{" "}
              — {activeMove.title}
            </p>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="relative pl-11 sm:pl-14">
        {/* Static track */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-4 top-0 w-px bg-subtle sm:left-5"
        />

        {/* Scroll-driven GPU-composited progress spine */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleY: prefersReducedMotion ? 1 : spineScaleY,
          }}
          className="absolute bottom-0 left-4 top-0 w-px origin-top bg-crimson-bright sm:left-5"
        />

        <ol className="space-y-8">
          {TIMELINE_MOVES.map((move, index) => {
            const isLight = move.side === "light";
            const isActive = index === activeIndex;

            return (
              <motion.li
                key={move.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Node marker on spine */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[40px] top-6 flex h-6 w-6 items-center justify-center rounded-full border transition-colors duration-300 sm:-left-[48px] ${
                    isLight
                      ? isActive
                        ? "border-crimson-bright bg-crimson text-ink-primary"
                        : "border-crimson/60 bg-void text-crimson-bright"
                      : isActive
                        ? "border-l-slate bg-l-slate/20 text-l-slate"
                        : "border-l-slate/50 bg-void text-l-slate"
                  }`}
                >
                  <span className="font-mono text-[9px] font-medium">
                    {move.moveNumber}
                  </span>
                </span>

                <article
                  className={`rounded-[2px] border p-6 transition-colors duration-300 sm:p-7 ${
                    isActive
                      ? isLight
                        ? "border-crimson/60 bg-elevated"
                        : "border-l-slate/60 bg-elevated"
                      : "border-subtle bg-elevated/70 hover:border-subtle"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-[2px] border px-2.5 py-0.5 font-mono text-xs font-medium tracking-[0.08em] ${
                          isLight
                            ? "border-crimson/50 bg-crimson/15 text-crimson-bright"
                            : "border-l-slate/50 bg-l-slate/15 text-l-slate"
                        }`}
                      >
                        {move.notation}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                        {move.dateLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                      {isLight ? (
                        <>
                          <ChessKingIcon size={15} className="text-crimson-bright" />
                          <span className="text-crimson-bright">Light</span>
                        </>
                      ) : (
                        <>
                          <LCrestIcon size={15} className="text-l-slate" />
                          <span className="text-l-slate">L</span>
                        </>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium text-ink-primary">
                    {move.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-[1.7] text-ink-secondary">
                    {move.summary}
                  </p>

                  <div className="mt-4 border-t border-subtle pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    {move.advantage}
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
