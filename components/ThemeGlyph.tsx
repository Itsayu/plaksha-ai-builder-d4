"use client";

import { motion, useReducedMotion } from "motion/react";

// A small looping illustration for each theme.
//  reimagining-work: two circles (a person and a model) drifting into overlap
//  real-world-impact: ripples spreading out from one point
//  push-the-boundaries: a signal pushing through a boundary
export function ThemeGlyph({ slug, className = "" }: { slug: string; className?: string }) {
  const reduce = useReducedMotion();
  const loop = reduce ? { duration: 0 } : { duration: 3.2, repeat: Infinity, ease: "easeInOut" as const };

  if (slug === "reimagining-work") {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden>
        <motion.circle cx={45} cy={60} r={28} fill="none" stroke="currentColor" strokeWidth={3}
          animate={reduce ? undefined : { cx: [40, 52, 40] }} transition={loop} />
        <motion.circle cx={75} cy={60} r={28} fill="currentColor" fillOpacity={0.25} stroke="currentColor" strokeWidth={3}
          animate={reduce ? undefined : { cx: [80, 68, 80] }} transition={loop} />
      </svg>
    );
  }

  if (slug === "real-world-impact") {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden>
        <circle cx={60} cy={60} r={7} fill="currentColor" />
        {[0, 1, 2].map((i) => (
          <motion.circle key={i} cx={60} cy={60} r={12} fill="none" stroke="currentColor" strokeWidth={3}
            initial={{ r: 12, opacity: 0.9 }}
            animate={reduce ? { r: 20 + i * 16, opacity: 0.5 } : { r: [12, 54], opacity: [0.9, 0] }}
            transition={reduce ? { duration: 0 } : { duration: 3, repeat: Infinity, delay: i, ease: "easeOut" }} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <line x1={10} y1={60} x2={110} y2={60} stroke="currentColor" strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" />
      <motion.line x1={78} x2={78} y1={24} y2={96} stroke="currentColor" strokeWidth={4} strokeLinecap="round"
        animate={reduce ? undefined : { x1: [78, 78, 86, 78], x2: [78, 78, 70, 78] }}
        transition={{ ...loop, times: [0, 0.55, 0.65, 1] }} />
      <motion.circle cy={60} r={9} fill="currentColor" initial={{ cx: 20 }}
        animate={reduce ? { cx: 96 } : { cx: [20, 74, 104], opacity: [1, 1, 0] }}
        transition={reduce ? { duration: 0 } : { duration: 3.2, repeat: Infinity, ease: "easeIn", times: [0, 0.6, 1] }} />
    </svg>
  );
}
