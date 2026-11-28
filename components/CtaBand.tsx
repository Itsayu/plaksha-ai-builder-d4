"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { event } from "@/lib/event";
import { MagneticButton } from "./MagneticButton";

const tones = {
  blue: { band: "bg-blue text-white", muted: "text-white/80", ghost: "text-white/10", outline: "ring-white/40 hover:bg-white/10" },
  field: { band: "bg-field text-white", muted: "text-white/80", ghost: "text-white/10", outline: "ring-white/40 hover:bg-white/10" },
  ink: { band: "bg-ink text-paper", muted: "text-paper/75", ghost: "text-paper/10", outline: "ring-paper/30 hover:bg-paper/10" },
} as const;

type Props = {
  title?: string;
  body?: React.ReactNode;
  href?: string;
  button?: string;
  /** Optional second, outlined action (e.g. "Download the deck") */
  secondary?: { href: string; label: string };
  /** Small line under the text, e.g. an email address */
  note?: React.ReactNode;
  /** The oversized words drifting behind the band */
  bigText?: string;
  tone?: keyof typeof tones;
  /** Extra content under the buttons, e.g. a contact card */
  extra?: React.ReactNode;
  /** Optional right-hand column. When set, the buttons move under the text on the left. */
  aside?: React.ReactNode;
};

// The site's closing call-to-action band. It enters as an inset, rounded panel and widens to full width
// as it scrolls up, while oversized words drift behind it. Only the top corners round, and the widening
// finishes while the band's lower edge is still below the fold, so it always meets the footer flush.
// With no props it's the "Register your team" band.
export function CtaBand({
  title = "Register your team",
  body,
  href = "/register",
  button = "Start registration",
  secondary,
  note,
  bigText = "30 January 2027",
  tone = "blue",
  extra,
  aside,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start 0.5"] });
  const { scrollYProgress: drift } = useScroll({ target: ref, offset: ["start end", "end end"] });

  const inset = useTransform(enter, [0, 1], ["1.5rem", "0rem"]);
  const radius = useTransform(enter, [0, 1], ["5rem", "0rem"]);
  const x = useTransform(drift, [0, 1], ["8%", "-28%"]);
  const t = tones[tone];
  const actions = <Actions href={href} button={button} secondary={secondary} outline={t.outline} />;

  return (
    <motion.section ref={ref} style={{ marginInline: inset }} className="relative">
      <motion.div style={{ borderTopLeftRadius: radius, borderTopRightRadius: radius }} className={`relative overflow-hidden ${t.band}`}>
        <motion.p
          aria-hidden
          style={{ x }}
          className={`pointer-events-none select-none whitespace-nowrap pt-14 font-display text-[clamp(5.5rem,20vw,18rem)] font-extrabold leading-none tracking-[-0.05em] ${t.ghost}`}
        >
          {bigText}
        </motion.p>

        <div className="page-wrap relative -mt-[clamp(2.5rem,9vw,8rem)] grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.6rem,11vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.035em]">{title}</h2>
            <p className={`mt-6 max-w-md text-lg leading-relaxed ${t.muted}`}>
              {body ?? (
                <>
                  Registration closes on {event.registrationCloses}. It takes about three minutes, and you can register solo if
                  you&apos;re still looking for teammates.
                </>
              )}
            </p>
            {note && <p className={`mt-3 break-all text-[0.95rem] ${t.muted}`}>{note}</p>}
            {aside && <div className="mt-9">{actions}</div>}
            {extra}
          </div>
          {aside ?? <div className="lg:justify-self-end">{actions}</div>}
        </div>
      </motion.div>
    </motion.section>
  );
}

function Actions({ href, button, secondary, outline }: { href: string; button: string; secondary?: Props["secondary"]; outline: string }) {
  return (
    <div className="flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center">
      <MagneticButton
        href={href}
        strength={0.4}
        className="justify-between bg-sarson py-4 pl-8 pr-4 text-lg text-dark shadow-[0_18px_40px_-14px_rgb(0_0_0/0.45)] transition-colors hover:bg-white"
      >
        {button}
      </MagneticButton>
      {secondary && (
        <a href={secondary.href} className={`rounded-full px-6 py-4 text-center font-semibold ring-1 transition-colors ${outline}`}>
          {secondary.label}
        </a>
      )}
    </div>
  );
}
