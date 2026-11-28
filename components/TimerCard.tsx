"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { easeOut } from "@/lib/motion";

type Parts = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
    done: ms === 0,
  };
}

const units = [
  { key: "days", label: "days" },
  { key: "hours", label: "hours" },
  { key: "minutes", label: "minutes" },
  { key: "seconds", label: "seconds" },
] as const;

// Countdown card in the site's card style: surface background, soft outline, display numerals.
// A thin mustard line along the bottom fills once a minute so the card always feels live.
export function TimerCard({
  to,
  dateLabel,
  place,
  calendarHref,
}: {
  to: string;
  dateLabel: string;
  place: string;
  calendarHref?: string;
}) {
  const target = new Date(to).getTime();
  const reduce = useReducedMotion();
  const [parts, setParts] = useState<Parts | null>(null); // filled after mount so server and client match

  useEffect(() => {
    setParts(diff(target));
    const id = setInterval(() => setParts(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-surface ring-1 ring-ink/10">
      <div className="grid gap-7 p-5 sm:gap-8 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:p-10">
        <div>
          <p className="inline-flex items-center gap-2.5 font-semibold">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-sarson opacity-70 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-sarson" />
            </span>
            {parts?.done ? "Building is underway" : "Building starts in"}
          </p>
          <p className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[1.75rem]">{dateLabel}</p>
          <p className="mt-1 text-slate">{place}</p>
          {calendarHref && (
            <a
              href={calendarHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.95rem] font-semibold ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-paper"
            >
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                <rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              Add to calendar
            </a>
          )}
        </div>

        <div role="timer" aria-label="Time until the challenge begins" className="grid grid-cols-4 gap-1.5 sm:flex sm:items-start sm:gap-4">
          {units.map((u, i) => {
            const value = parts ? parts[u.key] : null;
            const shown = value === null ? "--" : String(value).padStart(2, "0");
            return (
              <div key={u.key} className="flex items-start justify-center gap-2 sm:gap-4">
                {i > 0 && (
                  <motion.span
                    aria-hidden
                    className="hidden pt-[0.1em] font-display text-4xl font-bold leading-none text-mist sm:inline sm:text-6xl"
                    animate={reduce ? undefined : { opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  >
                    :
                  </motion.span>
                )}
                <div className="flex flex-col items-center sm:min-w-[2.4ch]">
                  <span className="relative h-[1.05em] overflow-hidden font-display text-[clamp(1.9rem,10vw,3rem)] font-extrabold leading-none tracking-[-0.04em] tabular sm:text-7xl">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={shown}
                        initial={{ y: "-100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0 }}
                        transition={{ duration: 0.35, ease: easeOut }}
                        className={`block ${u.key === "seconds" ? "text-field" : ""}`}
                      >
                        {shown}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="mt-2 text-[0.85rem] text-slate sm:text-[0.95rem]">{u.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* fills across each minute */}
      <motion.span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-sarson"
        initial={false}
        animate={{ scaleX: parts ? (parts.done ? 1 : (60 - parts.seconds) / 60) : 0 }}
        transition={{ duration: parts?.seconds === 0 ? 0 : 0.9, ease: "linear" }}
      />
    </div>
  );
}
