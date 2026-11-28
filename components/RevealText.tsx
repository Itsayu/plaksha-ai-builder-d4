"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

// A mustard line grows down the left edge as the paragraph scrolls into view, and the words fill with
// colour in step with it: each word starts muted, is swept in green as the line reaches it, then settles
// to full ink a moment later. Colours come from the theme tokens, so it works in light and dark.
// accentClassName sets the colour of the leading sweep (default: the readable teal for text).
export function RevealText({
  text,
  className = "",
  accentClassName = "text-field-text",
}: {
  text: string;
  className?: string;
  accentClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const words = text.split(" ");
  const n = words.length;
  const step = 1 / n;

  return (
    <div ref={ref} className="relative pl-6 sm:pl-10">
      <span aria-hidden className="absolute inset-y-0 left-0 w-1 rounded-full bg-ink/10" />
      <motion.span
        aria-hidden
        style={{ scaleY: scrollYProgress }}
        className="absolute inset-y-0 left-0 w-1 origin-top rounded-full bg-sarson"
      />
      <p className={className} aria-label={text}>
        {words.map((w, i) => {
          const start = i * step;
          return (
            <Word key={i} progress={scrollYProgress} accent={accentClassName} sweep={[start, start + step]} settle={[start + step, Math.min(1, start + step * 4)]}>
              {w}
            </Word>
          );
        })}
      </p>
    </div>
  );
}

function Word({
  children,
  progress,
  accent,
  sweep,
  settle,
}: {
  children: string;
  progress: MotionValue<number>;
  accent: string;
  sweep: [number, number];
  settle: [number, number];
}) {
  const green = useTransform(progress, sweep, ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);
  const ink = useTransform(progress, settle, ["inset(0 100% 0 0)", "inset(0 0% 0 0)"]);

  return (
    <span aria-hidden className="relative mr-[0.25em] inline-block">
      <span className="text-ink/20">{children}</span>
      <motion.span style={{ clipPath: green }} className={`absolute inset-0 whitespace-nowrap ${accent}`}>
        {children}
      </motion.span>
      <motion.span style={{ clipPath: ink }} className="absolute inset-0 whitespace-nowrap text-ink">
        {children}
      </motion.span>
    </span>
  );
}