"use client";

import { motion } from "motion/react";
import { event } from "@/lib/event";
import { easeOut } from "@/lib/motion";

// Title for the register page: the heading, then one plain sentence with the essentials.
export function RegisterTitle() {
  const title = "Register your team";
  const words = title.split(" ");
  return (
    <header className="max-w-3xl">
      <h1
        aria-label={title}
        className="font-display text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]"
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
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOut, delay: 0.7 }}
        className="mt-6 max-w-xl text-lg leading-relaxed text-slate"
      >
        It&apos;s free, takes about three minutes, and closes on {event.registrationCloses}. Questions? Write to{" "}
        <a href={`mailto:${event.contactEmail}`} className="text-ink underline decoration-mist underline-offset-4 [overflow-wrap:anywhere] hover:decoration-field">
          {event.contactEmail}
        </a>
        .
      </motion.p>
    </header>
  );
}