"use client";

import { motion } from "motion/react";
import type { Org } from "@/lib/event";
import { FadeImage } from "./FadeImage";

const heights = { xl: "h-56 sm:h-64", lg: "h-44", md: "h-32" } as const;

// A sponsor/partner logo, or an open slot inviting organisations to get in touch.
export function LogoSlot({ org, size = "md", mailto, index = 0 }: { org: Org; size?: keyof typeof heights; mailto: string; index?: number }) {
  const filled = Boolean(org.name);

  if (filled) {
    const inner = org.logo ? (
      <FadeImage src={org.logo} alt={org.name} wrapperClassName="grid size-full place-items-center rounded-[1.5rem]" className="max-h-[55%] max-w-[70%] object-contain" />
    ) : (
      <span className="font-display text-2xl font-bold">{org.name}</span>
    );
    return (
      <motion.a
        href={org.url ?? "#"}
        target={org.url ? "_blank" : undefined}
        rel="noreferrer"
        whileHover={{ y: -4 }}
        className={`grid place-items-center rounded-[1.5rem] bg-surface ring-1 ring-ink/10 ${heights[size]}`}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.a
      href={mailto}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06 }}
      whileHover="hover"
      className={`group relative grid place-items-center overflow-hidden rounded-[1.5rem] text-slate ${heights[size]}`}
    >
      {/* animated dashed border */}
      <svg aria-hidden className="absolute left-[1.5px] top-[1.5px] h-[calc(100%-3px)] w-[calc(100%-3px)] overflow-visible">
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="8 8"
          animate={{ strokeDashoffset: [0, -32] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          className="opacity-40 transition-opacity group-hover:opacity-100"
        />
      </svg>
      <motion.span
        variants={{ hover: { scale: 1.05 } }}
        className="relative flex flex-col items-center gap-2 text-center transition-colors group-hover:text-field"
      >
        <motion.span variants={{ hover: { rotate: 90 } }} className="grid size-9 place-items-center rounded-full bg-ink/5 text-xl leading-none">
          +
        </motion.span>
        <span className="px-2 text-sm font-semibold sm:text-base">Your logo here</span>
      </motion.span>
    </motion.a>
  );
}
