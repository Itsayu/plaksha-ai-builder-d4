"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { beforeTheDay, schedule } from "@/lib/event";
import { easeOut } from "@/lib/motion";

export function Timeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <>
      {/* Before the day: four steps that flip in */}
      <section className="page-wrap pb-24">
        <h2 className="mb-10 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">Before the day</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beforeTheDay.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, rotateX: -70, y: 30 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: easeOut, delay: i * 0.1 }}
              style={{ transformPerspective: 800, transformOrigin: "top" }}
              className={`rounded-[1.5rem] p-7 ${i === beforeTheDay.length - 1 ? "bg-field text-white" : "bg-surface/70 ring-1 ring-ink/10"}`}
            >
              <span className="font-display text-3xl font-bold">{s.date}</span>
              <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
              <p className={`mt-2 leading-relaxed ${i === beforeTheDay.length - 1 ? "text-white/80" : "text-slate"}`}>{s.detail}</p>
            </motion.li>
          ))}
        </ol>
      </section>

      {/* The day itself: scroll-linked line */}
      <section className="border-t border-ink/10 bg-surface/50">
        <div className="page-wrap grid gap-14 py-24 sm:py-32 lg:grid-cols-[0.9fr_1.4fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-5xl">On 30 January</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-slate">
              Draft timings, all in IST. We&apos;ll email the final schedule to registered teams a week before.
            </p>
          </div>

          <ol ref={listRef} className="relative">
            <span aria-hidden className="absolute bottom-3 left-[0.4rem] top-3 w-0.5 bg-ink/10" />
            <motion.span aria-hidden style={{ scaleY: progress }} className="absolute bottom-3 left-[0.4rem] top-3 w-0.5 origin-top bg-field" />

            {schedule.map((s) => (
              <motion.li
                key={s.time}
                initial={{ opacity: 0.25, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-40% 0px -40% 0px" }}
                transition={{ duration: 0.4, ease: easeOut }}
                className="relative grid grid-cols-[auto_1fr] gap-x-6 pb-12 pl-10 last:pb-0 sm:grid-cols-[5.5rem_1fr]"
              >
                <motion.span
                  aria-hidden
                  initial={{ scale: 0.6 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ margin: "-40% 0px -40% 0px" }}
                  className="absolute left-0 top-[0.45rem] size-[0.95rem] rounded-full border-[3px] border-paper bg-field"
                />
                <span className="font-display text-xl font-semibold tabular text-slate">{s.time}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.01em] sm:text-2xl">{s.title}</h3>
                  <p className="mt-1.5 max-w-md leading-relaxed text-slate">{s.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
