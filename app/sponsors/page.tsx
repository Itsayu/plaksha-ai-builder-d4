import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { SponsorsView } from "@/components/SponsorsView";

export const metadata: Metadata = { title: "Sponsors" };

export default function SponsorsPage() {
  return (
    <>
      <PageHeader
        title="Sponsors"
        intro="The organisations making the day possible. Sponsorship slots are open, every tier puts you in the room with students building with AI."
      />
      <SponsorsView />
    </>
  );
}
