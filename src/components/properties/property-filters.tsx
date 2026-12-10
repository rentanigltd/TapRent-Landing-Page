"use client";

import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LISTING_TYPE_OPTIONS, NIGERIAN_STATES } from "@/src/content/landing";
import { SearchIcon } from "@/src/components/ui/icons";

export function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [listingType, setListingType] = useState(
    searchParams.get("listing_type") ?? ""
  );
  const [state, setState] = useState(searchParams.get("state") ?? "");
  const [bedrooms, setBedrooms] = useState(searchParams.get("bedrooms") ?? "");
  const [minPrice, setMinPrice] = useState(searchParams.get("min_price") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("max_price") ?? "");
  const [sortBy, setSortBy] = useState(searchParams.get("sort_by") ?? "newest");
  const [showAdvanced, setShowAdvanced] = useState(
    () =>
      searchParams.get("filters") === "open" ||
      Boolean(
        searchParams.get("bedrooms") ||
          searchParams.get("min_price") ||
          searchParams.get("max_price")
      )
  );

  const hasActiveFilters = Boolean(
    search || listingType || state || bedrooms || minPrice || maxPrice
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (listingType) params.set("listing_type", listingType);
    if (state) params.set("state", state);
    if (bedrooms) params.set("bedrooms", bedrooms);
    if (minPrice.trim()) params.set("min_price", minPrice.trim());
    if (maxPrice.trim()) params.set("max_price", maxPrice.trim());
    if (sortBy && sortBy !== "newest") params.set("sort_by", sortBy);

    const qs = params.toString();
    router.push(qs ? `/properties?${qs}` : "/properties");
  }

  function handleReset() {
    setSearch("");
    setListingType("");
    setState("");
    setBedrooms("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("newest");
    router.push("/properties");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Filter property listings"
      className="rounded-2xl border border-hairline bg-card p-4 sm:p-5"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <label
            htmlFor="filter-search"
            className="mb-1 block text-xs font-medium text-slate"
          >
            Keyword or area
          </label>
          <input
            id="filter-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="e.g. Lekki, Wuse, duplex"
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3.5 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
          />
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="filter-type"
            className="mb-1 block text-xs font-medium text-slate"
          >
            Property type
          </label>
          <select
            id="filter-type"
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-card focus:outline-none"
          >
            {LISTING_TYPE_OPTIONS.map((opt) => (
              <option key={opt.value || "all"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label
            htmlFor="filter-state"
            className="mb-1 block text-xs font-medium text-slate"
          >
            State
          </label>
          <select
            id="filter-state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-card focus:outline-none"
          >
            <option value="">All states</option>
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
            Apply
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3">
        <button
          type="button"
          onClick={() => setShowAdvanced((prev) => !prev)}
          aria-expanded={showAdvanced}
          className="inline-flex min-h-[38px] items-center gap-2 rounded-xl border border-brand/30 bg-brand-pale px-4 py-1.5 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          <span>{showAdvanced ? "Hide More Filters" : "More Filters"}</span>
          <span className="text-[11px] opacity-80">
            (Budget, Bedrooms, Sort)
          </span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate hover:text-ink"
          >
            Clear all filters
          </button>
        )}
      </div>

      {showAdvanced && (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="filter-min-price"
              className="mb-1 block text-xs font-medium text-slate"
            >
              Min price (NGN)
            </label>
            <input
              id="filter-min-price"
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="e.g. 1000000"
              className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="filter-max-price"
              className="mb-1 block text-xs font-medium text-slate"
            >
              Max price (NGN)
            </label>
            <input
              id="filter-max-price"
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="e.g. 15000000"
              className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="filter-bedrooms"
              className="mb-1 block text-xs font-medium text-slate"
            >
              Bedrooms
            </label>
            <select
              id="filter-bedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-card focus:outline-none"
            >
              <option value="">Any</option>
              <option value="1">1+</option>
              <option value="2">2+</option>
              <option value="3">3+</option>
              <option value="4">4+</option>
              <option value="5">5+</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-sort"
              className="mb-1 block text-xs font-medium text-slate"
            >
              Sort by
            </label>
            <select
              id="filter-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3 text-sm text-ink focus:border-brand focus:bg-card focus:outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="price">Price</option>
              <option value="listing_date">Listing date</option>
            </select>
          </div>
        </div>
      )}
    </form>
  );
}

