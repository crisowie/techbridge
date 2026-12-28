import type { Metadata } from "next";
import React, { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ResourcesBrowser } from "@/components/resources/ResourcesBrowser";
import { FinalCTASection } from "@/components/home/FinalCTASection";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Explore TechBridge's growing library of learning materials, beginner guides, technical articles, opportunities, and announcements.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Resources & Opportunities"
        title="Open knowledge to accelerate your growth."
        description="A structured foundation for articles, practical learning materials, beginner guides, curated opportunities, and organisational announcements."
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">
            Loading resources...
          </div>
        }
      >
        <ResourcesBrowser />
      </Suspense>
      <FinalCTASection />
    </>
  );
}
