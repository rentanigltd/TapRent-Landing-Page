import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPropertyInspectionAvailability,
  getPublicProperties,
  getPublicPropertyById,
} from "@/src/lib/api/properties";
import {
  getPublicLandlordById,
  getPublicReviews,
} from "@/src/lib/api/directory";
import { getAppUrl, getSiteUrl } from "@/src/lib/config/env";
import {
  extractAmenitiesList,
  formatCurrency,
  formatListingStatus,
  formatListingType,
  formatLocation,
  formatShortDate,
  getInitials,
  getPropertyTitle,
} from "@/src/lib/formatters";
import { buildBreadcrumbSchema, buildListingSchema } from "@/src/lib/schema";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { ListingStateBox } from "@/src/components/ui/states";
import {
  CalendarIcon,
  CheckCircleIcon,
  MapPinIcon,
} from "@/src/components/ui/icons";
import { PropertyCard } from "./property-card";
import { PropertyGalleryLightbox } from "./property-gallery-lightbox";

export async function PropertyDetailView({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const propertyResult = await getPublicPropertyById(id);

  if (!propertyResult.ok) {
    if (propertyResult.reason === "not_found") {
      notFound();
    }
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <ListingStateBox
          title="Unable to load property details"
          description={propertyResult.message}
          showRetry={propertyResult.reason !== "not_configured"}
          actionHref="/properties"
          actionLabel="Back to Explore Properties"
          tone={propertyResult.reason === "not_configured" ? "neutral" : "error"}
        />
      </div>
    );
  }

  const property = propertyResult.data;
  const [availabilityRes, reviewsRes, landlordRes, relatedRes] =
    await Promise.all([
      getPropertyInspectionAvailability(property.id, 6),
      getPublicReviews("listing", property.id, 3),
      property.owner_id
        ? getPublicLandlordById(property.owner_id)
        : Promise.resolve(null),
      getPublicProperties({
        state: property.address?.state || undefined,
        listing_type: property.listing_type || undefined,
        limit: "4",
        sort_by: "newest",
        sort_order: "desc",
      }),
    ]);

  let relatedProperties = (
    relatedRes.ok ? relatedRes.data.properties : []
  ).filter((item) => item.id !== property.id);

  if (relatedProperties.length < 3) {
    const fallbackRes = await getPublicProperties({
      limit: "4",
      sort_by: "newest",
      sort_order: "desc",
    });
    if (fallbackRes.ok) {
      const seen = new Set([property.id, ...relatedProperties.map((p) => p.id)]);
      for (const candidate of fallbackRes.data.properties) {
        if (!seen.has(candidate.id) && relatedProperties.length < 3) {
          seen.add(candidate.id);
          relatedProperties.push(candidate);
        }
      }
    }
  }
  relatedProperties = relatedProperties.slice(0, 3);

  const siteUrl = getSiteUrl();
  const title = getPropertyTitle(property);
  const location = formatLocation(property.address);
  const statusLabel = formatListingStatus(property.status);
  const typeLabel = formatListingType(property.listing_type);
  const amenities = extractAmenitiesList(property);
  const specsSource = property.details || property.specifications || {};
  const specItems = [
    typeof specsSource.bedrooms === "number" && specsSource.bedrooms > 0
      ? { label: "Bedrooms", value: String(specsSource.bedrooms) }
      : null,
    typeof specsSource.bathrooms === "number" && specsSource.bathrooms > 0
      ? { label: "Bathrooms", value: String(specsSource.bathrooms) }
      : null,
    typeof specsSource.toilets === "number" && specsSource.toilets > 0
      ? { label: "Toilets", value: String(specsSource.toilets) }
      : null,
    typeof specsSource.living_rooms === "number" && specsSource.living_rooms > 0
      ? { label: "Living Rooms", value: String(specsSource.living_rooms) }
      : null,
    typeof specsSource.parking_spaces === "number" && specsSource.parking_spaces > 0
      ? { label: "Parking", value: String(specsSource.parking_spaces) }
      : null,
    typeof specsSource.floor_area_sqm === "number" && specsSource.floor_area_sqm > 0
      ? { label: "Floor Area", value: `${specsSource.floor_area_sqm.toLocaleString()} sqm` }
      : null,
    typeof specsSource.land_size_sqm === "number" && specsSource.land_size_sqm > 0
      ? { label: "Land Size", value: `${specsSource.land_size_sqm.toLocaleString()} sqm` }
      : null,
  ].filter((item): item is { label: string; value: string } => item !== null);
  const gallery = [
    ...(property.images?.main ? [property.images.main] : []),
    ...(property.images?.gallery ?? []),
  ].filter((url, idx, arr): url is string => Boolean(url) && arr.indexOf(url) === idx);

  const hostName =
    (landlordRes?.ok ? landlordRes.data.full_name : undefined) ||
    property.agent_contact?.name ||
    property.owner?.full_name ||
    "";
  const hostCompany =
    (landlordRes?.ok ? landlordRes.data.company_name : undefined) ||
    property.agent_contact?.company ||
    "";
  const hostAvatar =
    (landlordRes?.ok ? landlordRes.data.avatar_url : undefined) ||
    property.agent_contact?.avatar_url ||
    property.owner?.avatar_url ||
    "";
  const isHostVerified =
    landlordRes?.ok && landlordRes.data.verification_status === "verified";

  const pb = property.price_breakdown || {};
  const resolvedServiceCharge = property.service_charge ?? pb.service_charge;
  const resolvedCaution =
    property.caution_fee ?? property.caution_deposit ?? pb.caution_deposit ?? pb.caution_fee;
  const resolvedLegalFee =
    property.legal_fee ??
    pb.legal_fee ??
    (typeof property.legal_fee_percent === "number" && property.legal_fee_percent > 0 && property.price > 0
      ? Math.round((property.price * property.legal_fee_percent) / 100)
      : undefined);
  const resolvedAgencyFee =
    property.agency_fee ??
    pb.agency_fee ??
    (typeof property.agency_fee_percent === "number" && property.agency_fee_percent > 0 && property.price > 0
      ? Math.round((property.price * property.agency_fee_percent) / 100)
      : undefined);
  const resolvedUtility =
    property.utility_cost ?? property.utility_levy_cost ?? pb.utility_cost ?? pb.utility_levy_cost;
  const resolvedInspectionFee = property.inspection_fee ?? pb.inspection_fee;

  const feeRows = [
    { label: "Base price", amount: property.price },
    { label: "Service charge", amount: resolvedServiceCharge },
    { label: "Caution fee", amount: resolvedCaution },
    {
      label:
        typeof property.legal_fee_percent === "number" && property.legal_fee_percent > 0
          ? `Legal fee (${property.legal_fee_percent}%)`
          : "Legal fee",
      amount: resolvedLegalFee,
    },
    {
      label:
        typeof property.agency_fee_percent === "number" && property.agency_fee_percent > 0
          ? `Agency fee (${property.agency_fee_percent}%)`
          : "Agency fee",
      amount: resolvedAgencyFee,
    },
    { label: "Utility cost", amount: resolvedUtility },
    { label: "Inspection fee", amount: resolvedInspectionFee },
  ].filter((row) => typeof row.amount === "number" && row.amount > 0);

  const appInspectUrl = getAppUrl(`/properties/${encodeURIComponent(property.id)}`);

  return (
    <article className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <JsonLd data={buildListingSchema(property)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: `${siteUrl}/` },
          { name: "Explore Properties", url: `${siteUrl}/properties` },
          { name: title, url: `${siteUrl}/properties/${encodeURIComponent(property.id)}` },
        ])}
      />

      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2 text-silver">/</span>
        <Link href="/properties" className="hover:text-ink">
          Explore Properties
        </Link>
        <span className="mx-2 text-silver">/</span>
        <span className="text-ink">{title}</span>
      </nav>

      {/* Interactive Zoom & Swipe Photo Gallery */}
      <PropertyGalleryLightbox
        images={gallery}
        title={title}
        fallbackLabel={typeLabel}
      />

      {/* Main Content + Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand-pale px-3 py-1 text-xs font-medium text-brand">
                {statusLabel}
              </span>
              <span className="rounded-full bg-subtle px-3 py-1 text-xs font-medium text-slate">
                {typeLabel}
              </span>
              {property.listing_id && (
                <span className="text-xs text-ash">
                  Ref: {property.listing_id}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {title}
            </h1>

            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate">
              <MapPinIcon className="h-4 w-4 shrink-0 text-ash" />
              <span>{location}</span>
            </p>
            {property.location?.landmark && (
              <p className="mt-1 text-xs font-medium text-brand-dark">
                Landmark: {property.location.landmark}
              </p>
            )}
          </div>

          {property.property_description && (
            <section className="rounded-2xl border border-hairline bg-card p-6">
              <h2 className="text-lg font-semibold text-ink">
                Property overview
              </h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate">
                {property.property_description}
              </p>
            </section>
          )}

          {specItems.length > 0 && (
            <section className="rounded-2xl border border-hairline bg-card p-6">
              <h2 className="text-lg font-semibold text-ink">
                Property specifications
              </h2>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {specItems.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-hairline bg-canvas px-3.5 py-3"
                  >
                    <dt className="text-xs font-medium text-ash">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-base font-bold text-ink">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {amenities.length > 0 && (
            <section className="rounded-2xl border border-hairline bg-card p-6">
              <h2 className="text-lg font-semibold text-ink">
                Amenities &amp; features
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-hairline/70 bg-canvas/70 px-3 py-2 text-sm text-charcoal"
                  >
                    <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {property.legal_disclosures &&
            Object.keys(property.legal_disclosures).length > 0 && (
              <section className="rounded-2xl border border-hairline bg-card p-6">
                <h2 className="text-lg font-semibold text-ink">
                  Title &amp; disclosures
                </h2>
                <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {property.legal_disclosures.title_type && (
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-ash">
                        Title type
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {property.legal_disclosures.title_type
                          .replace(/_/g, " ")
                          .toUpperCase()}
                      </dd>
                    </div>
                  )}
                  {property.legal_disclosures.title_status && (
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-ash">
                        Title status
                      </dt>
                      <dd className="mt-1 text-sm font-medium capitalize text-ink">
                        {property.legal_disclosures.title_status.replace(/_/g, " ")}
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
            )}

          {reviewsRes.ok &&
            reviewsRes.data.total_reviews > 0 &&
            reviewsRes.data.reviews && (
              <section className="rounded-2xl border border-hairline bg-card p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-ink">Reviews</h2>
                  <p className="text-sm font-medium text-brand">
                    {reviewsRes.data.average_rating.toFixed(1)} / 5 (
                    {reviewsRes.data.total_reviews})
                  </p>
                </div>
                <div className="mt-4 space-y-4">
                  {reviewsRes.data.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-xl border border-hairline bg-canvas p-4"
                    >
                      <div className="flex items-center justify-between text-xs text-ash">
                        <span className="font-medium text-ink">
                          {review.reviewer_name || "Verified user"}
                        </span>
                        {review.created_at && (
                          <span>{formatShortDate(review.created_at)}</span>
                        )}
                      </div>
                      {review.comment && (
                        <p className="mt-2 text-sm text-slate">
                          {review.comment}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-hairline bg-card p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-ash">
              Listed price
            </p>
            <p className="mt-1 text-2xl font-bold text-brand">
              {formatCurrency(property.price, property.currency)}
            </p>

            {feeRows.length > 1 && (
              <dl className="mt-5 space-y-2 border-t border-hairline pt-4 text-sm">
                {feeRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <dt className="text-slate">{row.label}</dt>
                    <dd className="font-medium text-ink">
                      {formatCurrency(row.amount, property.currency)}
                    </dd>
                  </div>
                ))}
                {typeof property.total_package_price === "number" && (
                  <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5 font-semibold text-ink">
                    <dt>Total package</dt>
                    <dd>
                      {formatCurrency(
                        property.total_package_price,
                        property.currency
                      )}
                    </dd>
                  </div>
                )}
              </dl>
            )}

            <div className="mt-6 space-y-2.5">
              {appInspectUrl ? (
                <a
                  href={appInspectUrl}
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
                >
                  Book Inspection in App
                </a>
              ) : (
                <Link
                  href="/#get-started"
                  className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
                >
                  Sign In to Book Inspection
                </Link>
              )}
              <Link
                href="/properties"
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-input-border px-4 text-sm font-medium text-ink transition-colors hover:bg-subtle"
              >
                Browse More Listings
              </Link>
            </div>
          </div>

          {/* Upcoming Inspection Availability */}
          {availabilityRes.ok && availabilityRes.data.slots?.length > 0 && (
            <div className="rounded-2xl border border-hairline bg-card p-6">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-brand" />
                <h2 className="text-sm font-semibold text-ink">
                  Upcoming inspection slots
                </h2>
              </div>
              <ul className="mt-3 space-y-2 text-xs text-slate">
                {availabilityRes.data.slots.slice(0, 5).map((slot) => (
                  <li
                    key={slot.id}
                    className="flex items-center justify-between rounded-lg bg-canvas px-3 py-2"
                  >
                    <span className="font-medium text-ink">
                      {formatShortDate(slot.slot_date)}
                    </span>
                    <span>
                      {slot.start_time} – {slot.end_time}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Sanitized Landlord / Agent Info with Profile Picture */}
          {Boolean(hostName) && (
            <div className="rounded-2xl border border-hairline bg-card p-6">
              <h2 className="text-sm font-semibold text-ink">Listed by</h2>
              <div className="mt-3 flex items-center gap-3">
                {hostAvatar ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={hostAvatar}
                    alt={hostName}
                    className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-brand-pale"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-pale text-sm font-bold text-brand">
                    {getInitials(hostName)}
                  </div>
                )}
                <div className="min-w-0 space-y-0.5 text-sm">
                  <p className="truncate font-semibold capitalize text-ink">
                    {hostName}
                  </p>
                  {hostCompany ? (
                    <p className="truncate text-xs text-slate">{hostCompany}</p>
                  ) : null}
                  {isHostVerified && (
                    <span className="mt-1 inline-flex rounded-full bg-brand-pale px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                      Verified profile
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Other Properties You May Like */}
      {relatedProperties.length > 0 && (
        <section
          aria-labelledby="related-properties-heading"
          className="mt-14 border-t border-hairline pt-12"
        >
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Keep Exploring
              </p>
              <h2
                id="related-properties-heading"
                className="mt-1 text-2xl font-bold tracking-tight text-ink"
              >
                Other properties you may like
              </h2>
            </div>
            <Link
              href="/properties"
              className="text-sm font-semibold text-brand hover:text-brand-dark"
            >
              Browse all listings →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProperties.map((related) => (
              <PropertyCard key={related.id} property={related} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

