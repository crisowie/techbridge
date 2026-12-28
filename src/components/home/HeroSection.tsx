"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, Compass } from "lucide-react";

const HERO_VIDEO_URL = process.env.NEXT_PUBLIC_HERO_VIDEO_URL || "";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#07111F] pt-28 pb-20 text-white lg:pt-36 lg:pb-24">
      {/* Background Photography / Optional Video with Dark Readability Overlay */}
      <div className="absolute inset-0 z-0">
        {HERO_VIDEO_URL && !videoFailed ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-collaboration.jpg"
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover object-center opacity-45"
          >
            <source src={HERO_VIDEO_URL} type="video/mp4" />
          </video>
        ) : (
          <Image
            src="/images/hero-collaboration.jpg"
            alt="African software developers and designers collaborating around laptops in an innovation hub"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
        )}
        {/* Editorial dark navy gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07111F] via-[#07111F]/85 to-[#07111F]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111F] via-transparent to-[#07111F]/60" />
        <div className="bg-arch-grid absolute inset-0 opacity-60" />
      </div>

      {/* Subtle architectural accent line */}
      {!prefersReduced && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="origin-left absolute top-24 left-0 right-0 h-px bg-gradient-to-r from-blue-500/40 via-teal-400/20 to-transparent"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-teal-300 backdrop-blur-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
            <span>Independent Nonprofit • Starting in Benin City, Nigeria</span>
          </motion.div>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Bridging People, Technology and Opportunities.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl"
          >
            Building a connected generation of African innovators through technology
            education, collaboration, community and opportunities.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="/what-we-do"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white transition-all hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <span>Explore What We Do</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/community"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white/35 hover:bg-white/10"
            >
              <span>Join Our Community</span>
              <ArrowUpRight className="h-4 w-4 text-teal-400" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Bottom Architectural Context Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-16 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 lg:mt-24"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              For Beginners &amp; Students
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              Welcoming, practical entry points into software, design, and technology.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              For Builders &amp; Engineers
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              Hackathons, peer collaboration, technical discussions, and mentorship.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span>For Partners &amp; Institutions</span>
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              Structured collaboration to expand technical capacity across Africa.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
