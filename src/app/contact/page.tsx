import type { Metadata } from "next";
import React, { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, ArrowUpRight, Handshake, Sparkles, HeartHandshake } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFAQ } from "@/components/contact/ContactFAQ";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with TechBridge for general enquiries, institutional partnerships, sponsorships, and volunteer or mentorship opportunities.",
};

export default function ContactPage() {
  return (
    <>
      {/* Otax-inspired Architectural Grid Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white pt-32 pb-16 lg:pt-40 lg:pb-20">
        <div className="bg-arch-grid-light absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
            <span>Get in Touch</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Let&apos;s start a conversation{" "}
            <span className="text-slate-400">
              that moves the ecosystem forward.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Whether you are taking your first step into technology, volunteering as a
            mentor, or exploring an institutional partnership, our team is ready to
            connect.
          </p>
        </div>
      </section>

      {/* Asymmetric 1.2fr / 1fr Conversion Grid */}
      <section className="bg-[#F8F9FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Primary Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-sm text-slate-500">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Right Column: Stacked Executive Utility Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* Card 1: Partnership & Sponsorship Desk */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-600" aria-hidden="true" />
                  <span>Collaboration Tracks</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-slate-950">
                  Dedicated enquiry pathways
                </h2>
                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Handshake className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-slate-950">
                        Institutional &amp; Corporate Partnerships
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        Universities, technology companies, and hubs co-creating
                        programmes.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-slate-950">
                        Programme Sponsorships
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        Funding workshops, hackathons, venue access, and scholarships.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-800">
                      <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-slate-950">
                        Mentorship &amp; Volunteering
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        Engineers, designers, and speakers guiding emerging talent.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Direct Channels & Location */}
              <div className="rounded-2xl border border-slate-200/90 bg-white p-7">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Founding Hub
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-slate-950">
                        {siteConfig.location.city}, {siteConfig.location.state},{" "}
                        {siteConfig.location.country}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {siteConfig.location.regionAmbition}
                      </p>
                    </div>
                  </div>

                  {siteConfig.contact.generalEmail && (
                    <div className="flex items-start gap-3.5 border-t border-slate-100 pt-5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                          Direct Email
                        </p>
                        <a
                          href={`mailto:${siteConfig.contact.generalEmail}`}
                          className="mt-1 block font-display text-base font-bold text-slate-950 hover:text-blue-600 break-all"
                        >
                          {siteConfig.contact.generalEmail}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Card 3: Community Pathway */}
              <div className="relative overflow-hidden rounded-2xl bg-[#07111F] p-7 text-white">
                <div className="bg-arch-grid absolute inset-0 opacity-60" />
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-400">
                    For Individuals
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    Looking to join as a learner or builder?
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Explore our community activities, upcoming workshops, and how to get
                    involved in Benin City or virtually.
                  </p>
                  <Link
                    href="/community"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 transition-colors hover:text-blue-300"
                  >
                    <span>Explore TechBridge Community</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactFAQ />
    </>
  );
}
