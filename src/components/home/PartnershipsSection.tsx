import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { partnershipCategories } from "@/data/partnerships";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export function PartnershipsSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
                <span>Partnerships</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Building together{" "}
                <span className="text-slate-400">creates greater impact.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We welcome conversations with technology companies, universities,
                innovation hubs, nonprofits, and sponsors who want to invest in practical
                technical education and African talent.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact?enquiry=partnership"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#07111F] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#112240]"
                >
                  <span>Partner With TechBridge</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <StaggerContainer className="grid gap-4 sm:grid-cols-2">
              {partnershipCategories.map((category) => (
                <StaggerItem key={category.id}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 transition-colors hover:border-blue-200 hover:bg-white">
                    <h3 className="font-display text-lg font-bold text-slate-950">
                      {category.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {category.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
