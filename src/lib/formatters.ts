import type {
  PropertyAddress,
  PropertyDetailsMap,
  PropertyListing,
} from "@/src/types/property";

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

const PLACEHOLDER_LOCATION_VALUES = new Set([
  "city",
  "main street",
  "n/a",
  "none",
  "unknown",
  "null",
  "undefined",
]);

function isCleanLocationPart(part?: string): part is string {
  if (!part) return false;
  const trimmed = part.trim();
  if (!trimmed) return false;
  return !PLACEHOLDER_LOCATION_VALUES.has(trimmed.toLowerCase());
}

export function formatLocation(address?: PropertyAddress): string {
  if (!address) return "Location not specified";
  const parts = [address.area, address.city, address.state].filter(
    isCleanLocationPart
  );

  const unique: string[] = [];
  for (const part of parts) {
    if (!unique.some((existing) => existing.toLowerCase() === part.toLowerCase())) {
      unique.push(part);
    }
  }
  return unique.length > 0 ? unique.join(", ") : "Location not specified";
}

function formatSubtypeLabel(raw?: unknown): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return trimmed
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function getPropertyTitle(property: PropertyListing): string {
  if (property.title?.trim()) return property.title.trim();

  const subtypeLabel =
    formatSubtypeLabel(property.details?.house_type) ||
    formatSubtypeLabel(property.details?.apartment_type) ||
    formatSubtypeLabel(property.details?.commercial_type) ||
    formatSubtypeLabel(property.details?.office_type) ||
    formatSubtypeLabel(property.details?.warehouse_type) ||
    formatSubtypeLabel(property.details?.custom_category);

  const typeLabel = subtypeLabel || formatListingType(property.listing_type);
  const beds = property.details?.bedrooms;
  const area = isCleanLocationPart(property.address?.area)
    ? property.address?.area?.trim()
    : isCleanLocationPart(property.address?.city)
      ? property.address?.city?.trim()
      : isCleanLocationPart(property.address?.state)
        ? property.address?.state?.trim()
        : undefined;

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

export function getInitials(name?: string): string {
  if (!name?.trim()) return "TR";
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function formatAmenityLabel(raw: string): string {
  return raw
    .trim()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ")
    .replace(/\bPop\b/g, "POP")
    .replace(/\bHvac\b/g, "HVAC")
    .replace(/\bCctv\b/g, "CCTV")
    .replace(/\bBq\b/g, "BQ")
    .replace(/\bAc\b/g, "AC")
    .replace(/\bWifi\b/g, "Wi-Fi")
    .replace(/\b24 7\b/g, "24/7");
}

function collectRawAmenities(
  raw: unknown,
  add: (label: string) => void
): void {
  if (!raw) return;
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === "string" && item.trim()) {
        add(formatAmenityLabel(item));
      } else if (item && typeof item === "object") {
        collectRawAmenities(item, add);
      }
    }
    return;
  }
  if (typeof raw === "object") {
    for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
      if (value === true || value === "true" || value === 1) {
        add(formatAmenityLabel(key));
      } else if (Array.isArray(value)) {
        collectRawAmenities(value, add);
      } else if (
        typeof value === "string" &&
        value.trim() &&
        value.toLowerCase() !== "false" &&
        value.toLowerCase() !== "none" &&
        value !== "0"
      ) {
        add(formatAmenityLabel(value));
      } else if (value && typeof value === "object") {
        collectRawAmenities(value, add);
      }
    }
  }
}

export function extractAmenitiesList(
  input: PropertyListing | PropertyListing["amenities"]
): string[] {
  if (!input) return [];

  const result: string[] = [];
  const seen = new Set<string>();
  const add = (label: string) => {
    const clean = label.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(clean);
    }
  };

  // Support legacy direct-amenities input
  if (
    Array.isArray(input) ||
    typeof input !== "object" ||
    !("listing_type" in input)
  ) {
    collectRawAmenities(input, add);
    return result;
  }

  const property = input as PropertyListing;
  const details: PropertyDetailsMap =
    property.details || property.specifications || {};

  // 1. Raw amenities on property or details
  collectRawAmenities(property.amenities, add);
  collectRawAmenities(details.amenities, add);

  // 2. Feature arrays in details
  const featureArrays = [
    details.interior_features,
    details.exterior_features,
    details.security_features,
    details.fire_safety_equipment,
    details.potential_uses,
    details.permitted_uses,
  ];
  for (const arr of featureArrays) {
    collectRawAmenities(arr, add);
  }

  // 3. Structured boolean & enum specs
  if (details.is_serviced || property.is_serviced) {
    add("Serviced Property");
  }

  const furnishedVal = details.furnished || property.furnished;
  if (
    typeof furnishedVal === "string" &&
    furnishedVal.trim() &&
    furnishedVal.toLowerCase() !== "unfurnished" &&
    furnishedVal.toLowerCase() !== "none"
  ) {
    add(formatAmenityLabel(furnishedVal));
  } else if (details.is_furnished || property.is_furnished) {
    add("Furnished");
  }

  if (
    details.has_parking ||
    (typeof details.parking_spaces === "number" && details.parking_spaces > 0)
  ) {
    add(
      typeof details.parking_spaces === "number" && details.parking_spaces > 0
        ? `${details.parking_spaces} Parking ${details.parking_spaces === 1 ? "Space" : "Spaces"}`
        : "Parking Space"
    );
  }

  if (details.is_fenced || property.is_fenced) add("Fenced & Gated");
  if (details.has_security || property.has_security) add("24/7 Security");
  if (details.has_swimming_pool || property.has_swimming_pool) add("Swimming Pool");
  if (details.has_elevator || property.has_elevator) add("Elevator Access");
  if (details.has_balcony) add("Balcony");
  if (details.has_bq) add("Boys Quarters (BQ)");
  if (details.has_main_road_frontage) add("Main Road Frontage");

  if (details.water_source && details.water_source.toLowerCase() !== "none") {
    add(formatAmenityLabel(details.water_source));
  }
  if (details.power_backup && details.power_backup.toLowerCase() !== "none") {
    add(formatAmenityLabel(details.power_backup));
  } else if (property.powerSupply && property.powerSupply.toLowerCase() !== "none") {
    add(`Power: ${formatAmenityLabel(property.powerSupply)}`);
  }
  if (details.compound_type && details.compound_type.toLowerCase() !== "none") {
    add(`${formatAmenityLabel(details.compound_type)} Compound`);
  }
  if (details.cooling_system && details.cooling_system.toLowerCase() !== "none") {
    add(formatAmenityLabel(details.cooling_system));
  }
  if (
    details.internet_infrastructure &&
    details.internet_infrastructure.toLowerCase() !== "none"
  ) {
    add(formatAmenityLabel(details.internet_infrastructure));
  }
  if (details.road_access && details.road_access.toLowerCase() !== "none") {
    add(`Access: ${formatAmenityLabel(details.road_access)}`);
  }
  if (details.drainage_system && details.drainage_system.toLowerCase() !== "none") {
    add(formatAmenityLabel(details.drainage_system));
  }

  return result;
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

