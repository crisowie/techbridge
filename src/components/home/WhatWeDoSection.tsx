import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { pillars } from "@/data/pillars";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function WhatWeDoSection() {
  const featuredPillars = pillars.slice(0, 2);
  const secondaryPillars = pillars.slice(2);

  return (
    <section className="bg-[#F8F9FA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                <span>What We Do</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Five interconnected pillars{" "}
                <span className="text-slate-400">driving our work.</span>
              </h2>
            </div>
            <Link
              href="/what-we-do"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-slate-900 transition-colors hover:text-blue-600"
            >
              <span>Explore all pillars in detail</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Top Row: 2 Prominent Editorial Cards */}
        <StaggerContainer className="mt-12 grid gap-6 lg:grid-cols-2">
          {featuredPillars.map((pillar) => (
            <StaggerItem key={pillar.id}>
              <Link
                href={`/what-we-do#${pillar.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 rounded-md bg-[#07111F]/85 px-2.5 py-1 font-display text-xs font-semibold text-white backdrop-blur-sm">
                    {pillar.number}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-950 transition-colors group-hover:text-blue-600">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="text-xs font-medium text-slate-500">
                      {pillar.activities.length} programme areas
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-blue-600">
                      <span>Discover more</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Row: 3 Structured Cards */}
        <StaggerContainer className="mt-6 grid gap-6 md:grid-cols-3">
          {secondaryPillars.map((pillar) => (
            <StaggerItem key={pillar.id}>
              <Link
                href={`/what-we-do#${pillar.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 rounded-md bg-[#07111F]/85 px-2.5 py-1 font-display text-xs font-semibold text-white backdrop-blur-sm">
                    {pillar.number}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950 transition-colors group-hover:text-teal-700">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 font-display text-sm font-semibold text-slate-900 group-hover:text-teal-700">
                    <span>Discover more</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
