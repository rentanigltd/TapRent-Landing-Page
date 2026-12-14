import type { PaginationMeta } from "./api";

export interface PropertyAddress {
  street?: string;
  area?: string;
  city?: string;
  lga?: string;
  state?: string;
  country?: string;
}

export interface PropertyLocation {
  latitude?: number;
  longitude?: number;
  estate_name?: string;
  neighborhood?: string;
  landmark?: string;
}

export interface PropertyImages {
  main?: string;
  gallery?: string[];
}

export interface PropertyAgentContact {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  license_number?: string;
  avatar_url?: string;
}

export interface PropertyLegalDisclosures {
  title_type?: string;
  title_status?: string;
  c_of_o_number?: string;
  [key: string]: string | boolean | number | undefined;
}

export interface PropertyDetailsMap {
  property_id?: string;
  bedrooms?: number;
  bathrooms?: number;
  toilets?: number;
  living_rooms?: number;
  parking_spaces?: number;
  has_parking?: boolean;
  is_serviced?: boolean;
  is_furnished?: boolean;
  furnished?: string;
  is_fenced?: boolean;
  has_security?: boolean;
  has_bq?: boolean;
  has_swimming_pool?: boolean;
  has_elevator?: boolean;
  has_balcony?: boolean;
  water_source?: string;
  power_backup?: string;
  compound_type?: string;
  cooling_system?: string;
  internet_infrastructure?: string;
  road_access?: string;
  drainage_system?: string;
  amenities?: Record<string, unknown> | string[];
  interior_features?: string[];
  exterior_features?: string[];
  security_features?: string[];
  fire_safety_equipment?: string[];
  potential_uses?: string[];
  permitted_uses?: string[];
  land_size_sqm?: number;
  plots_count?: number;
  topography?: string;
  zoning?: string;
  floor_area_sqm?: number;
  commercial_type?: string;
  has_main_road_frontage?: boolean;
  [key: string]: unknown;
}

export interface PropertyListing {
  id: string;
  owner_id?: string;
  listing_id?: string;
  title?: string;
  listing_type: string;
  status: string;
  price: number;
  currency?: string;
  address?: PropertyAddress;
  location?: PropertyLocation;
  listing_date?: string;
  agent_contact?: PropertyAgentContact;
  images?: PropertyImages;
  amenities?: Record<string, unknown> | string[];
  nearby_places?: Record<string, unknown>;
  legal_disclosures?: PropertyLegalDisclosures;
  property_description?: string;
  is_sponsored?: boolean;
  is_serviced?: boolean;
  is_furnished?: boolean;
  furnished?: string;
  is_fenced?: boolean;
  has_security?: boolean;
  has_swimming_pool?: boolean;
  has_elevator?: boolean;
  powerSupply?: string;
  created_at?: string;
  updated_at?: string;
  details?: PropertyDetailsMap;
  specifications?: PropertyDetailsMap;
  owner?: {
    id?: string;
    full_name?: string;
    avatar_url?: string;
    role?: string;
  };
}

export interface PropertyDetail extends PropertyListing {
  inspection_fee?: number;
  pricing_model?: string;
  caution_fee?: number;
  caution_deposit?: number;
  service_charge?: number;
  legal_fee?: number;
  legal_fee_percent?: number;
  agency_fee?: number;
  agency_fee_percent?: number;
  utility_cost?: number;
  utility_levy_cost?: number;
  total_package_price?: number;
  price_breakdown?: Record<string, number>;
  other_specifications?: { custom_category?: string; [key: string]: unknown };
}

export interface PropertiesListPayload {
  properties: PropertyListing[];
  pagination?: PaginationMeta;
}

export interface PropertySearchParams {
  search?: string;
  listing_type?: string;
  state?: string;
  city?: string;
  lga?: string;
  area?: string;
  min_price?: string;
  max_price?: string;
  bedrooms?: string;
  bathrooms?: string;
  is_serviced?: string;
  has_bq?: string;
  has_swimming_pool?: string;
  sort_by?: string;
  sort_order?: "asc" | "desc";
  page?: string;
  limit?: string;
  owner_id?: string;
}

export interface InspectionSlot {
  id: string;
  property_id: string;
  slot_date: string;
  start_time: string;
  end_time: string;
  status: string;
}

export interface InspectionAvailabilityPayload {
  property_id: string;
  date?: string;
  total_slots: number;
  available_slots: number;
  slots: InspectionSlot[];
}

