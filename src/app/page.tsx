import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";
import { ImpactSection } from "@/components/home/ImpactSection";
import { EventsSection } from "@/components/home/EventsSection";
import { CommunitySection } from "@/components/home/CommunitySection";
import { ResourcesSection } from "@/components/home/ResourcesSection";
import { PartnershipsSection } from "@/components/home/PartnershipsSection";
import { FinalCTASection } from "@/components/home/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhoWeAreSection />
      <WhatWeDoSection />
      <ImpactSection />
      <EventsSection />
      <CommunitySection />
      <ResourcesSection />
      <PartnershipsSection />
      <FinalCTASection />
    </>
  );
}
