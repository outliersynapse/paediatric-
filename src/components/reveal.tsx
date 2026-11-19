"use client";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
export function Reveal({ children, as = "div", delay = 0 }: { children: ReactNode; as?: "div" | "figure"; delay?: number }) {
  const reduced = useReducedMotion();
  const Element = as === "figure" ? m.figure : m.div;
  return (
    <LazyMotion features={domAnimation}>
      <Element
        initial={false}
        whileInView={reduced ? undefined : { opacity: [0.7, 1], y: [12, 0] }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, delay, ease: "easeOut" }}
      >
        {children}
      </Element>
    </LazyMotion>
  );
}
