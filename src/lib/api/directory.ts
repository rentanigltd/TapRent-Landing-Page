import { publicApiGet } from "./client";
import type { ApiResult } from "@/src/types/api";
import type {
  PublicLandlord,
  ReviewsPayload,
} from "@/src/types/directory";

/**
 * GET {{apiUrl}}/landlords/:id (Public, sanitized)
 * Strictly omits financial and KYC details.
 */
export async function getPublicLandlordById(
  landlordId: string
): Promise<ApiResult<PublicLandlord>> {
  return publicApiGet<PublicLandlord>(
    `/landlords/${encodeURIComponent(landlordId)}`,
    { revalidateSeconds: 300 }
  );
}

/**
 * GET {{apiUrl}}/reviews/:target_type/:target_id (Public)
 * Supports listing, agent, service_provider, landlord.
 */
export async function getPublicReviews(
  targetType: "listing" | "agent" | "service_provider" | "landlord",
  targetId: string,
  limit = 5
): Promise<ApiResult<ReviewsPayload>> {
  return publicApiGet<ReviewsPayload>(
    `/reviews/${encodeURIComponent(targetType)}/${encodeURIComponent(targetId)}`,
    {
      params: { page: 1, limit },
      revalidateSeconds: 120,
    }
  );
}

