import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/src/lib/config/env";
import { SEO_STATE_PAGES } from "@/src/content/landing";
import { getPublicProperties } from "@/src/lib/api/properties";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/properties`, changeFrequency: "hourly", priority: 0.9 },
    { url: `${siteUrl}/services`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/how-it-works`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/support`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/terms`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${siteUrl}/privacy`, changeFrequency: "monthly", priority: 0.3 },
    { url: `${siteUrl}/delete-account`, changeFrequency: "monthly", priority: 0.3 },
  ];

  const stateRoutes: MetadataRoute.Sitemap = SEO_STATE_PAGES.map((st) => ({
    url: `${siteUrl}/rent/${st.slug}`,
    changeFrequency: "daily",
    priority: 0.85,
  }));

  let listingRoutes: MetadataRoute.Sitemap = [];
  try {
    const res = await getPublicProperties({
      page: "1",
      limit: "100",
      sort_by: "newest",
      sort_order: "desc",
    });

    if (res.ok && Array.isArray(res.data?.properties)) {
      listingRoutes = res.data.properties
        .filter((item) => {
          const st = (item.status || "").toLowerCase();
          return st !== "sold" && st !== "rented";
        })
        .map((item) => {
          const images = [
            ...(item.images?.main ? [item.images.main] : []),
            ...(item.images?.gallery ?? []),
          ].filter(Boolean);

          return {
            url: `${siteUrl}/properties/${encodeURIComponent(item.id)}`,
            lastModified: item.updated_at || item.created_at || undefined,
            changeFrequency: "daily" as const,
            priority: 0.8,
            ...(images.length > 0 ? { images } : {}),
          };
        });
    }
  } catch {
    // Graceful fallback if backend is unreachable during static build
  }

  return [...staticRoutes, ...stateRoutes, ...listingRoutes];
}
