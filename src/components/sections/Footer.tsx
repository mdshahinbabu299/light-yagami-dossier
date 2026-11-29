import { ArrowUp } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { KiraSealIcon } from "@/components/ui/OriginalIcons";

export function Footer() {
  return (
    <footer className="border-t border-subtle py-12">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <KiraSealIcon size={28} className="shrink-0 text-crimson-bright" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-primary">
              {SITE_CONFIG.shortTitle} · {SITE_CONFIG.copyrightYear}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              {SITE_CONFIG.disclaimer}
            </p>
          </div>
        </div>

        <a
          href="#hero"
          aria-label="Back to top of dossier"
          className="inline-flex items-center gap-2 rounded-[2px] border border-subtle bg-elevated px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-crimson hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
        >
          <span>Return to Top</span>
          <ArrowUp size={14} className="text-crimson-bright" />
        </a>
      </div>
    </footer>
  );
}
