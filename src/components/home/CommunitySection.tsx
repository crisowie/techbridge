import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal, ImageReveal } from "@/components/ui/MotionPrimitives";

const communityBenefits = [
  "Learn from peers and structured technical sessions",
  "Collaborate on real-world software and design projects",
  "Share knowledge, questions, and lessons openly",
  "Meet experienced industry professionals and mentors",
  "Participate in local meetups, hangouts, and hackathons",
  "Discover scholarships, internships, and career pathways",
];

export function CommunitySection() {
  const hasInviteUrl = Boolean(siteConfig.communityInvite.url);

  return (
    <section className="relative overflow-hidden bg-[#07111F] py-20 text-white lg:py-28">
      <div className="bg-arch-grid absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ImageReveal>
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#112240]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/pillar-community.jpg"
                    alt="African developers, designers, and tech enthusiasts networking at a community gathering"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </ImageReveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden="true" />
                <span>Community</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
                Find your people.{" "}
                <span className="text-slate-400">Build something meaningful.</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Lasting growth in technology rarely happens in isolation. TechBridge is
                building a welcoming community where beginners, students, and experienced
                builders support each other&apos;s progress.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {communityBenefits.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                {hasInviteUrl ? (
                  <a
                    href={siteConfig.communityInvite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Join TechBridge</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/community"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Join TechBridge</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}

                <Link
                  href="/community"
                  className="text-sm font-semibold text-slate-300 transition-colors hover:text-white"
                >
                  How community membership works &rarr;
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
