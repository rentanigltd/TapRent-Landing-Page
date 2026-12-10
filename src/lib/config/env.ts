export const BRAND = {
  name: "TapRent",
  legalEntity: "TapRent Nig Ltd",
  tagline: "Find Your Place. Make It TapRent.",
  description:
    "A connected real-estate platform bringing together properties, tenants, landlords, agents, and trusted property service providers in one place.",
} as const;

export function getApiBaseUrl(): string | null {
  const raw =
    process.env.BACKEND_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, "");
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "https://www.usetaprent.com";
  return raw.replace(/\/+$/, "");
}

export function getAppUrl(path = ""): string | null {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (!raw) return null;
  const base = raw.replace(/\/+$/, "");
  if (!path) return base;
  return `${base}/${path.replace(/^\/+/, "")}`;
}

export function getSupportContact(): {
  email: string;
  phone: string | null;
} {
  return {
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "support@usetaprent.com",
    phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || null,
  };
}

