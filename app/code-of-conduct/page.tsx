import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ConductView } from "@/components/ConductView";

export const metadata: Metadata = { title: "Code of conduct" };

export default function ConductPage() {
  return (
    <>
      <PageHeader
        title="Code of conduct"
        intro="Everyone should be able to do their best work here. These rules apply to all participants, mentors, judges, sponsors and staff."
      />
      <ConductView />
    </>
  );
}
