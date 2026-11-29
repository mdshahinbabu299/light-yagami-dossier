import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { KiraSealIcon } from "@/components/ui/OriginalIcons";

export function Footer() {
  return (
    <footer className="border-t border-subtle py-16 md:py-20">
      <div className="mb-12 flex items-center gap-4">
        <span aria-hidden="true" className="h-px flex-1 bg-subtle" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-crimson-bright">
          CASE CLOSED · KIRA-01 · 2026
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-subtle" />
      </div>

      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4 sm:items-center">
          <KiraSealIcon size={40} className="shrink-0 text-crimson-bright" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-primary">
              {SITE_CONFIG.shortTitle} · {SITE_CONFIG.copyrightYear}
            </p>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-ink-secondary/80">
              {SITE_CONFIG.disclaimer}
            </p>
          </div>
        </div>

        <a
          href="#hero"
          aria-label="Back to top of dossier"
          className="inline-flex shrink-0 items-center gap-2 rounded-[2px] border border-subtle bg-elevated px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-crimson hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
        >
          <span>Return to Top</span>
          <ArrowUp size={14} className="text-crimson-bright" />
        </a>
      </div>
    </footer>
  );
}
