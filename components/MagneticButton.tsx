"use client";

import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useDesktopPointer } from "@/lib/useDesktopPointer";

const MotionLink = motion.create(Link);

// A link-button that leans toward the pointer and springs back.
export function MagneticButton({
  href,
  children,
  className = "",
  strength = 0.3,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 16 });
  const y = useSpring(my, { stiffness: 220, damping: 16 });
  const desktop = useDesktopPointer();

  return (
    <MotionLink
      href={href}
      style={{ x, y }}
      onPointerMove={(e: React.PointerEvent<HTMLAnchorElement>) => {
        if (!desktop || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      whileTap={{ scale: 0.95 }}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full font-semibold ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <span aria-hidden className="relative z-10 grid size-7 place-items-center overflow-hidden rounded-full bg-current/15">
        <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-300 group-hover:translate-x-[140%]">
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 16 16" className="absolute size-3.5 -translate-x-[140%] transition-transform duration-300 group-hover:translate-x-0">
          <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </MotionLink>
  );
}
