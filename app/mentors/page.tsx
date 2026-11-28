import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { People } from "@/components/People";

export const metadata: Metadata = { title: "Mentors & judges" };

export default function MentorsPage() {
  return (
    <>
      <PageHeader
        title="Mentors and judges"
        intro="People who build with AI every day, in labs, startups and public services. Hover or tap a card to see what to ask them about."
      />
      <People />
    </>
  );
}
