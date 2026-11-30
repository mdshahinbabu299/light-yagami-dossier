"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { PenTool, Send } from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { amount: "some" });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanSubject = subject.trim() || "Dossier Correspondence";
    const bodyLines = [
      `From: ${name.trim() || "Anonymous"}`,
      "",
      message.trim(),
    ].join("\n");

    const mailtoHref = `mailto:${encodeURIComponent(SITE_CONFIG.email)}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
    setSubmitted(true);
  };

  const previewText =
    message.trim().length > 0
      ? message
      : "Begin writing on the page—every line is recorded in archival ink.";

  return (
    <section ref={sectionRef} id="contact" className="border-t border-subtle py-20 md:py-28">
      <div className="mb-12 border-l-2 border-crimson pl-5">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
          06 // ARCHIVAL DISPATCH
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-ink-primary sm:text-5xl">
          Notebook Correspondence
        </h2>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
          DIRECT CHANNEL · {SITE_CONFIG.email}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Warm archival ruled notebook page */}
        <div
          className="relative overflow-hidden rounded-[2px] border border-ink-dark/15 bg-paper p-6 text-ink-dark shadow-xl sm:p-8 lg:col-span-8"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0px, transparent 31px, rgba(22, 20, 18, 0.18) 31px, rgba(22, 20, 18, 0.18) 32px)",
          }}
        >
          {/* Red vertical notebook margin line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-6 top-0 w-px bg-crimson/35 sm:left-10"
          />

          <div className="relative pl-4 sm:pl-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-ink-dark/15 pb-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson">
                PAGE // DISPATCH-06
              </span>

              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-dark/70">
                <motion.span
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion || !isInView
                      ? undefined
                      : message.length > 0
                        ? { x: [0, 3, 0], y: [0, -2, 0] }
                        : { opacity: [0.65, 1, 0.65] }
                  }
                  transition={
                    prefersReducedMotion || !isInView
                      ? undefined
                      : {
                          duration: message.length > 0 ? 0.55 : 2.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                  className="inline-flex text-crimson"
                >
                  <PenTool size={14} />
                </motion.span>
                <span>{message.length > 0 ? "Ink Active" : "Awaiting Entry"}</span>
              </div>
            </div>

            {/* Live handwritten preview on ruled lines */}
            <div
              aria-live="polite"
              className="mb-6 min-h-[4rem] border-b border-ink-dark/10 pb-3 font-serif text-xl italic leading-[32px] text-ink-dark/85"
            >
              {previewText}
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={isInView ? { opacity: [1, 0, 1] } : { opacity: 1 }}
                  transition={isInView ? { duration: 1, repeat: Infinity } : undefined}
                  className="ml-1 inline-block h-4 w-[2px] translate-y-0.5 bg-crimson"
                />
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark/80"
                  >
                    Name / Alias
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Soichiro Yagami"
                    className="mt-1.5 w-full rounded-[2px] border border-ink-dark/20 bg-paper/80 px-3.5 py-2.5 font-sans text-sm text-ink-dark placeholder:text-ink-dark/65 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark/80"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Task Force Inquiry"
                    className="mt-1.5 w-full rounded-[2px] border border-ink-dark/20 bg-paper/80 px-3.5 py-2.5 font-sans text-sm text-ink-dark placeholder:text-ink-dark/65 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink-dark/80"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your correspondence here..."
                  className="mt-1.5 w-full resize-y rounded-[2px] border border-ink-dark/20 bg-paper/80 px-3.5 py-2.5 font-sans text-sm leading-relaxed text-ink-dark placeholder:text-ink-dark/65 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <MagneticButton type="submit" variant="primary">
                  <Send size={14} />
                  <span>Transmit Dispatch</span>
                </MagneticButton>

                {submitted && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-[2px] border border-crimson/35 bg-crimson/10 px-3 py-1.5 font-mono text-xs text-crimson"
                  >
                    Dispatch prepared for your mail client.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Direct channels & social links */}
        <aside className="flex flex-col justify-between rounded-[2px] border border-subtle bg-elevated p-6 sm:p-8 lg:col-span-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-crimson-bright">
              Encrypted Channels
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-ink-primary">
              Direct Coordinates
            </h3>
            <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
              Replace the placeholder handles in{" "}
              <code className="font-mono text-xs text-ink-primary">src/data/site.ts</code>{" "}
              with your live email and social profiles before publishing.
            </p>

            <div className="mt-6 border-t border-subtle pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                Electronic Mail
              </p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="mt-1.5 inline-block font-mono text-sm text-ink-primary underline decoration-crimson/60 underline-offset-4 transition-colors hover:text-crimson-bright"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-subtle pt-5">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Network Handles
            </p>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center justify-between rounded-[2px] border border-subtle bg-subtle/40 px-3.5 py-2.5 font-mono text-xs transition-colors hover:border-crimson hover:text-ink-primary"
                  >
                    <span className="uppercase tracking-[0.14em] text-ink-secondary">
                      {social.label}
                    </span>
                    <span className="text-crimson-bright">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
