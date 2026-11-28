"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

// The "404" keeps resampling, like a model that can't settle on an answer.
const pool = "0123456789?#%&".split("");

export default function NotFound() {
  const [chars, setChars] = useState(["4", "0", "4"]);

  useEffect(() => {
    let tick = 0;
    const id = setInterval(() => {
      tick++;
      setChars(tick % 6 === 0 ? ["4", "0", "4"] : ["4", "0", "4"].map((c, i) => (Math.random() > 0.55 ? pool[(tick * (i + 3)) % pool.length] : c)));
    }, 160);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="page-wrap flex min-h-[80svh] flex-col justify-center pt-32">
      <p aria-label="404" className="flex font-display text-[clamp(5rem,30vw,22rem)] font-extrabold leading-none tracking-[-0.06em]">
        {chars.map((c, i) => (
          <span key={i} aria-hidden className="relative inline-block overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={c + i}
                initial={{ y: "40%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-40%", opacity: 0 }}
                transition={{ duration: 0.12 }}
                className={`inline-block ${c === ["4", "0", "4"][i] ? "text-ink" : "text-mist"}`}
              >
                {c}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl">This page doesn&apos;t exist</h1>
      <p className="mt-3 max-w-md text-lg text-slate">The link may be old or mistyped. Head back to the home page to find what you need.</p>
      <Link href="/" className="mt-8 w-fit rounded-full bg-ink px-7 py-3.5 font-semibold text-paper hover:bg-field">
        Go to the home page
      </Link>
    </section>
  );
}
