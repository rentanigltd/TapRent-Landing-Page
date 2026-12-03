import Link from "next/link";
import { getPublicProperties } from "@/src/lib/api/properties";
import type { PropertySearchParams } from "@/src/types/property";
import { PropertyCard } from "./property-card";
import { ListingStateBox } from "@/src/components/ui/states";

type RawSearchParams = Promise<Record<string, string | string[] | undefined>>;

function pickFirst(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function buildPageHref(
  params: PropertySearchParams,
  targetPage: number
): string {
  const qs = new URLSearchParams();
  for (const [key, val] of Object.entries(params)) {
    if (val && key !== "page" && key !== "limit") {
      qs.set(key, val);
    }
  }
  qs.set("page", String(targetPage));
  return `/properties?${qs.toString()}`;
}

export async function PropertyResults({
  searchParams,
}: {
  searchParams: RawSearchParams;
}) {
  const resolved = await searchParams;
  const query: PropertySearchParams = {
    search: pickFirst(resolved.search),
    listing_type: pickFirst(resolved.listing_type),
    state: pickFirst(resolved.state),
    city: pickFirst(resolved.city),
    min_price: pickFirst(resolved.min_price),
    max_price: pickFirst(resolved.max_price),
    bedrooms: pickFirst(resolved.bedrooms),
    sort_by: pickFirst(resolved.sort_by) ?? "newest",
    sort_order: pickFirst(resolved.sort_order) === "asc" ? "asc" : "desc",
    page: pickFirst(resolved.page) ?? "1",
    limit: "12",
  };

  const result = await getPublicProperties(query);

  if (!result.ok) {
    return (
      <ListingStateBox
        title={
          result.reason === "not_configured"
            ? "Property listings API is not configured yet"
            : "Could not load property listings"
        }
        description={result.message}
        showRetry={result.reason !== "not_configured"}
        tone={result.reason === "not_configured" ? "neutral" : "error"}
      />
    );
  }

  const properties = result.data?.properties ?? [];
  const pagination = result.data?.pagination;
  const currentPage = Math.max(1, Number(query.page) || 1);
  const totalPages = pagination?.total_pages ?? 1;

  if (properties.length === 0) {
    return (
      <ListingStateBox
        title="No matching properties found"
        description="Try broadening your location, adjusting your budget range, or clearing some filters to see more available listings."
        actionHref="/properties"
        actionLabel="Reset all filters"
      />
    );
  }

  return (
    <div>
      <div className="mb-5 flex items-center justify-between text-sm text-slate">
        <p>
          Showing <span className="font-semibold text-ink">{properties.length}</span>{" "}
          {properties.length === 1 ? "property" : "properties"}
          {typeof pagination?.total === "number"
            ? ` of ${pagination.total}`
            : ""}
        </p>
        {totalPages > 1 && (
          <p>
            Page {currentPage} of {totalPages}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Listings pagination"
          className="mt-10 flex items-center justify-center gap-3"
        >
          {currentPage > 1 ? (
            <Link
              href={buildPageHref(query, currentPage - 1)}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-input-border bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Previous
            </Link>
          ) : (
            <span className="inline-flex min-h-[44px] cursor-not-allowed items-center rounded-xl border border-hairline bg-subtle px-4 py-2 text-sm font-medium text-silver">
              Previous
            </span>
          )}

          <span className="px-2 text-sm font-medium text-slate">
            Page {currentPage} of {totalPages}
          </span>

          {currentPage < totalPages ? (
            <Link
              href={buildPageHref(query, currentPage + 1)}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-input-border bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Next
            </Link>
          ) : (
            <span className="inline-flex min-h-[44px] cursor-not-allowed items-center rounded-xl border border-hairline bg-subtle px-4 py-2 text-sm font-medium text-silver">
              Next
            </span>
          )}
        </nav>
      )}
    </div>
  );
}

