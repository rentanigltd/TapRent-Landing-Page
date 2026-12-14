"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LISTING_TYPE_OPTIONS, NIGERIAN_STATES } from "@/src/content/landing";
import { SearchIcon } from "@/src/components/ui/icons";

export function HeroSearchForm() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [listingType, setListingType] = useState("");
  const [state, setState] = useState("");

  function buildParams() {
    const params = new URLSearchParams();
    const raw = search.trim();
    if (raw) {
      let remaining = raw;
      const bedMatch = remaining.match(/\b(\d+)\s*(?:bed(?:room)?s?|br\b)\b/i);
      if (bedMatch) {
        params.set("bedrooms", bedMatch[1]);
        remaining = remaining.replace(/\b(\d+)\s*(?:bed(?:room)?s?|br\b)\b/i, " ").trim();
      } else if (/\bself[\s-]*(?:contain(?:ed)?|con)\b/i.test(remaining)) {
        params.set("bedrooms", "1");
        if (!listingType) params.set("listing_type", "apartment");
      }
      if (remaining) {
        params.set("search", remaining);
      }
    }
    if (listingType) params.set("listing_type", listingType);
    if (state) params.set("state", state);
    return params;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const qs = buildParams().toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  function handleOpenMoreFilters() {
    const params = buildParams();
    params.set("filters", "open");
    router.push(`/properties?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search available properties"
      className="rounded-2xl border border-hairline bg-card p-3 shadow-sm sm:p-4"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <label
            htmlFor="hero-search-keyword"
            className="mb-1 block text-xs font-medium text-slate"
          >
            Location or keyword
          </label>
          <input
            id="hero-search-keyword"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. Lekki Phase 1, 2 bedroom, office"
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3.5 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
          />
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="hero-listing-type"
            className="mb-1 block text-xs font-medium text-slate"
          >
            Property type
          </label>
          <select
            id="hero-listing-type"
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-card focus:outline-none"
          >
            {LISTING_TYPE_OPTIONS.map((option) => (
              <option key={option.value || "all"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="hero-state"
            className="mb-1 block text-xs font-medium text-slate"
          >
            State
          </label>
          <select
            id="hero-state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-card focus:outline-none"
          >
            <option value="">Any state</option>
            {NIGERIAN_STATES.map((item) => (
              <option key={item} value={item.toLowerCase()}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end lg:col-span-2">
          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            <SearchIcon className="h-4 w-4" />
            Search
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3">
        <p className="text-xs text-slate">
          Searching across all 36 Nigerian states &amp; FCT
        </p>
        <button
          type="button"
          onClick={handleOpenMoreFilters}
          className="inline-flex items-center gap-1.5 rounded-lg border border-brand/25 bg-brand-pale px-3 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          More Filters (Budget, Bedrooms &amp; Sort) →
        </button>
      </div>
    </form>
  );
}

