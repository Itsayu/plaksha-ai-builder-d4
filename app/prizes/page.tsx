import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { PrizesView } from "@/components/PrizesView";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = { title: "Prizes" };

export default function PrizesPage() {
  return (
    <>
      <PageHeader title="Prizes" intro="Awards in every theme, plus special prizes for first-timers, open models and the crowd favourite. Amounts will be announced before registration closes." />
      <PrizesView />
      <CtaBand />
    </>
  );
}
