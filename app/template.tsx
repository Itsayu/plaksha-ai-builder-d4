"use client";

import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { easeInOut, easeOut } from "@/lib/motion";
import { allPages, getTheme } from "@/lib/event";

// template.tsx re-mounts on every navigation, so this works as a page transition:
// a curtain names the destination, then lifts to reveal it. It uses the ink colour,
// so it's dark in the light theme and light in the dark theme.
let firstLoad = true;

function labelFor(pathname: string) {
  if (pathname.startsWith("/themes/")) return getTheme(pathname.split("/")[2] ?? "")?.short ?? "Themes";
  return allPages.find((p) => p.href === pathname)?.label ?? "";
}

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Decided on the client before paint, so server and client markup always match.
  // Skipped on the first load so the hero is visible straight away.
  const [showCurtain, setShowCurtain] = useState(false);
  useLayoutEffect(() => {
    if (!firstLoad && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setShowCurtain(true);
    firstLoad = false;
  }, []);

  return (
    <>
      {showCurtain && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[70] flex items-end bg-ink page-inset pb-10 sm:pb-14"
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.7, ease: easeInOut, delay: 0.25 }}
        >
          <motion.span
            className="font-display text-[clamp(2.2rem,10vw,8rem)] font-extrabold leading-none tracking-[-0.04em] text-paper"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: easeOut }}
          >
            {labelFor(pathname)}
            <span className="text-sarson">.</span>
          </motion.span>
        </motion.div>
      )}
      <main>{children}</main>
    </>
  );
}
