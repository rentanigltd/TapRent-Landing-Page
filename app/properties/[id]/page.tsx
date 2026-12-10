import { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND, getSiteUrl } from "@/src/lib/config/env";
import { getPublicPropertyById } from "@/src/lib/api/properties";
import {
  formatCurrency,
  formatListingStatus,
  formatLocation,
  getPropertyTitle,
} from "@/src/lib/formatters";
import { PropertyDetailView } from "@/src/components/properties/property-detail-view";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const result = await getPublicPropertyById(id);

  if (!result.ok) {
    return {
      title: "Property Details",
      description: `Inspect property photos, location, fee breakdown, and upcoming inspection availability on ${BRAND.name}.`,
    };
  }

  const property = result.data;
  const baseTitle = getPropertyTitle(property);
  const statusLabel = formatListingStatus(property.status);
  const location = formatLocation(property.address);
  const price = formatCurrency(property.price, property.currency);
  const normalizedStatus = (property.status || "").toLowerCase();
  const isUnavailable =
    normalizedStatus === "sold" || normalizedStatus === "rented";

  const seoTitle = `${baseTitle} ${statusLabel} in ${location} – ${price}`;
  const seoDescription = property.property_description
    ? property.property_description.replace(/\s+/g, " ").trim().slice(0, 160)
    : `${baseTitle} (${statusLabel}) located in ${location} for ${price}. Inspect photos, fee breakdown, and book a verified inspection on ${BRAND.name}.`;

  const ogImage = property.images?.main?.trim() || "/images/hero-residence-dark.jpg";
  const canonicalPath = `/properties/${encodeURIComponent(property.id)}`;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: canonicalPath,
    },
    ...(isUnavailable
      ? { robots: { index: false, follow: true } }
      : {}),
    openGraph: {
      type: "website",
      url: `${getSiteUrl()}${canonicalPath}`,
      title: `${seoTitle} | ${BRAND.name}`,
      description: seoDescription,
      images: [{ url: ogImage, alt: baseTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${seoTitle} | ${BRAND.name}`,
      description: seoDescription,
      images: [ogImage],
    },
  };
}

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
