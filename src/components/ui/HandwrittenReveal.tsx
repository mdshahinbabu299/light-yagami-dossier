"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HandwrittenRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "p" | "span" | "h1" | "h2" | "h3";
}

export function HandwrittenReveal({
  children,
  delay = 0,
  duration = 0.75,
  className = "",
  as = "div",
}: HandwrittenRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as];

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      initial={{
        opacity: 0,
        y: 10,
        clipPath: "inset(0 100% 0 0)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0 0% 0 0)",
      }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
