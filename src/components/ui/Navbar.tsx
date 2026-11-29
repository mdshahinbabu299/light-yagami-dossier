"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { KiraSealIcon } from "./OriginalIcons";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-subtle bg-void/90 backdrop-blur-md"
          : "border-b border-transparent bg-void/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8 lg:px-12">
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-3 text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
        >
          <KiraSealIcon
            size={24}
            className="shrink-0 text-crimson transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="whitespace-nowrap font-serif text-base font-semibold tracking-wide text-ink-primary">
              {SITE_CONFIG.shortTitle}
            </span>
            <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted lg:block">
              {SITE_CONFIG.japaneseName} · KIRA-01
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Dossier sections" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-baseline gap-1.5 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
            >
              <span className="text-[10px] text-crimson/80 transition-colors group-hover:text-crimson-bright">
                {item.code}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-dossier-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-subtle bg-elevated text-ink-primary transition-colors hover:border-crimson lg:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-dossier-drawer"
            aria-label="Mobile dossier sections"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-subtle bg-elevated px-5 py-6 lg:hidden"
          >
            <ul className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between border-b border-subtle pb-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-ink-primary"
                  >
                    <span>{item.label}</span>
                    <span className="text-crimson">{item.code}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
