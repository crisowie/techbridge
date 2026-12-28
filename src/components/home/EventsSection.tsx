"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { events, eventCategories, type EventCategory } from "@/data/events";
import { Reveal } from "@/components/ui/MotionPrimitives";

type ViewFilter = "All" | "Upcoming" | "Past";

export function EventsSection() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | "All">("All");
  const [statusView, setStatusView] = useState<ViewFilter>("All");

  const filteredEvents = events.filter((event) => {
    const categoryMatch =
      selectedCategory === "All" || event.category === selectedCategory;
    const statusMatch =
      statusView === "All" ||
      (statusView === "Upcoming" && event.status === "Upcoming") ||
      (statusView === "Past" && event.status === "Past");
    return categoryMatch && statusMatch;
  });

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                <span>Events &amp; Programmes</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-950 sm:text-4xl lg:text-[2.65rem]">
                Spaces to learn,{" "}
                <span className="text-slate-400">build, and connect.</span>
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >
              <span>Explore all programmes</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Filter Controls */}
        <div className="mt-10 flex flex-col gap-4 border-b border-slate-200/80 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by event category">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "All"
                  ? "bg-[#07111F] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              All
            </button>
            {eventCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 self-start">
            {(["All", "Upcoming", "Past"] as ViewFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusView(tab)}
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                  statusView === tab
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {tab === "Past" ? "Past Archive" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid or Empty State */}
        {filteredEvents.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8F9FA] p-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              No archived sessions yet
            </p>
            <p className="mt-2 mx-auto max-w-md text-sm text-slate-600">
              Completed workshops, hackathons, and meetups will be archived here with
              recaps and materials.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.slice(0, 6).map((event) => (
              <Link
                key={event.slug}
                href={`/events/${event.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={event.image}
                    alt={event.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-md bg-[#07111F]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {event.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950 transition-colors group-hover:text-blue-600">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {event.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                      <span>{event.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
