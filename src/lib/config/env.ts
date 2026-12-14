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

export const SOCIAL_LINKS = [
  {
    id: "x",
    name: "X",
    handle: "@TapRent_Officia",
    href: "https://x.com/TapRent_Officia",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "TapRent",
    href: "https://www.facebook.com/share/18ueFsbS29/?mibextid=qi2Omg",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@taprent_official",
    href: "https://www.instagram.com/taprent_official?dmpr=YXZhdHdscG56cDRu",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@taprent_official",
    href: "https://www.tiktok.com/@taprent_official?_r=1&_t=ZS-9C5kue8KYAo",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@TapRent_official",
    href: "https://youtube.com/@taprent_official?si=tg3OVfkmLS0_jTvF",
  },
] as const;

export function getAppStoreEnvUrls(): {
  iosUrl: string;
  androidUrl: string;
} {
  return {
    iosUrl:
      process.env.NEXT_PUBLIC_IOS_APP_URL?.trim() ||
      "https://apps.apple.com/app/taprent",
    androidUrl:
      process.env.NEXT_PUBLIC_ANDROID_APP_URL?.trim() ||
      "https://play.google.com/store/apps/details?id=com.taprent.mobileapp",
  };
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

