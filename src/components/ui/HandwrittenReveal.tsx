"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HandwrittenRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "p" | "span" | "h1" | "h2" | "h3";
  immediate?: boolean;
}

export function HandwrittenReveal({
  children,
  delay = 0,
  duration,
  className = "",
  as = "div",
  immediate = false,
}: HandwrittenRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as];

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  if (immediate) {
    return (
      <Component
        initial={{
          opacity: 1,
          y: 12,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: duration ?? 0.45,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{
        opacity: 0,
        clipPath: "inset(0 100% 0 0)",
      }}
      whileInView={{
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
      }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: duration ?? 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "clip-path" }}
      className={className}
    >
      {children}
    </Component>
  );
}
