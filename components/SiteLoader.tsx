"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";
import { event, organiser } from "@/lib/event";
import { easeInOut, easeOut } from "@/lib/motion";
import { LOADER_KEY } from "@/lib/loader";
import { markSiteReady } from "@/lib/ready";

const MIN_MS = 1300; // shortest time the loader stays up, so it never just flickers
const MAX_MS = 4000; // give up waiting for fonts after this

// Intro loader, shown on the first page load of a browser session.
// It counts to 100 while fonts load, then lifts away like a curtain. Skipped entirely for return
// visits in the same session and for anyone who prefers reduced motion (see loaderInitScript).
export function SiteLoader() {
  const [visible, setVisible] = useState(true);
  const progress = useMotionValue(0);
  const pct = useTransform(progress, (v) => String(Math.round(v)).padStart(2, "0"));
  const bar = useTransform(progress, [0, 100], ["0%", "100%"]);

  useEffect(() => {
    if (document.documentElement.dataset.skipLoader) {
      setVisible(false);
      markSiteReady();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const climb = animate(progress, 82, { duration: MIN_MS / 1000, ease: easeOut });

    const fontsReady = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((r) => setTimeout(r, MAX_MS)),
    ]);
    let cancelled = false;

    fontsReady.then(async () => {
      const wait = Math.max(0, MIN_MS - (performance.now() - start));
      await new Promise((r) => setTimeout(r, wait));
      if (cancelled) return;
      climb.stop();
      await animate(progress, 100, { duration: 0.35, ease: "easeOut" });
      if (cancelled) return;
      try {
        sessionStorage.setItem(LOADER_KEY, "1");
      } catch {}
      setVisible(false);
    });

    return () => {
      cancelled = true;
      climb.stop();
      document.documentElement.style.overflow = "";
    };
  }, [progress]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = "";
        markSiteReady();
      }}
    >
      {visible && (
        <motion.div
          id="site-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink page-inset py-8 text-paper sm:py-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: easeInOut }}
        >
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOut }}
          >
            <span className="grid size-9 place-items-center rounded-xl bg-sarson font-display font-bold text-dark">P</span>
            <span className="font-display font-semibold">{event.shortTitle}</span>
          </motion.div>

          <div>
            <p className="overflow-hidden font-display text-[clamp(2.2rem,9vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: easeOut, delay: 0.1 }}
              >
                Build what&apos;s
              </motion.span>
            </p>
            <p className="overflow-hidden font-display text-[clamp(2.2rem,9vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-sarson">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
              >
                worth using.
              </motion.span>
            </p>
          </div>

          <div>
            <div className="mb-4 flex items-end justify-between gap-4">
              <motion.p
                className="max-w-[14rem] text-sm leading-snug text-paper/70 sm:max-w-none sm:text-base"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {event.dateLabel}
                <br />
                {organiser.line}
              </motion.p>
              <span className="font-display text-5xl font-extrabold leading-none tabular sm:text-7xl">
                <motion.span>{pct}</motion.span>
              </span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-paper/15">
              <motion.div style={{ width: bar }} className="h-full rounded-full bg-sarson" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
