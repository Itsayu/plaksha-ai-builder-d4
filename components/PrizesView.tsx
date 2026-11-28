"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { prizes, themes } from "@/lib/event";
import { easeOut, toneClasses } from "@/lib/motion";

export function PrizesView() {
  const [featured, ...rest] = prizes;

  return (
    <>
      <section className="page-wrap pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="relative overflow-hidden rounded-[2.25rem] bg-ink p-6 text-paper sm:p-14"
        >
          {/* light sweep */}
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-sarson/25 to-transparent"
            initial={{ left: "-40%" }}
            animate={{ left: ["-40%", "140%"] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
          />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">{featured.title}</h2>
              <p className="mt-3 text-lg text-paper/70">{featured.note}</p>
              <p className="mt-8 font-display text-3xl font-bold text-sarson">{featured.amount}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {themes.map((t) => (
                  <li key={t.slug} className={`rounded-full px-4 py-2 text-sm font-semibold ${toneClasses[t.tone === "ink" ? "sarson" : t.tone].panel}`}>
                    {t.short}
                  </li>
                ))}
              </ul>
            </div>
            <Trophy />
          </div>
        </motion.div>
      </section>

      <section className="page-wrap pb-24">
        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40, rotateX: -25 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: easeOut, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -6 }}
              style={{ transformPerspective: 900 }}
              className="rounded-[1.75rem] bg-surface p-6 sm:p-8 ring-1 ring-ink/10"
            >
              <h3 className="font-display text-3xl font-bold tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-2 text-slate">{p.note}</p>
              <p className="mt-8 font-display text-xl font-semibold text-field">{p.amount}</p>
            </motion.div>
          ))}
        </div>
        <p className="mt-12 text-lg text-slate">
          Winners are picked by the judging panel for each theme.{" "}
          <Link href="/mentors" className="font-semibold text-ink underline underline-offset-4">See how projects are scored</Link>.
        </p>
      </section>
    </>
  );
}

function Trophy() {
  const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true } };
  return (
    <motion.svg
      viewBox="0 0 120 140"
      className="size-40 text-sarson sm:size-52"
      aria-hidden
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.path {...draw} transition={{ duration: 1.2, ease: easeOut }} d="M30 14h60v30a30 30 0 0 1-60 0z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" />
      <motion.path {...draw} transition={{ duration: 0.8, delay: 0.6 }} d="M30 24H14v8a18 18 0 0 0 18 18M90 24h16v8a18 18 0 0 1-18 18" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <motion.path {...draw} transition={{ duration: 0.6, delay: 1 }} d="M60 74v26M38 126h44M44 126l4-26h24l4 26" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path
        d="M60 28l4 8 9 1-6.5 6 1.5 9-8-4.5-8 4.5 1.5-9-6.5-6 9-1z"
        fill="currentColor"
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1.3 }}
        style={{ transformOrigin: "60px 40px" }}
      />
    </motion.svg>
  );
}
