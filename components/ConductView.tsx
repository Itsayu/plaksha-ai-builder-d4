"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { conduct, conductEmail, ctas, event } from "@/lib/event";
import { easeOut } from "@/lib/motion";
import { CtaBand } from "./CtaBand";

// The closing band's text. It comes from ctas.conduct in lib/event.ts; if your copy of event.ts doesn't
// have that entry yet, this built-in version is used, so the page always builds.
type Cta = { title: string; body: string; href: string; button: string; bigText: string; note?: string; secondary?: { href: string; label: string } };
const conductCta: Cta = (ctas as Record<string, Cta | undefined>).conduct ?? {
  title: "Build with us",
  body: `Everyone who registers agrees to this code. Registration closes on ${event.registrationCloses}.`,
  href: "/register",
  button: "Start registration",
  note: `Questions or something to report? ${conductEmail}`,
  bigText: "Build kindly",
};

export function ConductView() {
  const [active, setActive] = useState(conduct[0].id);

  // Highlight the section currently in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    conduct.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
    <div className="page-wrap grid gap-14 pb-16 lg:grid-cols-[16rem_1fr]">
      <nav aria-label="Sections" className="hidden lg:block">
        <ul className="sticky top-28 space-y-1 border-l border-ink/15">
          {conduct.map((s) => (
            <li key={s.id} className="relative">
              {active === s.id && (
                <motion.span layoutId="toc-bar" className="absolute -left-px top-0 h-full w-0.5 bg-field" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <a
                href={`#${s.id}`}
                className={`block py-1.5 pl-5 transition-colors ${active === s.id ? "font-semibold text-ink" : "text-slate hover:text-ink"}`}
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-2xl">
        {conduct.map((s) => (
          <motion.section
            key={s.id}
            id={s.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="border-t border-ink/15 py-12 first:border-t-0 first:pt-0"
          >
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] sm:text-4xl">{s.title}</h2>
            {s.body.length > 2 || s.id === "expected" || s.id === "unacceptable" ? (
              <ul className="mt-6 space-y-4">
                {s.body.map((b) => (
                  <li key={b} className="flex gap-4 text-lg leading-relaxed">
                    <span aria-hidden className={`mt-[0.7em] h-0.5 w-4 shrink-0 ${s.id === "unacceptable" ? "bg-sarson" : "bg-field"}`} />
                    {b}
                  </li>
                ))}
              </ul>
            ) : (
              s.body.map((b) => (
                <p key={b} className="mt-5 text-lg leading-relaxed text-slate">{b}</p>
              ))
            )}
            {s.id === "reporting" && (
              <a href={`mailto:${conductEmail}`} className="mt-8 inline-flex max-w-full items-center gap-3 rounded-full bg-field px-6 py-3.5 font-semibold text-white transition-transform [overflow-wrap:anywhere] hover:-translate-y-0.5">
                Report to {conductEmail}
              </a>
            )}
          </motion.section>
        ))}
        <p className="mt-6 text-sm text-slate">Adapted from common open-source and hackathon codes of conduct.</p>
      </div>
    </div>

    {/* Closing call to action: the site's main band (widens into place, drifting words, magnetic button,
        flush on the footer). Text lives in ctas.conduct in lib/event.ts. */}
    <div className="pt-8">
      <CtaBand {...conductCta} />
    </div>
    </>
  );
}