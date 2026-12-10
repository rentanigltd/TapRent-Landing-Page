export interface PublicLandlord {
  id: string;
  user_id?: string;
  full_name: string;
  avatar_url?: string;
  company_name?: string;
  is_corporate?: boolean;
  verification_status?: string;
  is_email_verified?: boolean;
  is_phone_verified?: boolean;
  active_listings_count?: number;
  member_since?: string;
}

export interface PublicAgent {
  id: string;
  user_id?: string;
  full_name: string;
  avatar_url?: string;
  agency_name?: string;
  office_address?: {
    street?: string;
    city?: string;
    state?: string;
  };
  experience_years?: number;
  rating?: number;
  verification_status?: string;
  active_listings_count?: number;
  member_since?: string;
}

export interface PublicServiceProvider {
  id: string;
  user_id?: string;
  full_name: string;
  business_name?: string;
  category: string;
  sub_categories?: string[];
  years_of_experience?: number;
  certifications?: string[];
  service_radius_km?: number;
  rating?: number;
  total_reviews?: number;
}

export interface PublicJob {
  id: string;
  title: string;
  description?: string;
  category: string;
  service_type?: string;
  budget_amount?: number;
  currency?: string;
  budget_type?: string;
  status?: string;
  state?: string;
  city?: string;
  is_redacted?: boolean;
}

export interface ReviewItem {
  id: string;
  reviewer_id?: string;
  reviewer_name?: string;
  rating?: number;
  comment?: string;
  created_at?: string;
}

export interface ReviewsPayload {
  target_type: "listing" | "agent" | "service_provider" | "landlord";
  target_id: string;
  average_rating: number;
  total_reviews: number;
  star_distribution?: Record<string, number>;
  reviews: ReviewItem[] | null;
  page: number;
  page_size: number;
  total_pages: number;
}

