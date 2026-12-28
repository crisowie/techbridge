import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { pillars } from "@/data/pillars";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { FinalCTASection } from "@/components/home/FinalCTASection";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "Explore TechBridge's five core pillars: Technology Education, Hackathons & Innovation, Community & Networking, Mentorship & Opportunities, and Industry Collaboration.",
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Five pillars designed for lasting technological capability."
        description="Every TechBridge initiative is anchored in one of five interconnected pillars—combining practical learning, collaborative building, community support, mentorship, and industry alignment."
      />

      {/* Quick Jump Navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-4 sm:px-6 lg:px-8">
          {pillars.map((pillar) => (
            <a
              key={pillar.id}
              href={`#${pillar.id}`}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              {pillar.number}. {pillar.title}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Pillar Sections */}
      <div className="divide-y divide-slate-200">
        {pillars.map((pillar, index) => {
          const isEven = index % 2 === 0;
          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className={`scroll-mt-24 py-20 lg:py-28 ${
                isEven ? "bg-white" : "bg-[#F8F9FA]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  <div
                    className={`lg:col-span-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}
                  >
                    <Reveal>
                      <span
                        className={`inline-block rounded-md px-3 py-1 font-display text-xs font-bold uppercase tracking-wider ${
                          pillar.accent === "blue"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-teal-50 text-teal-700"
                        }`}
                      >
                        Pillar {pillar.number}
                      </span>
                      <h2 className="mt-4 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                        {pillar.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        {pillar.description}
                      </p>

                      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Who It Serves
                        </p>
                        <p className="mt-1.5 text-sm text-slate-700">
                          {pillar.whoItServes}
                        </p>
                      </div>

                      <div className="mt-7">
                        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900">
                          Core Activities &amp; Programmes
                        </h3>
                        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                          {pillar.activities.map((activity) => (
                            <li
                              key={activity}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 ${
                                  pillar.accent === "blue"
                                    ? "text-blue-600"
                                    : "text-teal-600"
                                }`}
                                aria-hidden="true"
                              />
                              <span>{activity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8">
                        <Link
                          href={pillar.ctaHref}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#07111F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112240]"
                        >
                          <span>{pillar.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </Reveal>
                  </div>

                  <div
                    className={`lg:col-span-6 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                  >
                    <Reveal delay={0.1}>
                      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={pillar.image}
                            alt={pillar.imageAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <FinalCTASection />
    </>
  );
}
