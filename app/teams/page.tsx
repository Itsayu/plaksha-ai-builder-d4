import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { TeamsView } from "@/components/TeamsView";

export const metadata: Metadata = { title: "Teams" };

export default function TeamsPage() {
  return (
    <>
      <PageHeader
        title="Meet the teams"
        intro="Who's building what. Filter by theme, or show only teams that are still looking for teammates."
      />
      <TeamsView />
    </>
  );
}
