import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Timeline } from "@/components/Timeline";
import { CtaBand } from "@/components/CtaBand";
import { event } from "@/lib/event";

export const metadata: Metadata = { title: "Schedule" };

export default function SchedulePage() {
  return (
    <>
      <PageHeader title="How the day runs" intro={`${event.dateLabel}, on campus at ${event.venue}. Doors open at 08:30.`} />
      <Timeline />
      <CtaBand />
    </>
  );
}
