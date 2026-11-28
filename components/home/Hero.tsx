"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { event, organiser } from "@/lib/event";
import { useSiteReady } from "@/lib/ready";
import { easeOut } from "@/lib/motion";

// Words in the title that sit on a coloured block. Change or add entries to restyle the heading.
// `tilt` is the angle (in degrees) each block settles at.
const highlights: Record<string, { block: string; text: string; tilt: number }> = {
  AI: { block: "bg-sarson", text: "text-dark", tilt: -3 },
  Builders: { block: "bg-field", text: "text-white", tilt: 2 },
};

// Centred, one screen tall at most: date and place, the title, one line, two actions.
export function Hero() {
  const words = event.title.split(" ");
  // Re-mount the content once the intro loader has lifted, so the entrance animation is actually seen.
  const ready = useSiteReady();

  return (
    <section className="page-wrap flex min-h-[100svh] flex-col items-center justify-center pb-10 pt-28 text-center sm:pt-24">
      <Fragment key={ready ? "ready" : "waiting"}>
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl bg-surface px-3.5 py-2 text-[0.82rem] text-slate ring-1 ring-ink/10 sm:rounded-full sm:px-4 sm:text-[0.95rem]"
      >
        <span className="font-medium text-ink">{event.dateLabel}</span>
        <span aria-hidden className="size-1.5 rounded-full bg-sarson" />
        <span>{event.venue}</span>
      </motion.p>

      <h1
        aria-label={event.title}
        className="mt-7 max-w-5xl font-display text-[clamp(2.3rem,9vw,7rem)] sm:mt-8 font-extrabold leading-[1.02] tracking-[-0.045em]"
      >
        {words.map((w, i) => {
          const hl = highlights[w];
          const delay = 0.1 + i * 0.08;

          if (!hl) {
            return (
              <span key={i} aria-hidden className="mx-[0.11em] inline-block overflow-hidden pb-[0.06em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: easeOut, delay }}
                >
                  {w}
                </motion.span>
              </span>
            );
          }

          // Highlighted word: the block and the word rise together (so the text is never
          // shown without its background), then the block swings to its tilt and stays there.
          return (
            <span key={i} aria-hidden className="mx-[0.06em] inline-block overflow-hidden p-[0.1em] align-bottom">
              <motion.span
                className={`relative inline-block rounded-[0.2em] px-[0.16em] pb-[0.06em] ${hl.block} ${hl.text}`}
                initial={{ y: "115%", rotate: 0 }}
                animate={{ y: 0, rotate: hl.tilt }}
                transition={{
                  y: { duration: 0.8, ease: easeOut, delay },
                  rotate: { type: "spring", stiffness: 180, damping: 12, delay: delay + 0.55 },
                }}
                whileHover={{ rotate: -hl.tilt, scale: 1.04 }}
              >
                {w}
              </motion.span>
            </span>
          );
        })}
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: easeOut, delay: 0.5 }}
        className="flex flex-col items-center"
      >
        <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:mt-6 sm:text-xl">
          Pick a theme, form a team, and demo a working AI prototype by evening.
        </p>

        <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 min-[400px]:w-auto min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center sm:mt-9">
          <Link
            href="/register"
            className="rounded-full bg-field px-7 py-3.5 text-center font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 sm:py-4"
          >
            Register your team
          </Link>
          <Link href="/themes" className="rounded-full px-7 py-3.5 text-center font-semibold ring-1 ring-ink/20 transition-colors hover:bg-ink/5 sm:py-4">
            See the themes
          </Link>
        </div>

        <p className="mt-8 text-sm text-slate">
          Hosted by <span className="font-semibold text-ink">{event.host}</span>
          <span aria-hidden className="mx-2 hidden size-1 translate-y-[-0.2em] rounded-full bg-slate/60 align-middle min-[440px]:inline-block" />
          <br className="min-[440px]:hidden" />
          Organised by{" "}
          {organiser.url ? (
            <a href={organiser.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-mist underline-offset-4 hover:decoration-field">
              {organiser.name}
            </a>
          ) : (
            <span className="font-semibold text-ink">{organiser.name}</span>
          )}
        </p>
      </motion.div>
      </Fragment>
    </section>
  );
}