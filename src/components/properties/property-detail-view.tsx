import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getPropertyInspectionAvailability,
  getPublicPropertyById,
} from "@/src/lib/api/properties";
import {
  getPublicLandlordById,
  getPublicReviews,
} from "@/src/lib/api/directory";
import { getAppUrl } from "@/src/lib/config/env";
import {
  extractAmenitiesList,
  formatCurrency,
  formatListingStatus,
  formatListingType,
  formatLocation,
  formatShortDate,
  getPropertyTitle,
} from "@/src/lib/formatters";
import { ListingStateBox } from "@/src/components/ui/states";
import {
  CalendarIcon,
  CheckCircleIcon,
  MapPinIcon,
} from "@/src/components/ui/icons";
import { PropertyImage } from "./property-image";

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
  const [availabilityRes, reviewsRes, landlordRes] = await Promise.all([
    getPropertyInspectionAvailability(property.id, 6),
    getPublicReviews("listing", property.id, 3),
    property.owner_id
      ? getPublicLandlordById(property.owner_id)
      : Promise.resolve(null),
  ]);

  const title = getPropertyTitle(property);
  const location = formatLocation(property.address);
  const statusLabel = formatListingStatus(property.status);
  const typeLabel = formatListingType(property.listing_type);
  const amenities = extractAmenitiesList(property.amenities);
  const gallery = [
    ...(property.images?.main ? [property.images.main] : []),
    ...(property.images?.gallery ?? []),
  ].filter(Boolean);

  const feeRows = [
    { label: "Base price", amount: property.price },
    { label: "Service charge", amount: property.service_charge },
    { label: "Caution fee", amount: property.caution_fee ?? property.caution_deposit },
    { label: "Legal fee", amount: property.legal_fee },
    { label: "Agency fee", amount: property.agency_fee },
    { label: "Utility cost", amount: property.utility_cost ?? property.utility_levy_cost },
  ].filter((row) => typeof row.amount === "number" && row.amount > 0);

  const appInspectUrl = getAppUrl(`/properties/${encodeURIComponent(property.id)}`);

  return (
    <article className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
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

      {/* Photo Gallery */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-hairline bg-subtle lg:col-span-8">
          <PropertyImage
            src={gallery[0]}
            alt={title}
            fallbackLabel={typeLabel}
          />
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
          {gallery.slice(1, 3).map((imgUrl, idx) => (
            <div
              key={imgUrl + idx}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-hairline bg-subtle"
            >
              <PropertyImage
                src={imgUrl}
                alt={`${title} photo ${idx + 2}`}
                fallbackLabel={typeLabel}
              />
            </div>
          ))}
        </div>
      </div>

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

          {amenities.length > 0 && (
            <section className="rounded-2xl border border-hairline bg-card p-6">
              <h2 className="text-lg font-semibold text-ink">Amenities</h2>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {amenities.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-charcoal"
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

          {/* Sanitized Landlord / Agent Info */}
          {(landlordRes?.ok || property.agent_contact?.name) && (
            <div className="rounded-2xl border border-hairline bg-card p-6">
              <h2 className="text-sm font-semibold text-ink">Listed by</h2>
              {landlordRes?.ok ? (
                <div className="mt-3 space-y-1 text-sm">
                  <p className="font-medium capitalize text-ink">
                    {landlordRes.data.full_name}
                  </p>
                  {landlordRes.data.company_name && (
                    <p className="text-xs text-slate">
                      {landlordRes.data.company_name}
                    </p>
                  )}
                  {landlordRes.data.verification_status === "verified" && (
                    <span className="mt-2 inline-flex rounded-full bg-brand-pale px-2.5 py-0.5 text-xs font-medium text-brand">
                      Verified profile
                    </span>
                  )}
                </div>
              ) : (
                <div className="mt-3 space-y-1 text-sm">
                  <p className="font-medium text-ink">
                    {property.agent_contact?.name}
                  </p>
                  {property.agent_contact?.company && (
                    <p className="text-xs text-slate">
                      {property.agent_contact.company}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}

