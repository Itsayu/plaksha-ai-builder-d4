"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { Theme } from "@/lib/event";
import { easeOut, toneClasses } from "@/lib/motion";
import { ThemeGlyph } from "./ThemeGlyph";
import { MagneticButton } from "./MagneticButton";

export function ThemeDetail({ theme, next }: { theme: Theme; next: Theme }) {
  const tone = toneClasses[theme.tone];
  const nextTone = toneClasses[next.tone];
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const glyphY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const glyphRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const words = theme.title.split(" ");

  return (
    <>
      <section ref={heroRef} className={`relative overflow-hidden ${tone.panel}`}>
        <motion.div
          style={{ y: glyphY, rotate: glyphRotate }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 1.1, ease: easeOut, delay: 0.1 }}
          className="pointer-events-none absolute -right-16 top-24 hidden sm:block sm:right-0"
        >
          <ThemeGlyph slug={theme.slug} className="size-[18rem] opacity-30 sm:size-[28rem]" />
        </motion.div>

        <div className="page-wrap relative pb-20 pt-36 sm:pb-28 sm:pt-44">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            <Link href="/themes" className={`inline-flex items-center gap-2 text-[0.95rem] ${tone.muted} hover:opacity-100`}>
              <svg viewBox="0 0 16 16" className="size-4 rotate-180" aria-hidden>
                <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All themes
            </Link>
          </motion.div>
          <h1 aria-label={theme.title} className="mt-6 max-w-4xl font-display text-[clamp(2.1rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            {words.map((w, i) => (
              <span key={i} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, ease: easeOut, delay: 0.1 + i * 0.05 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.45 }}
            className={`mt-8 max-w-xl text-xl leading-relaxed ${tone.muted}`}
          >
            {theme.summary}
          </motion.p>
        </div>
      </section>

      <section className="page-wrap grid gap-16 py-24 lg:grid-cols-[1fr_1.1fr]">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="font-display text-2xl font-medium leading-[1.35] tracking-[-0.015em] sm:text-3xl"
        >
          {theme.body}
        </motion.p>

        <div>
          <h2 className="mb-6 font-display text-2xl font-bold">Ideas to get you started</h2>
          <ul>
            {theme.ideas.map((idea, i) => (
              <motion.li
                key={idea}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, ease: easeOut, delay: i * 0.08 }}
                className="group flex gap-4 border-t border-ink/15 py-5 text-lg leading-snug last:border-b"
              >
                <span aria-hidden className={`mt-2 size-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-150 ${tone.dot}`} />
                {idea}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-surface/50">
        <div className="page-wrap py-24">
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">What the judges look for</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {theme.lookingFor.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: easeOut, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-[1.75rem] bg-paper p-6 sm:p-8 ring-1 ring-ink/10"
              >
                <h3 className="font-display text-2xl font-semibold tracking-[-0.015em]">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{c.detail}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-14">
            <MagneticButton href={`/register?theme=${theme.slug}`} className="bg-ink py-3 pl-7 pr-3 text-paper transition-colors hover:bg-field">
              Register for this theme
            </MagneticButton>
          </div>
        </div>
      </section>

      <Link href={`/themes/${next.slug}`} className={`group block overflow-hidden ${nextTone.panel}`}>
        <div className="page-wrap flex items-center justify-between gap-8 py-20 sm:py-28">
          <div>
            <p className={`mb-3 ${nextTone.muted}`}>Next theme</p>
            <p className="font-display text-4xl font-bold leading-[1] tracking-[-0.03em] transition-transform duration-500 group-hover:translate-x-3 sm:text-6xl">
              {next.title}
            </p>
          </div>
          <ThemeGlyph slug={next.slug} className="hidden size-28 shrink-0 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 sm:block" />
        </div>
      </Link>
    </>
  );
}
