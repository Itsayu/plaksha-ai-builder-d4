"use client";

import { motion } from "motion/react";
import { communityPartners, partnerAsks, partnerGets, sponsorEmail, organiser } from "@/lib/event";
import { easeOut } from "@/lib/motion";
import { LogoSlot } from "./LogoSlot";
import { CtaBand } from "./CtaBand";

export function CommunityView() {
  const mailto = `mailto:${sponsorEmail}?subject=Community partnership for the AI Builders Challenge`;

  return (
    <>
      <section className="page-wrap pb-24">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {communityPartners.map((o, i) => (
            <LogoSlot key={i} org={o} size="lg" mailto={mailto} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-surface/50">
        <div className="page-wrap grid gap-16 py-24 md:grid-cols-2">
          {[
            { title: "What partners do", items: partnerAsks, mark: "bg-field" },
            { title: "What partners get", items: partnerGets, mark: "bg-sarson" },
          ].map((col, c) => (
            <div key={col.title}>
              <h2 className="font-display text-4xl font-bold tracking-[-0.03em]">{col.title}</h2>
              <ul className="mt-8">
                {col.items.map((it, i) => (
                  <motion.li
                    key={it.title}
                    initial={{ opacity: 0, x: c === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.6, ease: easeOut, delay: i * 0.1 }}
                    className="flex gap-4 border-t border-ink/15 py-5 last:border-b"
                  >
                    <motion.span
                      aria-hidden
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 + i * 0.1 }}
                      className={`mt-1.5 size-3 shrink-0 rounded-full ${col.mark}`}
                    />
                    <span>
                      <span className="block font-display text-xl font-semibold">{it.title}</span>
                      <span className="mt-1 block text-slate">{it.detail}</span>
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Closing call to action: the site's main band (widens into place, drifting words, magnetic button,
          flush on the footer), kept short like the sponsors page. */}
      <div className="pt-24">
        <CtaBand
          title="Run a club or community?"
          body={`Partnering is free. Tell us about your group and ${organiser.name} will get back to you.`}
          href={mailto}
          button="Become a partner"
          note={sponsorEmail}
          bigText="Build together"
        />
      </div>
    </>
  );
}