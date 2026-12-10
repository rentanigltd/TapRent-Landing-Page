import Link from "next/link";
import { getPublicProperties } from "@/src/lib/api/properties";
import { PropertyCard } from "@/src/components/properties/property-card";
import { ListingStateBox } from "@/src/components/ui/states";
import { ArrowRightIcon } from "@/src/components/ui/icons";

export async function FeaturedPropertiesGrid() {
  const result = await getPublicProperties({
    page: "1",
    limit: "6",
    sort_by: "newest",
    sort_order: "desc",
  });

  if (!result.ok) {
    return (
      <ListingStateBox
        title={
          result.reason === "not_configured"
            ? "Live property feed ready for connection"
            : "Unable to load live listings right now"
        }
        description={result.message}
        showRetry={result.reason !== "not_configured"}
        actionHref="/properties"
        actionLabel="Open Property Explorer"
        tone={result.reason === "not_configured" ? "neutral" : "error"}
      />
    );
  }

  const listings = result.data?.properties ?? [];

  if (listings.length === 0) {
    return (
      <ListingStateBox
        title="No public property listings are available yet"
        description="As soon as landlords and agents publish listings, they will appear here automatically."
        actionHref="/properties"
        actionLabel="Check Property Explorer"
      />
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {listings.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/properties"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-brand bg-brand-pale px-8 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white sm:w-auto"
        >
          View More Properties
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

