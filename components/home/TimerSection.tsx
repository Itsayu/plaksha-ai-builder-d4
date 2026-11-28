"use client";

import { motion } from "motion/react";
import { event } from "@/lib/event";
import { easeOut } from "@/lib/motion";
import { TimerCard } from "../TimerCard";

// Google Calendar link built from the event config: 08:30 check-in to 20:30 IST (start minus 30 min, 12 h long).
function calendarLink() {
  const start = new Date(new Date(event.startsAt).getTime() - 30 * 60_000);
  const end = new Date(start.getTime() + 12 * 3_600_000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${fmt(start)}/${fmt(end)}`,
    location: event.venue,
    details: event.tagline,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Small countdown section directly under the hero.
export function TimerSection() {
  return (
    <section aria-label="Countdown" className="pb-16 pt-2 sm:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: easeOut }}
        className="page-wrap"
      >
        <TimerCard to={event.startsAt} dateLabel={`${event.dateLabel}, 09:00 IST`} place={event.venue} calendarHref={calendarLink()} />
      </motion.div>
    </section>
  );
}
