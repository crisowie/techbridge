import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "TechBridge website terms of use and community standards.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Terms of Use"
        description="Guidelines for using the TechBridge website, educational resources, and community spaces."
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
          <p>
            By accessing the TechBridge website, you agree to use its content and
            resources lawfully and respectfully.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Educational Purpose
          </h2>
          <p>
            Resources, guides, and event descriptions published on this site are
            provided for educational and informational purposes. Sample programme formats
            do not constitute confirmed event schedules unless explicitly marked as
            upcoming with confirmed dates.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Community Conduct
          </h2>
          <p>
            TechBridge is committed to maintaining a welcoming, respectful, and
            harassment-free environment across all physical and virtual spaces.
          </p>
        </div>
      </section>
    </>
  );
}
