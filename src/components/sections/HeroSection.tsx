"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site";
import { HandwrittenReveal } from "@/components/ui/HandwrittenReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KiraSealIcon } from "@/components/ui/OriginalIcons";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  kind: "ink" | "apple";
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let isInView = true;
    let isPageVisible = !document.hidden;

    const createParticles = (w: number, h: number): Particle[] => {
      const count = w < 768 ? 10 : 24;
      const items: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const isApple = i % 3 === 0;
        items.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * (isApple ? 0.22 : 0.08),
          vy: isApple ? -(0.12 + Math.random() * 0.22) : 0.28 + Math.random() * 0.42,
          radius: isApple ? 1.4 + Math.random() * 1.8 : 1 + Math.random() * 1.5,
          alpha: isApple ? 0.22 + Math.random() * 0.25 : 0.14 + Math.random() * 0.2,
          kind: isApple ? "apple" : "ink",
        });
      }
      return items;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.kind === "ink" && p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        } else if (p.kind === "apple" && p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        if (p.kind === "ink") {
          ctx.fillStyle = `rgba(237, 232, 223, ${p.alpha})`;
          ctx.ellipse(p.x, p.y, p.radius * 0.75, p.radius * 1.6, 0, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = `rgba(217, 56, 41, ${p.alpha})`;
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      if (isInView && isPageVisible) {
        animationFrameId = window.requestAnimationFrame(render);
      } else {
        animationFrameId = 0;
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== 0) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const startLoop = () => {
      if (animationFrameId === 0 && isInView && isPageVisible) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (isInView && isPageVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = Boolean(entry?.isIntersecting);
        if (isInView && isPageVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    resize();
    startLoop();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", resize);

    return () => {
      stopLoop();
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden py-20 md:py-28"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-[35%] z-0 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-crimson/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[20px] top-[38%] z-0 h-[240px] w-[240px] -translate-y-1/2 rounded-full bg-apple/15 blur-[80px]"
      />

      <div className="relative z-10 max-w-4xl">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-crimson-bright">
          <KiraSealIcon size={18} />
          <span>{SITE_CONFIG.classification}</span>
        </div>

        <HandwrittenReveal
          as="h1"
          immediate
          duration={0.45}
          className="font-serif text-5xl font-medium leading-[0.98] tracking-[-0.02em] text-ink-primary sm:text-7xl lg:text-8xl"
        >
          Light Yagami{" "}
          <span className="mt-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-ink-secondary sm:text-sm">
            <span className="inline-block h-[1px] w-8 bg-crimson/70" aria-hidden="true" />
            <span>YAGAMI RAITO · TO-OH VALEDICTORIAN</span>
          </span>
        </HandwrittenReveal>

        <HandwrittenReveal
          as="p"
          immediate
          delay={0.12}
          duration={0.45}
          className="mt-8 max-w-2xl text-base leading-[1.7] text-ink-secondary sm:text-lg"
        >
          {SITE_CONFIG.tagline}
        </HandwrittenReveal>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <MagneticButton
            href="#profile"
            variant="primary"
            wrapperClassName="w-full sm:w-auto"
            className="w-full justify-center sm:w-auto"
          >
            Open the dossier
          </MagneticButton>
          <MagneticButton
            href="#contact"
            variant="secondary"
            wrapperClassName="w-full sm:w-auto"
            className="w-full justify-center sm:w-auto"
          >
            Contact
          </MagneticButton>
        </div>

        <div className="mt-14 flex w-full flex-wrap items-center justify-between gap-4 border-t border-subtle pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
          <span>SUBJECT // YAGAMI, L.</span>
          <span>CLEARANCE // KIRA-01</span>
          <span>ORIGIN // KANTO, JP</span>
        </div>
      </div>
    </section>
  );
}
