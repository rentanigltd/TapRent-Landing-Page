import { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND } from "@/src/lib/config/env";
import { PropertyDetailView } from "@/src/components/properties/property-detail-view";

export const metadata: Metadata = {
  title: "Property Details",
  description: `Inspect property photos, location, fee breakdown, and upcoming inspection availability on ${BRAND.name}.`,
};

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] max-h-[420px] w-full animate-pulse rounded-2xl bg-muted" />
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="h-8 w-2/3 animate-pulse rounded bg-muted" />
              <div className="h-4 w-1/3 animate-pulse rounded bg-muted" />
              <div className="h-40 w-full animate-pulse rounded-2xl bg-muted" />
            </div>
            <div className="h-64 animate-pulse rounded-2xl bg-muted lg:col-span-4" />
          </div>
        </div>
      }
    >
      <PropertyDetailView params={params} />
    </Suspense>
  );
}

