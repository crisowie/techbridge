import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { siteConfig } from "@/data/site";
import { teamMembers, openLeadershipRoles } from "@/data/team";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";
import { FinalCTASection } from "@/components/home/FinalCTASection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TechBridge's story, mission, vision, core values, and our commitment to building an inclusive technology ecosystem starting in Benin City, Nigeria.",
};

const journeyStages = [
  {
    phase: "Phase 01 — Foundation",
    location: "Benin City, Nigeria",
    title: "Local Community & Practical Education",
    description:
      "Establishing welcoming meetups, beginner-friendly technical workshops, and foundational learning initiatives in Benin City.",
  },
  {
    phase: "Phase 02 — Momentum",
    location: "Nigeria & Virtual",
    title: "Hackathons, Mentorship & University Links",
    description:
      "Launching collaborative innovation challenges, structured mentor matching, and partnerships with local educational institutions.",
  },
  {
    phase: "Phase 03 — Continental Reach",
    location: "Across Africa",
    title: "Pan-African Network & Industry Pathways",
    description:
      "Expanding chapters, shared open-source projects, and international industry collaborations across African technology hubs.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About TechBridge"
        title="Building pathways into technology—together."
        description="TechBridge is an independent, mission-driven nonprofit African technology organisation starting in Benin City, Nigeria, with the ambition to connect and strengthen technology communities across Africa."
      />

      {/* Our Story & Why TechBridge Exists */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                  Our Story &amp; Purpose
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                  Why TechBridge exists.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
                  <p>
                    Talent and curiosity exist everywhere, yet access to structured
                    technical education, collaborative environments, and industry networks
                    remains uneven. Many aspiring technologists struggle to move from
                    isolated self-study to practical, real-world building.
                  </p>
                  <p>
                    Starting in Benin City, Nigeria, TechBridge was conceived to bridge
                    that gap—bringing beginners, students, experienced engineers, and
                    forward-looking institutions into a shared ecosystem built on
                    openness, practical skill development, and mutual growth.
                  </p>
                  <p>
                    We are equally intentional about serving both ends of the spectrum:
                    someone with zero technical background should feel welcomed and
                    supported, while seasoned practitioners find meaningful ways to
                    collaborate, mentor, and shape local innovation.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/pillar-community.jpg"
                      alt="Developers and designers collaborating at a TechBridge community gathering"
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

      {/* Mission & Vision */}
      <section className="bg-[#F8F9FA] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
                <span className="inline-block rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Our Mission
                </span>
                <p className="mt-5 font-display text-xl font-semibold leading-relaxed text-slate-950 sm:text-2xl">
                  {siteConfig.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-slate-200 bg-[#07111F] p-8 text-white sm:p-10">
                <span className="inline-block rounded-md bg-teal-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-300">
                  Our Vision
                </span>
                <p className="mt-5 font-display text-xl font-semibold leading-relaxed text-white sm:text-2xl">
                  {siteConfig.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Our Values
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                Principles that guide how we build and serve.
              </h2>
            </div>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.values.map((value, idx) => (
              <StaggerItem key={value.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-7">
                  <span className="font-display text-xs font-bold text-teal-600">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-950">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Organisational Journey */}
      <section className="bg-[#0B172A] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
                Organisational Journey
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                From Benin City to communities across Africa.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                We are building deliberately—proving our model locally before scaling our
                programmes across regions.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {journeyStages.map((stage) => (
              <div
                key={stage.phase}
                className="rounded-2xl border border-white/10 bg-[#112240]/60 p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {stage.phase}
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-teal-300">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{stage.location}</span>
                </p>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data-Driven Team Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                  People &amp; Stewardship
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                  Team &amp; Leadership
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Our team directory is data-driven and will be populated with verified
                  organisational stewards, facilitators, and advisors.
                </p>
              </div>
              <Link
                href="/contact?enquiry=volunteer"
                className="inline-flex items-center gap-2 font-display text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>Volunteer or contribute</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          {teamMembers.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6"
                >
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-blue-600">{member.role}</p>
                  <p className="mt-3 text-sm text-slate-600">{member.bio}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-slate-200 bg-[#F8F9FA] p-8">
              <div className="flex items-start gap-3">
                <Users className="mt-1 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    Building Our Founding Stewardship Team
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                    Verified team profiles and biographies will be published here as roles
                    are formalised. If you are an educator, engineer, or community builder
                    interested in contributing, explore our open volunteer focus areas:
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {openLeadershipRoles.map((item) => (
                  <div
                    key={item.role}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <h4 className="font-display text-base font-bold text-slate-950">
                      {item.role}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}
