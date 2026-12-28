"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { BookOpen, Search, ArrowRight } from "lucide-react";
import {
  resources,
  resourceCategories,
  type ResourceCategory,
} from "@/data/resources";

export function ResourcesBrowser() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const validInitial =
    initialCategory &&
    resourceCategories.includes(initialCategory as ResourceCategory)
      ? (initialCategory as ResourceCategory)
      : "All";

  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory | "All">(
    validInitial
  );
  const [query, setQuery] = useState("");

  const filtered = resources.filter((item) => {
    const matchesCat =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      !query.trim() ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.summary.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter resources by category">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "All"
                  ? "bg-[#07111F] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              All Resources
            </button>
            {resourceCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-950"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search resources..."
              aria-label="Search resources"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8F9FA] p-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-900">
              No matching resources found
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your search query or selecting another category.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8F9FA] p-6 transition-colors hover:border-blue-200 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      <BookOpen className="h-3 w-3" aria-hidden="true" />
                      {item.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {item.formatLabel}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-bold text-slate-950">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs">
                  <span className="font-medium text-slate-500">
                    {item.audienceTag}
                  </span>
                  <Link
                    href="/contact?enquiry=general"
                    className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline"
                  >
                    <span>Request access</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
