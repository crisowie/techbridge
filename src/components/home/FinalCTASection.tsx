import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-[#0B172A] py-20 text-white lg:py-28">
      <div className="bg-arch-grid absolute inset-0 opacity-60" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
            Get Involved
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
            The future of technology is built together.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Whether you&apos;re starting your journey, sharing your experience or looking
            to make an impact, there&apos;s a place for you at TechBridge.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/community"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-blue-500 sm:w-auto"
            >
              <span>Join the Community</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/10 sm:w-auto"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
