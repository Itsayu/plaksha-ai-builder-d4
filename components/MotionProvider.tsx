"use client";

import { MotionConfig } from "motion/react";

// Respects the visitor's OS-level "reduce motion" setting everywhere.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
