import type { PropertyAddress, PropertyListing } from "@/src/types/property";

export function formatCurrency(
  amount: number | undefined | null,
  currency = "NGN"
): string {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    return "Price on request";
  }

  try {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: currency || "NGN",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString("en-NG")}`;
  }
}

export function formatListingType(type: string | undefined): string {
  if (!type) return "Property";
  const labels: Record<string, string> = {
    apartment: "Apartment",
    house: "House",
    duplex: "Duplex",
    land: "Land",
    office: "Office Space",
    commercial: "Commercial",
    warehouse: "Warehouse",
    rent: "For Rent",
    sale: "For Sale",
  };
  return (
    labels[type.toLowerCase()] ??
    type
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase())
  );
}

export function formatListingStatus(status: string | undefined): string {
  if (!status) return "Available";
  const labels: Record<string, string> = {
    for_rent: "For Rent",
    for_sale: "For Sale",
    available: "Available",
    short_let: "Short Let",
    rented: "Rented",
    sold: "Sold",
  };
  return (
    labels[status.toLowerCase()] ??
    status
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase())
  );
}

export function formatLocation(address?: PropertyAddress): string {
  if (!address) return "Location not specified";
  const parts = [address.area, address.city, address.state]
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part));

  const unique: string[] = [];
  for (const part of parts) {
    if (!unique.some((existing) => existing.toLowerCase() === part.toLowerCase())) {
      unique.push(part);
    }
  }
  return unique.length > 0 ? unique.join(", ") : "Location not specified";
}

export function getPropertyTitle(property: PropertyListing): string {
  if (property.title?.trim()) return property.title.trim();

  const typeLabel = formatListingType(property.listing_type);
  const beds = property.details?.bedrooms;
  const area = property.address?.area || property.address?.city;

  if (typeof beds === "number" && beds > 0) {
    return area
      ? `${beds}-Bedroom ${typeLabel} in ${area}`
      : `${beds}-Bedroom ${typeLabel}`;
  }

  if (
    property.listing_type?.toLowerCase() === "land" &&
    typeof property.details?.land_size_sqm === "number"
  ) {
    return area
      ? `${property.details.land_size_sqm} sqm Land in ${area}`
      : `${property.details.land_size_sqm} sqm Land`;
  }

  return area ? `${typeLabel} in ${area}` : typeLabel;
}

export function extractAmenitiesList(
  amenities: PropertyListing["amenities"]
): string[] {
  if (!amenities) return [];
  if (Array.isArray(amenities)) {
    return amenities.filter(
      (item): item is string => typeof item === "string" && item.trim().length > 0
    );
  }
  return Object.entries(amenities)
    .filter(([, value]) => Boolean(value))
    .map(([key]) =>
      key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
    );
}

export function formatShortDate(dateString?: string): string {
  if (!dateString) return "";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

