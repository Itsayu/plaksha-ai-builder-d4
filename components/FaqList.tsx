"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { event, faqs, type FaqCategory } from "@/lib/event";
import { easeOut } from "@/lib/motion";

const categories: ("All" | FaqCategory)[] = ["All", "General", "Teams", "Building", "Judging"];

export function FaqList() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(faqs[0].q);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter(
      (f) => (category === "All" || f.category === category) && (!q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <section className="page-wrap pb-28">
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <LayoutGroup id="faq-tabs">
          <div role="tablist" aria-label="Filter questions" className="flex flex-wrap gap-1 rounded-[1.5rem] bg-surface/70 sm:rounded-full p-1 ring-1 ring-ink/10">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${category === c ? "text-paper" : "text-slate hover:text-ink"}`}
              >
                {category === c && (
                  <motion.span layoutId="faq-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>

        <label className="relative block lg:w-80">
          <span className="sr-only">Search questions</span>
          <svg viewBox="0 0 20 20" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate" aria-hidden>
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M14 14l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions"
            className="w-full rounded-full bg-surface/70 py-3 pl-11 pr-4 ring-1 ring-ink/10 placeholder:text-slate focus:bg-surface focus:outline-none focus:ring-2 focus:ring-field"
          />
        </label>
      </div>

      <motion.ul layout className="border-b border-ink/15">
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((f) => {
            const isOpen = open === f.q;
            const id = `faq-${faqs.indexOf(f)}`;
            return (
              <motion.li
                key={f.q}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: easeOut }}
                className="border-t border-ink/15"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : f.q)}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl font-semibold tracking-[-0.01em] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                    {f.q}
                  </span>
                  <motion.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: easeOut }}
                    className={`grid size-10 shrink-0 place-items-center rounded-full text-2xl leading-none transition-colors duration-300 ${
                      isOpen ? "bg-field text-white" : "bg-ink/5 text-ink"
                    }`}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={id}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 text-lg leading-relaxed text-slate">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      {shown.length === 0 && (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10 text-lg text-slate">
          No questions match &ldquo;{query}&rdquo;. Try another word, or email{" "}
          <a href={`mailto:${event.contactEmail}`} className="text-ink underline underline-offset-4">{event.contactEmail}</a>.
        </motion.p>
      )}
    </section>
  );
}
