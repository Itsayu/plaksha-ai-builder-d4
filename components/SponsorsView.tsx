"use client";

import { motion } from "motion/react";
import { organiser, sponsorDeckUrl, sponsorEmail, sponsorReasons, sponsorTiers } from "@/lib/event";
import { easeOut } from "@/lib/motion";
import { LogoSlot } from "./LogoSlot";
import { CtaBand } from "./CtaBand";

const cols = { 1: "grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "grid-cols-2 lg:grid-cols-4" } as Record<number, string>;

export function SponsorsView() {
  const mailto = `mailto:${sponsorEmail}?subject=Sponsoring the AI Builders Challenge`;

  return (
    <>
      <section className="page-wrap space-y-16 pb-24">
        {sponsorTiers.map((t) => (
          <motion.div
            key={t.tier}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-ink/15 pb-4">
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em]">{t.tier}</h2>
              <p className="text-slate">{t.blurb}</p>
            </div>
            <div className={`grid gap-4 ${cols[t.slots.length] ?? "sm:grid-cols-3"}`}>
              {t.slots.map((o, i) => (
                <LogoSlot key={i} org={o} size={t.size} mailto={mailto} index={i} />
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      <section className="border-y border-ink/10 bg-surface/50">
        <div className="page-wrap py-24">
          <h2 className="max-w-2xl font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">Why sponsors come back</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {sponsorReasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 40, rotate: i === 1 ? 0 : i === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, ease: easeOut, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="rounded-[1.75rem] bg-paper p-6 sm:p-8 ring-1 ring-ink/10"
              >
                <h3 className="font-display text-2xl font-semibold">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-slate">{r.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SponsorCta mailto={mailto} />
    </>
  );
}

// Closing call to action: the site's main band (widens into place, drifting words, magnetic button,
// flush on the footer), kept short: one line, one button, and the email for anyone who'd rather copy it.
function SponsorCta({ mailto }: { mailto: string }) {
  return (
    <div className="pt-24">
      <CtaBand
        title="Sponsor the challenge"
        body={`Tell us your goals and ${organiser.name} will send the deck with tiers and pricing.`}
        href={mailto}
        button="Become a sponsor"
        secondary={sponsorDeckUrl ? { href: sponsorDeckUrl, label: "Download the deck" } : undefined}
        note={sponsorEmail}
        bigText="Partner with us"
      />
    </div>
  );
}