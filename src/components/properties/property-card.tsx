import Link from "next/link";
import {
  formatCurrency,
  formatListingStatus,
  formatListingType,
  formatLocation,
  getInitials,
  getPropertyTitle,
} from "@/src/lib/formatters";
import type { PropertyListing } from "@/src/types/property";
import { ArrowRightIcon, MapPinIcon } from "@/src/components/ui/icons";
import { PropertyCardCarousel } from "./property-card-carousel";

interface PropertyCardProps {
  property: PropertyListing;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const title = getPropertyTitle(property);
  const location = formatLocation(property.address);
  const price = formatCurrency(property.price, property.currency);
  const statusLabel = formatListingStatus(property.status);
  const typeLabel = formatListingType(property.listing_type);

  const images = [
    ...(property.images?.main?.trim() ? [property.images.main.trim()] : []),
    ...(property.images?.gallery ?? []).map((u) => u?.trim()).filter(Boolean),
  ].filter((url, idx, arr) => arr.indexOf(url) === idx);

  const hostName =
    property.agent_contact?.name?.trim() ||
    property.owner?.full_name?.trim() ||
    "";
  const hostAvatar =
    property.agent_contact?.avatar_url?.trim() ||
    property.owner?.avatar_url?.trim() ||
    "";

  const attributes: string[] = [];
  if (typeof property.details?.bedrooms === "number" && property.details.bedrooms > 0) {
    attributes.push(`${property.details.bedrooms} Bed`);
  }
  if (typeof property.details?.bathrooms === "number" && property.details.bathrooms > 0) {
    attributes.push(`${property.details.bathrooms} Bath`);
  }
  if (typeof property.details?.land_size_sqm === "number" && property.details.land_size_sqm > 0) {
    attributes.push(`${property.details.land_size_sqm} sqm`);
  }
  if (typeof property.details?.floor_area_sqm === "number" && property.details.floor_area_sqm > 0) {
    attributes.push(`${property.details.floor_area_sqm} sqm`);
  }
  if (property.details?.is_serviced) {
    attributes.push("Serviced");
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-hairline bg-card transition-all duration-200 hover:border-brand/40 hover:shadow-md">
      <Link
        href={`/properties/${encodeURIComponent(property.id)}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-subtle"
      >
        <PropertyCardCarousel
          images={images}
          alt={title}
          fallbackLabel={typeLabel}
        />

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-card/95 px-2.5 py-1 text-xs font-medium text-ink shadow-xs backdrop-blur-xs">
            {statusLabel}
          </span>
          {property.is_sponsored && (
            <span className="rounded-full bg-accent-pale px-2.5 py-1 text-xs font-medium text-accent-dark shadow-xs">
              Featured
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-lg font-semibold tracking-tight text-brand">
            {price}
          </p>
          <span className="text-xs font-medium text-ash">{typeLabel}</span>
        </div>

        <h3 className="mt-2 line-clamp-1 text-base font-semibold text-ink">
          <Link
            href={`/properties/${encodeURIComponent(property.id)}`}
            className="transition-colors hover:text-brand"
          >
            {title}
          </Link>
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate">
          <MapPinIcon className="h-4 w-4 shrink-0 text-ash" />
          <span className="line-clamp-1">{location}</span>
        </p>

        {attributes.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-hairline pt-3.5">
            {attributes.slice(0, 4).map((attr) => (
              <span
                key={attr}
                className="rounded-lg bg-subtle px-2.5 py-1 text-xs font-medium text-slate"
              >
                {attr}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          {hostName ? (
            <div className="flex min-w-0 items-center gap-2">
              {hostAvatar ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={hostAvatar}
                  alt={hostName}
                  className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-hairline"
                />
              ) : (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-pale text-[11px] font-semibold text-brand">
                  {getInitials(hostName)}
                </span>
              )}
              <span className="truncate text-xs font-medium capitalize text-slate">
                {hostName}
              </span>
            </div>
          ) : (
            <span />
          )}

          <Link
            href={`/properties/${encodeURIComponent(property.id)}`}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
          >
            View details
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
