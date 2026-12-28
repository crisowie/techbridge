"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export type EnquiryType = "general" | "partnership" | "sponsorship" | "volunteer";

const enquiryLabels: { value: EnquiryType; label: string }[] = [
  { value: "general", label: "General Enquiry" },
  { value: "partnership", label: "Institutional & Corporate Partnership" },
  { value: "sponsorship", label: "Programme Sponsorship" },
  { value: "volunteer", label: "Mentorship & Volunteering" },
];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const paramEnquiry = searchParams.get("enquiry");
  const initialEnquiry: EnquiryType =
    paramEnquiry === "general" ||
    paramEnquiry === "partnership" ||
    paramEnquiry === "sponsorship" ||
    paramEnquiry === "volunteer"
      ? paramEnquiry
      : "general";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(initialEnquiry);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 15) {
      next.message = "Please provide a message of at least 15 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organisation: organisation.trim() || undefined,
          enquiryType,
          message: message.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(
          data.error ||
            "We could not deliver your message right now. Please try again shortly."
        );
      }

      setStatus("success");
      setName("");
      setEmail("");
      setOrganisation("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "We could not deliver your message right now. Please try again shortly."
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm sm:p-10"
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
        <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
        <span>Send Us a Note</span>
      </div>
      <h2 className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
        Tell us how you&apos;d like to connect.
      </h2>
      <p className="mt-2 text-sm text-slate-500">
        Every enquiry is routed directly to the appropriate TechBridge team.
      </p>

      <div className="mt-8 space-y-5">
        {/* 2x2 Upper Grid (Otax-inspired) */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="Adaeze Okafor"
              aria-invalid={Boolean(errors.name)}
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
                errors.name
                  ? "border-red-400 bg-red-50/40 focus:border-red-500"
                  : "border-slate-200 bg-slate-50/70 focus:border-blue-600"
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              placeholder="you@organisation.com"
              aria-invalid={Boolean(errors.email)}
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
                errors.email
                  ? "border-red-400 bg-red-50/40 focus:border-red-500"
                  : "border-slate-200 bg-slate-50/70 focus:border-blue-600"
              }`}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-org"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600"
            >
              Organisation <span className="font-normal text-slate-400">(Optional)</span>
            </label>
            <input
              id="contact-org"
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder="Company, university, or hub"
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-type"
              className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600"
            >
              Enquiry Focus
            </label>
            <select
              id="enquiry-type"
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-medium text-slate-900 transition-colors focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15"
            >
              {enquiryLabels.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-600"
          >
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors({ ...errors, message: undefined });
            }}
            placeholder="Share your goals, partnership proposal, or how you would like to participate in TechBridge..."
            aria-invalid={Boolean(errors.message)}
            className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/15 ${
              errors.message
                ? "border-red-400 bg-red-50/40 focus:border-red-500"
                : "border-slate-200 bg-slate-50/70 focus:border-blue-600"
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        {/* Status Feedback */}
        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Message delivered</p>
              <p className="mt-1 text-teal-800">
                Thank you for reaching out to TechBridge. Our team has received your
                enquiry and will respond shortly.
              </p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Unable to send message</p>
              <p className="mt-1 text-red-800">{errorMessage}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            Your details are used solely to respond to your enquiry.
          </p>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send message</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
