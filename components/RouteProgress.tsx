"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "motion/react";

// A thin mustard bar along the top of the screen while moving between pages.
// It starts when an internal link is clicked, creeps forward, and completes when the new page arrives.
export function RouteProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const progress = useMotionValue(0);
  const width = useTransform(progress, (n) => `${n}%`);
  const current = useRef(pathname);
  const creep = useRef<ReturnType<typeof animate> | null>(null);

  // Start on clicks that will navigate to another page on this site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setActive(true);
      progress.set(0);
      creep.current?.stop();
      creep.current = animate(progress, 85, { duration: 3, ease: [0.1, 0.6, 0.3, 1] });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [progress]);

  // Finish when the route has changed.
  useEffect(() => {
    if (pathname === current.current) return;
    current.current = pathname;
    creep.current?.stop();
    const done = animate(progress, 100, { duration: 0.25, ease: "easeOut" });
    done.then(() => setActive(false));
    return () => done.stop();
  }, [pathname, progress]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px]"
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
        >
          <motion.div style={{ width }} className="h-full rounded-r-full bg-sarson shadow-[0_0_12px_var(--color-sarson)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
