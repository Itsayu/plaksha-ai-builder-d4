"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { details } from "@/lib/event";
import { easeOut } from "@/lib/motion";

// The details people check before registering. The day's timings live in ScheduleTeaser.
export function Essentials() {
  return (
    <section className="border-t border-ink/10 bg-surface/60">
      <div className="page-wrap grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Before you register</h2>
          <Link
            href="/faq"
            className="mt-6 inline-block font-semibold underline decoration-mist decoration-2 underline-offset-[6px] hover:decoration-field"
          >
            Read the FAQ
          </Link>
        </motion.div>

        <dl>
          {details.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: easeOut, delay: i * 0.06 }}
              className="grid gap-1 border-t border-ink/10 py-5 last:border-b sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <dt className="text-slate">{d.label}</dt>
              <dd className="font-medium leading-relaxed">{d.value}</dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
