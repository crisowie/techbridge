import React from "react";
import { impactFocusAreas, continentalRoadmap } from "@/data/impact";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function ImpactSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B172A] py-20 text-white lg:py-28">
      <div className="bg-arch-grid absolute inset-0 opacity-50" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden="true" />
              <span>Our Mandate &amp; Impact</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Focused on lasting{" "}
              <span className="text-slate-400">ecosystem capacity.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              TechBridge is structured around measurable, long-term outcomes—equipping
              individuals with practical skills while strengthening the institutions and
              communities around them.
            </p>
          </div>
        </Reveal>

        {/* Qualitative Impact Focus Areas */}
        <StaggerContainer className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {impactFocusAreas.map((area, index) => (
            <StaggerItem key={area.title}>
              <div className="h-full rounded-2xl border border-white/10 bg-[#112240]/50 p-6 backdrop-blur-sm transition-colors hover:border-blue-400/40">
                <span className="font-display text-xs font-bold text-blue-400">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {area.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Continental Expansion Strip */}
        <Reveal delay={0.15} className="mt-14 border-t border-white/10 pt-10">
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
              Continental Trajectory
            </h3>
            <span className="text-xs text-slate-400">
              Starting locally in Benin City, built to scale across Africa.
            </span>
          </div>
          <div className="grid divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-[#07111F]/70 md:grid-cols-3 md:divide-x md:divide-y-0">
            {continentalRoadmap.map((item) => (
              <div key={item.stage} className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-bold text-blue-400">
                    STAGE {item.stage}
                  </span>
                  <span className="text-xs font-medium text-teal-300">{item.scope}</span>
                </div>
                <h4 className="mt-3 font-display text-lg font-bold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
