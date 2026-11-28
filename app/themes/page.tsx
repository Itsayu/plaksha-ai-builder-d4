import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { StackedThemes } from "@/components/StackedThemes";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Themes" };

export default function ThemesPage() {
  return (
    <>
      <PageHeader
        title="Choose what you want to build"
        intro="Every project is entered under one theme and judged against others in it. The ideas are starting points, not a brief, the best entries usually surprise us."
      />
      <StackedThemes />
      <CtaBand />
    </>
  );
}
