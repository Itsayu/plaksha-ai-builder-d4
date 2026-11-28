// "use client";

// import Link from "next/link";
// import { motion } from "motion/react";
// import { themes } from "@/lib/event";
// import { easeOut, toneClasses } from "@/lib/motion";
// import { TiltCard } from "../TiltCard";
// import { ThemeGlyph } from "../ThemeGlyph";

// export function ThemeCards() {
//   return (
//     <section className="border-t border-ink/10">
//       <div className="page-wrap py-20 sm:py-24">
//         <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
//           <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">The three themes</h2>
//           <Link href="/themes" className="font-semibold underline decoration-mist decoration-2 underline-offset-[6px] hover:decoration-field">
//             Full theme briefs
//           </Link>
//         </div>

//         <div className="grid gap-5 md:grid-cols-3">
//           {themes.map((t, i) => {
//             const tone = toneClasses[t.tone];
//             return (
//               <motion.div
//                 key={t.slug}
//                 initial={{ opacity: 0, y: 50, rotate: i === 1 ? 0 : i === 0 ? -3 : 3 }}
//                 whileInView={{ opacity: 1, y: 0, rotate: 0 }}
//                 viewport={{ once: true, margin: "-80px" }}
//                 transition={{ duration: 0.8, ease: easeOut, delay: i * 0.1 }}
//               >
//                 <TiltCard className="h-full rounded-[1.75rem]">
//                 <Link
//                   href={`/themes/${t.slug}`}
//                   className={`flex h-full min-h-[22rem] flex-col justify-between gap-8 rounded-[1.75rem] p-8 ${tone.panel}`}
//                 >
//                   <ThemeGlyph slug={t.slug} className="size-20" />
//                   <div>
//                   <h3 className="font-display text-[1.9rem] font-bold leading-[1.05] tracking-[-0.025em]">{t.title}</h3>
//                     <p className={`mt-4 leading-relaxed ${tone.muted}`}>{t.summary}</p>
//                     <span className="mt-6 inline-flex items-center gap-2 font-semibold">
//                       Read the brief
//                       <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
//                         <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
//                       </svg>
//                     </span>
//                   </div>
//                 </Link>
//                 </TiltCard>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { themes } from "@/lib/event";
import { easeOut, toneClasses } from "@/lib/motion";
import { TiltCard } from "../TiltCard";
import { ThemeGlyph } from "../ThemeGlyph";
import { useDesktopPointer } from "@/lib/useDesktopPointer";

export function ThemeCards() {
  // The slight entrance rotation only on desktop; on phones the cards rise straight so they stay aligned.
  const desktop = useDesktopPointer();
  return (
    <section className="page-wrap py-20 sm:py-32">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-2xl font-display text-4xl font-bold leading-[0.95] tracking-[-0.035em] sm:text-6xl">
          Three themes. Pick yours.
        </h2>
        <Link href="/themes" className="font-semibold underline decoration-mist decoration-2 underline-offset-[6px] hover:decoration-field">
          Compare all themes
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {themes.map((t, i) => {
          const tone = toneClasses[t.tone];
          return (
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, y: desktop ? 60 : 32, rotate: desktop ? (i === 1 ? 0 : i === 0 ? -3 : 3) : 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: easeOut, delay: i * 0.12 }}
            >
              <TiltCard className="h-full rounded-[2rem]">
                <Link
                  href={`/themes/${t.slug}`}
                  className={`flex h-full min-h-[20rem] flex-col justify-between gap-8 rounded-[2rem] p-6 sm:min-h-[26rem] sm:p-8 ${tone.panel}`}
                >
                  <ThemeGlyph slug={t.slug} className="size-16 sm:size-24" />
                  <div>
                    <h3 className="font-display text-[1.7rem] font-bold sm:text-3xl leading-[1.02] tracking-[-0.025em]">{t.title}</h3>
                    <p className={`mt-4 leading-relaxed ${tone.muted}`}>{t.summary}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                      Read the brief
                      <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden>
                        <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
