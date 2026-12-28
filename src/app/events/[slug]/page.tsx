import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Users, ArrowUpRight } from "lucide-react";
import { events } from "@/data/events";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.shortDescription,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="bg-white pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all events</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-[#07111F] px-3 py-1 text-xs font-semibold text-white">
            {event.category}
          </span>
          <span className="rounded-md bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 border border-teal-200">
            {event.status}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-slate-950 sm:text-5xl">
          {event.title}
        </h1>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <Image
            src={event.image}
            alt={event.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              About this format
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {event.fullDescription}
            </p>

            <h3 className="mt-8 font-display text-xl font-bold text-slate-950">
              Typical Session Structure
            </h3>
            <ul className="mt-4 space-y-3">
              {event.agendaHighlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4 text-sm text-slate-700"
                >
                  <span className="font-display text-xs font-bold text-blue-600 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 space-y-5">
              <h3 className="font-display text-lg font-bold text-slate-950">
                Event Details
              </h3>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">Date &amp; Schedule</p>
                    <p>{event.dateLabel}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">Location</p>
                    <p>{event.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-slate-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">Who Should Attend</p>
                    <p>{event.targetAudience}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-5">
                {event.registrationUrl ? (
                  <a
                    href={event.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                  >
                    <span>Register Now</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/contact?enquiry=general"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#07111F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112240]"
                  >
                    <span>Express Interest</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
