"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { themes, type Theme } from "@/lib/event";
import { toneClasses } from "@/lib/motion";
import { ThemeGlyph } from "./ThemeGlyph";

// Theme cards pin and stack as you scroll; earlier cards shrink back behind later ones.
export function StackedThemes() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="page-wrap pb-24">
      {themes.map((t, i) => (
        <Card key={t.slug} theme={t} index={i} total={themes.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function Card({ theme, index, total, progress }: { theme: Theme; index: number; total: number; progress: MotionValue<number> }) {
  const tone = toneClasses[theme.tone];
  const targetScale = 1 - (total - 1 - index) * 0.05;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const glyphRotate = useTransform(progress, [0, 1], [0, 90 * (index % 2 === 0 ? 1 : -1)]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-center">
      <motion.article
        style={{ scale, top: `calc(${index} * 1.75rem)` }}
        className={`relative grid w-full origin-top gap-8 rounded-[2rem] p-6 shadow-[0_30px_60px_-30px_rgb(21_23_43/0.5)] sm:p-12 lg:grid-cols-[1fr_1.1fr] ${tone.panel}`}
      >
        <div className="flex flex-col justify-between gap-10">
          <motion.div style={{ rotate: glyphRotate }} className="w-fit">
            <ThemeGlyph slug={theme.slug} className="size-16 sm:size-32" />
          </motion.div>
          <div>
            <h2 className="font-display text-4xl font-bold leading-[1] tracking-[-0.03em] sm:text-5xl">{theme.title}</h2>
            <p className={`mt-5 max-w-md text-lg leading-relaxed ${tone.muted}`}>{theme.summary}</p>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8">
          <div className="hidden sm:block">
            <p className="mb-4 font-semibold">You might build</p>
            <ul className="space-y-3">
              {theme.ideas.slice(0, 3).map((idea) => (
                <li key={idea} className="flex gap-3 text-[1.05rem] leading-snug">
                  <span aria-hidden className={`mt-[0.55em] h-0.5 w-4 shrink-0 ${tone.mark}`} />
                  {idea}
                </li>
              ))}
            </ul>
          </div>
          <Link
            href={`/themes/${theme.slug}`}
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-current/10 px-6 py-3.5 font-semibold transition-colors hover:bg-current/20"
          >
            Read the full brief
            <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden>
              <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </motion.article>
    </div>
  );
}
