"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { allPages, event, nav, navMore, organiser } from "@/lib/event";
import { easeInOut, easeOut } from "@/lib/motion";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Nav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLLIElement>(null);

  // Glass bar once scrolled; hide while scrolling down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 240 && y > prev && !open && !moreOpen);
  });

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!moreOpen) return;
    const close = (e: PointerEvent) => !moreRef.current?.contains(e.target as Node) && setMoreOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [moreOpen]);

  const solid = scrolled || open || pathname.startsWith("/themes/");
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const moreActive = navMore.some((l) => isActive(l.href));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: easeOut }}
        className="page-wrap fixed inset-x-0 top-0 z-50 pt-3"
      >
        <nav
          aria-label="Main"
          className={`-mx-3 flex h-16 items-center justify-between rounded-full px-3 transition-all sm:-mx-4 sm:px-4 duration-300 ${
            solid ? "bg-paper/80 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.3)] ring-1 ring-ink/10 backdrop-blur-md" : ""
          }`}
        >
          <Link href="/" className="relative z-10 flex items-center gap-2.5 font-display text-[1.02rem] font-bold tracking-tight">
            <motion.span
              aria-hidden
              whileHover={{ rotate: -12, scale: 1.08 }}
              className="grid size-9 place-items-center rounded-xl bg-ink text-[0.9rem] text-sarson"
            >
              P
            </motion.span>
            <span className="hidden sm:inline xl:inline lg:hidden">{event.shortTitle}</span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {nav.map((l) => (
              <li key={l.href} className="relative">
                <Link
                  href={l.href}
                  className={`relative z-10 block whitespace-nowrap rounded-full px-3.5 py-2 text-[0.93rem] transition-colors ${
                    isActive(l.href) ? "text-paper" : "text-slate hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
                {isActive(l.href) && <Pill />}
              </li>
            ))}
            <li ref={moreRef} className="relative">
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                onClick={() => setMoreOpen((o) => !o)}
                className={`relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[0.93rem] transition-colors ${
                  moreActive ? "text-paper" : "text-slate hover:text-ink"
                }`}
              >
                More
                <motion.svg animate={{ rotate: moreOpen ? 180 : 0 }} viewBox="0 0 12 12" className="size-3" aria-hidden>
                  <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                </motion.svg>
              </button>
              {moreActive && <Pill />}
              <AnimatePresence>
                {moreOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: easeOut }}
                    style={{ transformOrigin: "top center" }}
                    className="absolute left-1/2 top-[calc(100%+0.8rem)] w-80 -translate-x-1/2 rounded-3xl bg-surface p-2 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.45)] ring-1 ring-ink/10"
                  >
                    {navMore.map((l, i) => (
                      <motion.div key={l.href} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }}>
                        <Link
                          role="menuitem"
                          href={l.href}
                          className={`group block rounded-2xl px-4 py-3 transition-colors hover:bg-ink/5 ${isActive(l.href) ? "bg-ink/5" : ""}`}
                        >
                          <span className="flex items-center justify-between font-semibold">
                            {l.label}
                            <svg viewBox="0 0 16 16" className="size-3.5 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden>
                              <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span className="mt-0.5 block text-sm text-slate">{l.note}</span>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          </ul>

          <div className="relative z-10 flex items-center gap-2">
            <Link
              href="/register"
              className="hidden rounded-full bg-field px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink hover:text-paper sm:inline-block"
            >
              Register
            </Link>
            <ThemeSwitcher />
            {/* Menu icon: three lines, the middle one shorter. Opening crosses the outer two into an X
                and shrinks the middle one away; on desktop-style hover the middle line grows to full width. */}
            <button
              type="button"
              className="group grid size-11 place-items-center rounded-full lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span aria-hidden className="relative block h-3.5 w-5">
                <motion.span
                  className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-ink"
                  animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: easeOut }}
                />
                <motion.span
                  className="absolute right-0 top-1.5 h-0.5 w-3 origin-right rounded-full bg-ink transition-[width] duration-300 group-hover:w-5"
                  animate={open ? { scaleX: 0, opacity: 0 } : { scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.2, ease: easeOut }}
                />
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-ink"
                  animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: easeOut }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="page-inset fixed inset-0 z-40 overflow-y-auto bg-paper pb-12 pt-24 sm:pt-28 lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: easeInOut }}
          >
            <ul className="space-y-0.5">
              {allPages.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: 0.12 + i * 0.04, duration: 0.5, ease: easeOut }}
                >
                  <Link
                    href={l.href}
                    className={`block py-1 font-display text-[clamp(1.9rem,9vw,2.25rem)] font-bold tracking-[-0.03em] ${isActive(l.href) ? "text-field" : "text-ink"}`}
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.p className="mt-10 text-slate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              {event.dateLabel}
              <br />
              {event.venue}
              <br />
              <span className="mt-2 inline-block text-sm">{organiser.line}</span>
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Pill() {
  return (
    <motion.span
      layoutId="nav-pill"
      className="absolute inset-0 rounded-full bg-ink"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}