import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CommunityView } from "@/components/CommunityView";

export const metadata: Metadata = { title: "Community partners" };

export default function CommunityPage() {
  return (
    <>
      <PageHeader
        title="Community partners"
        intro="The clubs, developer groups and communities helping us reach builders across the region."
      />
      <CommunityView />
    </>
  );
}
