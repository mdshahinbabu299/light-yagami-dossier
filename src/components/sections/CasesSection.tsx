"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { CASE_FILES, type CaseCategory, type CaseFile } from "@/data/cases";

const CATEGORIES: Array<"All" | CaseCategory> = [
  "All",
  "Infiltration",
  "Broadcast",
  "Counter-Intel",
  "Alliance",
  "Protocol",
];

export function CasesSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | CaseCategory>("All");
  const [activeCase, setActiveCase] = useState<CaseFile | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredCases =
    selectedCategory === "All"
      ? CASE_FILES
      : CASE_FILES.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!activeCase) return;

    const previousTrigger = triggerRef.current;
    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCase(null);
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === firstElement ||
            !modalRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            lastElement.focus();
          }
        } else if (
          document.activeElement === lastElement ||
          !modalRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.requestAnimationFrame(() => {
        previousTrigger?.focus();
      });
    };
  }, [activeCase]);

  return (
    <section id="cases" className="border-t border-subtle py-20 md:py-28">
      <div className="mb-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
            03 // OPERATIONAL ARCHIVE
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            {filteredCases.length} {filteredCases.length === 1 ? "Record" : "Records"} Indexed
          </span>
        </div>
        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
          Case Files
        </h2>

        <div
          role="group"
          aria-label="Filter case files by category"
          className="mt-6 flex flex-wrap gap-2 border-t border-subtle pt-5"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`min-h-[44px] rounded-[2px] border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright ${
                  isActive
                    ? "border-crimson bg-crimson text-ink-primary"
                    : "border-subtle bg-elevated text-ink-secondary hover:border-crimson/60 hover:text-ink-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredCases.length === 0 ? (
        <div className="rounded-[2px] border border-subtle bg-elevated p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
            00 // NO RECORDS MATCHED
          </p>
          <p className="mt-2 font-serif text-2xl text-ink-primary">
            No indexed case files in &ldquo;{selectedCategory}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[2px] border border-crimson bg-crimson px-5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-primary transition-colors hover:border-crimson-bright hover:bg-crimson-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredCases.map((item, index) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveCase(item);
              }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : index * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col justify-between rounded-[2px] border border-subtle bg-elevated p-6 text-left transition-colors duration-300 hover:border-crimson focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-bright">
                  {item.code}
                </span>
                <span className="rounded-[2px] border border-subtle bg-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
                  {item.category}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-medium text-ink-primary transition-colors group-hover:text-crimson-bright sm:text-3xl">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                {item.summary}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-subtle pt-4">
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-primary transition-transform duration-200 group-hover:translate-x-0.5">
                Inspect <ArrowUpRight size={14} className="text-crimson-bright" />
              </span>
            </div>
          </motion.button>
        ))}
        </div>
      )}

      <AnimatePresence>
        {activeCase && (
          <motion.div
            key="case-modal-backdrop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              ref={modalRef}
              key={activeCase.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-modal-title"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2px] border border-crimson/50 bg-elevated p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-subtle pb-5">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
                      {activeCase.code}
                    </span>
                    <span className="rounded-[2px] border border-subtle bg-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
                      {activeCase.category}
                    </span>
                  </div>
                  <h3
                    id="case-modal-title"
                    className="mt-2 font-serif text-3xl font-medium text-ink-primary"
                  >
                    {activeCase.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveCase(null)}
                  aria-label="Close case file details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-subtle bg-subtle text-ink-secondary transition-colors hover:border-crimson hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Objective
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.7] text-ink-primary">
                    {activeCase.objective}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Methodology
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.7] text-ink-secondary">
                    {activeCase.methodology}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Outcome
                  </h4>
                  <p className="mt-1.5 text-sm leading-[1.7] text-ink-secondary">
                    {activeCase.outcome}
                  </p>
                </div>

                <div className="rounded-[2px] border-l-2 border-crimson bg-subtle/70 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-crimson-bright">
                    Tactical Note
                  </p>
                  <p className="mt-1.5 font-serif text-lg italic leading-relaxed text-ink-primary">
                    &ldquo;{activeCase.tacticalNote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-subtle pt-4">
                <div className="flex flex-wrap gap-2">
                  {activeCase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[2px] border border-subtle px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  ESC to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
