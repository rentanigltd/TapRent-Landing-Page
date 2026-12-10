import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SEO_STATE_PAGES } from "@/src/content/landing";
import { BRAND, getSiteUrl } from "@/src/lib/config/env";
import { getPublicProperties } from "@/src/lib/api/properties";
import { buildBreadcrumbSchema } from "@/src/lib/schema";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { PropertyCard } from "@/src/components/properties/property-card";
import { ListingStateBox, PropertyGridSkeleton } from "@/src/components/ui/states";
import { ArrowRightIcon } from "@/src/components/ui/icons";

function findStateConfig(slug: string) {
  return SEO_STATE_PAGES.find(
    (item) => item.slug.toLowerCase() === slug.toLowerCase()
  );
}

export function generateStaticParams() {
  return SEO_STATE_PAGES.map((item) => ({ state: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const config = findStateConfig(state);
  if (!config) {
    return { title: "Properties by State" };
  }

  const title = `Properties for Rent & Sale in ${config.name}`;
  const description = `Explore verified apartments, houses, duplexes, commercial spaces, and land in ${config.name} (${config.popularAreas.slice(0, 4).join(", ")}) on ${BRAND.name}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/rent/${config.slug}`,
    },
    openGraph: {
      title: `${title} | ${BRAND.name}`,
      description,
      url: `${getSiteUrl()}/rent/${config.slug}`,
    },
  };
}

async function StatePropertiesList({
  apiState,
  stateName,
  slug,
}: {
  apiState: string;
  stateName: string;
  slug: string;
}) {
  const result = await getPublicProperties({
    state: apiState,
    limit: "12",
    sort_by: "newest",
    sort_order: "desc",
  });

  if (!result.ok) {
    return (
      <ListingStateBox
        title={`Unable to load ${stateName} listings right now`}
        description={result.message}
        showRetry={result.reason !== "not_configured"}
        actionHref={`/properties?state=${encodeURIComponent(apiState.toLowerCase())}`}
        actionLabel={`Search ${stateName} in Explorer`}
        tone={result.reason === "not_configured" ? "neutral" : "error"}
      />
    );
  }

  const properties = result.data.properties ?? [];
  const totalCount = result.data.pagination?.total_records ?? properties.length;

  if (properties.length === 0) {
    return (
      <ListingStateBox
        title={`No live listings in ${stateName} right now`}
        description={`Check back soon or browse all live properties across Nigeria on ${BRAND.name}.`}
        actionHref="/properties"
        actionLabel="Explore All Properties"
      />
    );
  }

  return (
    <div>
      <p className="mb-6 text-sm text-slate">
        Showing{" "}
        <span className="font-semibold text-ink">{properties.length}</span> of{" "}
        <span className="font-semibold text-ink">{totalCount}</span> live{" "}
        {totalCount === 1 ? "listing" : "listings"} in {stateName}.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href={`/properties?state=${encodeURIComponent(slug === "abuja" ? "fct" : apiState.toLowerCase())}`}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Filter All {stateName} Properties
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default async function StateRentPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const config = findStateConfig(state);
  if (!config) {
    notFound();
  }

  const siteUrl = getSiteUrl();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: `${siteUrl}/` },
          { name: "Explore Properties", url: `${siteUrl}/properties` },
          { name: config.name, url: `${siteUrl}/rent/${config.slug}` },
        ])}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2 text-silver">/</span>
        <Link href="/properties" className="hover:text-ink">
          Explore Properties
        </Link>
        <span className="mx-2 text-silver">/</span>
        <span className="text-ink">{config.name}</span>
      </nav>

      {/* Answer-First AEO Summary Header */}
      <header className="rounded-3xl border border-hairline bg-card p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          Verified Nigerian Listings
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Properties for Rent &amp; Sale in {config.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate sm:text-base">
          Browse verified apartments, houses, duplexes, short-lets, commercial spaces, and land in{" "}
          {config.name} on {BRAND.name}. Popular areas include{" "}
          {config.popularAreas.join(", ")}. Compare transparent fee breakdowns upfront and schedule
          escrow-protected property inspections directly with verified landlords and agents.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {config.popularAreas.map((area) => (
            <Link
              key={area}
              href={`/properties?search=${encodeURIComponent(area)}&state=${encodeURIComponent(config.apiState.toLowerCase())}`}
              className="rounded-full border border-hairline bg-canvas px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
            >
              {area}
            </Link>
          ))}
        </div>
      </header>

      <section className="mt-10">
        <Suspense fallback={<PropertyGridSkeleton count={6} />}>
          <StatePropertiesList
            apiState={config.apiState}
            stateName={config.name}
            slug={config.slug}
          />
        </Suspense>
      </section>

      {/* Cross-link other states */}
      <section className="mt-14 border-t border-hairline pt-8">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ash">
          Explore Other Nigerian States
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SEO_STATE_PAGES.filter((s) => s.slug !== config.slug).map((other) => (
            <Link
              key={other.slug}
              href={`/rent/${other.slug}`}
              className="rounded-full border border-hairline bg-card px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
            >
              Properties in {other.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

