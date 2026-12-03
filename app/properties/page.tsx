import { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND } from "@/src/lib/config/env";
import { PropertyFilters } from "@/src/components/properties/property-filters";
import { PropertyResults } from "@/src/components/properties/property-results";
import { PropertyGridSkeleton } from "@/src/components/ui/states";

export const metadata: Metadata = {
  title: "Explore Properties",
  description: `Search and filter publicly available residential, commercial, and land listings on ${BRAND.name}. No account required to browse.`,
  alternates: {
    canonical: "/properties",
  },
};

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          Public Property Explorer
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Explore available properties
        </h1>
        <p className="mt-3 text-base text-slate">
          Filter live listings by location, property type, bedrooms, and budget.
          Select any listing to inspect full details and available inspection
          slots.
        </p>
      </div>

      <div className="mt-8">
        <Suspense
          fallback={
            <div className="h-28 animate-pulse rounded-2xl border border-hairline bg-card" />
          }
        >
          <PropertyFilters />
        </Suspense>
      </div>

      <div className="mt-8">
        <Suspense fallback={<PropertyGridSkeleton count={6} />}>
          <PropertyResults searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

