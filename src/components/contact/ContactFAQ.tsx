"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "Do I need prior coding experience to join TechBridge?",
    answer:
      "No. TechBridge is intentionally designed to welcome complete beginners alongside experienced engineers. Our introductory workshops and guides start from first principles without assuming prior technical background.",
  },
  {
    question: "How can experienced developers, designers, or founders contribute?",
    answer:
      "Experienced practitioners can mentor emerging builders, facilitate technical workshops, speak at Industry Conversations, or collaborate on community-led projects. Select 'Mentorship & Volunteering' in the form above to connect with us.",
  },
  {
    question: "How do universities, companies, and sponsors partner with TechBridge?",
    answer:
      "We collaborate with institutions on campus workshops, hackathon challenges, programme sponsorships, and mentorship pipelines. Choose 'Institutional & Corporate Partnership' or 'Programme Sponsorship' to start a conversation.",
  },
  {
    question: "Where does TechBridge operate?",
    answer:
      "TechBridge is starting in Benin City, Edo State, Nigeria, with virtual programmes open to participants across Africa and a long-term mandate to expand into multiple African cities.",
  },
];

export function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-slate-200/80 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
              <span>Frequently Asked</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-4xl">
              Answers{" "}
              <span className="text-slate-400">before you reach out.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Everything you need to know about joining, mentoring, or partnering with
              TechBridge.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 lg:col-span-8">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-base font-semibold text-slate-950 sm:text-lg">
                      {faq.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-blue-600 transition-colors hover:bg-blue-50">
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-10 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
