import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { resources } from "@/data/resources";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function ResourcesSection() {
  return (
    <section className="bg-[#F8F9FA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                <span>Opportunities &amp; Resources</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Open knowledge{" "}
                <span className="text-slate-400">and curated pathways.</span>
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Structured learning guides, technical articles, scholarships, and
                early-career opportunities curated for our community.
              </p>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              <span>Browse resource library</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <StaggerContainer className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.slice(0, 6).map((item) => (
            <StaggerItem key={item.id}>
              <Link
                href={`/resources?category=${encodeURIComponent(item.category)}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      {item.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {item.formatLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-950 transition-colors group-hover:text-blue-600">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                  <span>{item.audienceTag}</span>
                  <span className="text-blue-600 group-hover:underline">Explore &rarr;</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
