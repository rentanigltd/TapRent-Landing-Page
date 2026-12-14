import {
  BRAND,
  SOCIAL_LINKS,
  getSiteUrl,
  getSupportContact,
} from "@/src/lib/config/env";
import {
  formatListingStatus,
  formatLocation,
  getPropertyTitle,
} from "@/src/lib/formatters";
import type { FaqItem } from "@/src/content/faq";
import type { PropertyDetail } from "@/src/types/property";

export function buildOrganizationSchema() {
  const siteUrl = getSiteUrl();
  const { email, phone } = getSupportContact();

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    legalName: BRAND.legalEntity,
    url: siteUrl,
    logo: `${siteUrl}/brand/app-logo.jpg`,
    description: BRAND.description,
    sameAs: SOCIAL_LINKS.map((item) => item.href),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email,
      ...(phone ? { telephone: phone } : {}),
      areaServed: "NG",
      availableLanguage: ["English"],
    },
  };
}

export function buildWebsiteSchema() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/properties?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildListingSchema(property: PropertyDetail) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/properties/${encodeURIComponent(property.id)}`;
  const title = getPropertyTitle(property);
  const location = formatLocation(property.address);
  const images = [
    ...(property.images?.main ? [property.images.main] : []),
    ...(property.images?.gallery ?? []),
  ].filter(Boolean);

  const normalizedStatus = (property.status || "").toLowerCase();
  const isUnavailable =
    normalizedStatus === "sold" || normalizedStatus === "rented";

  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: title,
    url,
    description:
      property.property_description?.slice(0, 300) ||
      `${title} (${formatListingStatus(property.status)}) in ${location} on ${BRAND.name}.`,
    ...(images.length > 0 ? { image: images } : {}),
    ...(property.created_at ? { datePosted: property.created_at } : {}),
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: property.currency || "NGN",
      availability: isUnavailable
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      url,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: property.address?.street || undefined,
      addressLocality:
        property.address?.area || property.address?.city || undefined,
      addressRegion: property.address?.state || undefined,
      addressCountry: "NG",
    },
  };
}

