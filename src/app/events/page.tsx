import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { EventsSection } from "@/components/home/EventsSection";
import { FinalCTASection } from "@/components/home/FinalCTASection";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore TechBridge hackathons, technical workshops, virtual hangouts, community meetups, training programmes, and guest speaker sessions.",
};

export default function EventsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Events & Activities"
        title="Gatherings built for practical learning and collaboration."
        description="From in-person meetups and 48-hour hackathons in Benin City to pan-African virtual hangouts and technical workshops."
      />
      <EventsSection />
      <FinalCTASection />
    </>
  );
}
