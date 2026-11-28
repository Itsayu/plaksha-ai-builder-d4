"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { schedule } from "@/lib/event";

// The day's schedule as a strip that slides sideways as you scroll down,
// with a green line drawing along the stops.
export function ScheduleTeaser() {
  const ref = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  // How far the strip must slide so its last stop ends up fully on screen, whatever the screen width.
  const distance = useMotionValue(0);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => distance.set(Math.max(0, list.scrollWidth - document.documentElement.clientWidth + 24));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  const x = useTransform([scrollYProgress, distance], ([p, d]: number[]) => {
    const t = Math.min(1, Math.max(0, (p - 0.2) / 0.6)); // slide between 20% and 80% of the section's pass
    return -t * d;
  });
  const lineScale = useTransform(scrollYProgress, [0.2, 0.8], [0.15, 1]);

  return (
    <section ref={ref} className="overflow-hidden border-t border-ink/10 py-20 sm:py-28">
      <div className="page-wrap mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">One day, start to demo</h2>
        <Link
          href="/schedule"
          className="font-semibold underline decoration-mist decoration-2 underline-offset-[6px] hover:decoration-field"
        >
          See the full schedule
        </Link>
      </div>

      <motion.ol ref={listRef} style={{ x }} className="page-inset-left relative flex w-max gap-5">
        <span aria-hidden className="absolute left-0 right-0 top-[1.15rem] h-0.5 bg-ink/10" />
        <motion.span
          aria-hidden
          style={{ scaleX: lineScale }}
          className="absolute left-0 right-0 top-[1.15rem] h-0.5 origin-left bg-field"
        />
        {schedule.map((s) => (
          <li key={s.time} className="group relative w-[14.5rem] shrink-0 pt-10 sm:w-[17rem]">
            <span
              aria-hidden
              className="absolute left-0 top-[0.7rem] size-4 rounded-full border-[3px] border-paper bg-field transition-colors duration-300 group-hover:bg-sarson"
            />
            <span className="font-display text-3xl font-bold tabular">{s.time}</span>
            <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-1.5 leading-relaxed text-slate">{s.detail}</p>
          </li>
        ))}
      </motion.ol>
    </section>
  );
}
