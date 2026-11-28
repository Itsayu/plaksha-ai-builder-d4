"use client";

import { motion } from "motion/react";
import { easeOut } from "@/lib/motion";

// Inner-page title: each word rises out of a mask, then the intro fades in.
export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  const words = title.split(" ");
  return (
    <header className="page-wrap pb-12 pt-32 sm:pb-20 sm:pt-44">
      <h1
        aria-label={title}
        className="max-w-5xl font-display text-[clamp(2.4rem,9.5vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.045em]"
      >
        {words.map((w, i) => (
          <span key={i} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%", rotate: 6 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.9, ease: easeOut, delay: 0.4 + i * 0.06 }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h1>
      {intro && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.3 + words.length * 0.04 }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-slate sm:text-xl"
        >
          {intro}
        </motion.p>
      )}
      {children}
    </header>
  );
}
