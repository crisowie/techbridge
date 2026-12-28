import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/MotionPrimitives";

export const metadata: Metadata = {
  title: "Community",
  description:
    "Join the TechBridge community. Connect with beginners, students, developers, designers, and mentors across Benin City and Africa.",
};

const joiningSteps = [
  {
    step: "01",
    title: "Choose Your Starting Point",
    description:
      "Whether you are exploring technology for the first time or bring years of production experience, identify how you want to learn or contribute.",
  },
  {
    step: "02",
    title: "Connect With the Network",
    description:
      "Join our community platform channel (once live) or express interest via our contact form to receive updates on Benin City meetups and virtual hangouts.",
  },
  {
    step: "03",
    title: "Participate & Build Together",
    description:
      "Attend workshops, join a study group, collaborate in a hackathon, or mentor someone taking their first steps.",
  },
];

const activities = [
  "Weekly & monthly virtual community hangouts",
  "In-person meetups in Benin City, Nigeria",
  "Collaborative open-source & community projects",
  "Peer code reviews and design critiques",
  "Guest talks with practitioners across Africa and globally",
  "Curated opportunity & scholarship sharing",
];

export default function CommunityPage() {
  const hasInviteUrl = Boolean(siteConfig.communityInvite.url);

  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Find your people. Build something meaningful."
        description="TechBridge is built around an inclusive community where beginners feel welcome and experienced practitioners find purposeful collaboration."
      />

      {/* Who Can Join */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                Who Can Join
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                Designed for every stage of the technology journey.
              </h2>
            </div>
          </Reveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.audiences.map((audience) => (
              <StaggerItem key={audience.title}>
                <div className="h-full rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6">
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {audience.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Activities & Photography */}
      <section className="bg-[#F8F9FA] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                  Community Life
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl">
                  What members participate in.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Our community activities are structured to encourage consistent
                  learning, practical building, and authentic professional relationships.
                </p>
                <ul className="mt-7 space-y-3">
                  {activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="relative overflow-hidden rounded-2xl border border-slate-200">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src="/images/pillar-hackathon.jpg"
                      alt="TechBridge community members collaborating on a project"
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

      {/* Joining Process */}
      <section className="bg-[#0B172A] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
                How to Get Involved
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Three steps to becoming part of TechBridge.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {joiningSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#112240]/60 p-7"
              >
                <span className="font-display text-2xl font-bold text-blue-400">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-white/15 bg-[#07111F] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Ready to join the TechBridge community?
                </h3>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Connect with builders, attend Benin City meetups and virtual
                  hangouts, and grow alongside Africa&apos;s technology community.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 shrink-0">
                {hasInviteUrl ? (
                  <a
                    href={siteConfig.communityInvite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Open Community Invite</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/contact?enquiry=general"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Register Community Interest</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
