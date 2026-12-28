import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal, ImageReveal } from "@/components/ui/MotionPrimitives";
import { siteConfig } from "@/data/site";

export function WhoWeAreSection() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                <span>Who We Are</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Technology creates possibilities.{" "}
                <span className="text-slate-400">People make them happen.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                <p>
                  TechBridge is an independent, mission-driven nonprofit African
                  technology organisation starting in Benin City, Nigeria, with a
                  long-term commitment to expanding across the continent.
                </p>
                <p>
                  We exist to build an environment where people can learn relevant
                  technological skills, collaborate on meaningful problems, and connect
                  with the wider technology industry—whether they are writing their first
                  line of code or leading engineering teams.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950">
                    Our Mission
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {siteConfig.mission}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950">
                    Our Vision
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {siteConfig.vision}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
                >
                  <span>Read our story and values</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Editorial Photography */}
          <div className="lg:col-span-6">
            <ImageReveal>
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/pillar-education.jpg"
                    alt="Instructor guiding young African students around laptops during a practical workshop"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-slate-200 bg-[#07111F] p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                    Inclusive by Design
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Zero technical experience is never a barrier to entry—and experienced
                    professionals find purposeful ways to contribute, mentor, and build.
                  </p>
                </div>
              </div>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
