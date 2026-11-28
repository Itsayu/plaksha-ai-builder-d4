import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FaqList } from "@/components/FaqList";
import { event } from "@/lib/event";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Questions, answered" intro={`Can't find what you need? Write to ${event.contactEmail}.`} />
      <FaqList />
    </>
  );
}
