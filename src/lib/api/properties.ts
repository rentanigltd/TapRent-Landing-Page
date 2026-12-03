import { publicApiGet } from "./client";
import type { ApiResult } from "@/src/types/api";
import type {
  InspectionAvailabilityPayload,
  PropertiesListPayload,
  PropertyDetail,
  PropertyListing,
  PropertySearchParams,
} from "@/src/types/property";

/**
 * GET {{apiUrl}}/properties (Public)
 * Paginated public property listings with search & filters.
 */
export async function getPublicProperties(
  params: PropertySearchParams = {}
): Promise<ApiResult<PropertiesListPayload>> {
  return publicApiGet<PropertiesListPayload>("/properties", {
    params: {
      search: params.search,
      listing_type: params.listing_type,
      state: params.state,
      city: params.city,
      lga: params.lga,
      area: params.area,
      min_price: params.min_price,
      max_price: params.max_price,
      bedrooms: params.bedrooms,
      bathrooms: params.bathrooms,
      is_serviced: params.is_serviced,
      has_bq: params.has_bq,
      has_swimming_pool: params.has_swimming_pool,
      sort_by: params.sort_by,
      sort_order: params.sort_order,
      page: params.page ?? "1",
      limit: params.limit ?? "12",
      owner_id: params.owner_id,
    },
    revalidateSeconds: 60,
  });
}

/**
 * GET {{apiUrl}}/properties/sponsored (Public)
 * Dedicated sponsored listings endpoint; returns empty array when none are active.
 */
export async function getSponsoredProperties(params?: {
  state?: string;
  listing_type?: string;
}): Promise<ApiResult<PropertyListing[]>> {
  return publicApiGet<PropertyListing[]>("/properties/sponsored", {
    params,
    revalidateSeconds: 120,
  });
}

/**
 * GET {{apiUrl}}/properties/:id (Public)
 * Full public property detail including fee breakdown and disclosures.
 */
export async function getPublicPropertyById(
  id: string
): Promise<ApiResult<PropertyDetail>> {
  return publicApiGet<PropertyDetail>(`/properties/${encodeURIComponent(id)}`, {
    revalidateSeconds: 60,
  });
}

/**
 * GET {{apiUrl}}/properties/:property_id/inspection-availability (Public / optional auth)
 * Upcoming active inspection slots from today onwards.
 */
export async function getPropertyInspectionAvailability(
  propertyId: string,
  limit = 10
): Promise<ApiResult<InspectionAvailabilityPayload>> {
  return publicApiGet<InspectionAvailabilityPayload>(
    `/properties/${encodeURIComponent(propertyId)}/inspection-availability`,
    {
      params: { limit },
      revalidateSeconds: 60,
    }
  );
}

