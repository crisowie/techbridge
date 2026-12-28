import type { Metadata } from "next";
import React from "react";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "TechBridge Privacy Policy and data stewardship commitments.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description="How TechBridge handles enquiries, community sign-ups, and personal information responsibly."
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-slate-600 sm:px-6 lg:px-8">
          <p>
            TechBridge respects the privacy of every learner, mentor, contributor, and
            partner who interacts with our website and programmes.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Information We Collect
          </h2>
          <p>
            When you submit an enquiry through our contact form, we collect only the
            information you voluntarily provide (such as your name, email address,
            organisation, and message) solely to respond to your request.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-950">
            How We Use Information
          </h2>
          <p>
            We do not sell, rent, or trade personal data. Information is used strictly
            for organisational communication, event coordination, and partnership
            discussions.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-950">
            Updates to This Policy
          </h2>
          <p>
            As TechBridge launches formal community platforms and programme
            registrations, this policy will be updated with specific data retention and
            contact details.
          </p>
        </div>
      </section>
    </>
  );
}
