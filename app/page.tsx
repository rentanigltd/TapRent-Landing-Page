import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BRAND,
  getAppStoreEnvUrls,
  getAppUrl,
  getSupportContact,
} from "@/src/lib/config/env";
import { AppDownloadBadges } from "@/src/components/ui/app-download-badges";
import {
  CUSTOMER_REVIEWS,
  OUR_SERVICES,
  SEO_STATE_PAGES,
} from "@/src/content/landing";
import { FAQ_ITEMS } from "@/src/content/faq";
import { HeroSearchForm } from "@/src/components/landing/hero-search-form";
import { FeaturedPropertiesGrid } from "@/src/components/landing/featured-properties-section";
import { FaqAccordion } from "@/src/components/landing/faq-accordion";
import { CustomerReviewsCarousel } from "@/src/components/landing/customer-reviews-carousel";
import { InquiryForm } from "@/src/components/landing/inquiry-form";
import { PropertyGridSkeleton } from "@/src/components/ui/states";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { buildFaqSchema } from "@/src/lib/schema";
import {
  ArrowRightIcon,
  ShieldCheckIcon,
} from "@/src/components/ui/icons";

export default function HomePage() {
  const registerUrl = getAppUrl("/register");
  const { email, phone } = getSupportContact();
  const { iosUrl, androidUrl } = getAppStoreEnvUrls();

  return (
    <>
      <JsonLd data={buildFaqSchema(FAQ_ITEMS)} />

      {/* Section 1: Full-Bleed Bright Architectural Hero Background */}
      <section className="relative overflow-hidden border-b border-hairline bg-[#163325]">
        <Image
          src="/images/hero-residence.jpg"
          alt="Bright modern luxury residential apartments in Nigeria under a clear daytime sky"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center brightness-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#061A11]/55 via-[#061A11]/45 to-[#061A11]/65 lg:bg-gradient-to-r lg:from-[#061A11]/72 lg:via-[#061A11]/40 lg:to-[#061A11]/12"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-24">
          <div className="max-w-3xl">
            {/* Trust & Authority Proof Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/30 bg-[#061A11]/45 px-4 py-1.5 text-xs font-semibold text-white shadow-sm backdrop-blur-md">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Joined by 10,000+ users across Nigeria
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl">
              {BRAND.tagline}
            </h1>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)] sm:text-lg">
              Find verified homes, list and boost your properties, hire vetted agents and
              artisans, and generate lawyer-reviewed estate documents—all in one place.
            </p>

            {/* Top Urgent Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {registerUrl ? (
                <a
                  href={registerUrl}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-colors hover:bg-brand-dark"
                >
                  Create Your Free Account Now!
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href="/#get-started"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-colors hover:bg-brand-dark"
                >
                  Create Your Free Account Now!
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}

              <Link
                href="/properties"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-white/40 bg-[#061A11]/45 px-6 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur-md transition-colors hover:bg-[#061A11]/65"
              >
                Explore Live Properties
              </Link>
            </div>
          </div>

          {/* Search Form Anchored Over Hero */}
          <div className="mt-10 lg:mt-14">
            <HeroSearchForm />
          </div>
        </div>
      </section>

      {/* Section 2: Trust & Authority Proof Strip */}
      <section
        aria-label="Platform highlights"
        className="border-b border-hairline bg-card"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="text-xl font-bold text-brand sm:text-2xl">10,000+</p>
            <p className="mt-0.5 text-xs font-medium text-slate">
              Tenants, landlords, agents &amp; pros joined
            </p>
          </div>
          <div>
            <p className="text-xl font-bold text-brand sm:text-2xl">36 States + FCT</p>
            <p className="mt-0.5 text-xs font-medium text-slate">
              Nationwide Nigerian property coverage
            </p>
          </div>
          <div>
            <p className="text-xl font-bold text-brand sm:text-2xl">Escrow-Protected</p>
            <p className="mt-0.5 text-xs font-medium text-slate">
              Verified inspection fees via Paystack
            </p>
          </div>
          <div>
            <p className="text-xl font-bold text-brand sm:text-2xl">Lawyer-Reviewed</p>
            <p className="mt-0.5 text-xs font-medium text-slate">
              Pay-as-you-go stamped legal documents
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Live Property Discovery */}
      <section
        id="discover"
        aria-labelledby="discover-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Property Discovery
            </p>
            <h2
              id="discover-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Explore available properties without signing in
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-slate">
              Browse live listings published on {BRAND.name}. Inspect photos, fee
              breakdowns, and upcoming inspection slots before booking.
            </p>
          </div>
          <Link
            href="/properties"
            className="hidden min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark sm:inline-flex"
          >
            View all listings
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          <Suspense fallback={<PropertyGridSkeleton count={6} />}>
            <FeaturedPropertiesGrid />
          </Suspense>
        </div>

        {/* Popular State Links for Fast Discovery & SEO */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-ash">
            Browse by state:
          </span>
          {SEO_STATE_PAGES.slice(0, 8).map((st) => (
            <Link
              key={st.slug}
              href={`/rent/${st.slug}`}
              className="rounded-full border border-hairline bg-card px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-brand hover:text-brand"
            >
              {st.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: Mid-Page Urgent Action Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-deep px-6 py-10 text-white sm:px-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-pale">
              For Landlords, Agents &amp; Property Managers
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Have a vacant unit or listing ready for serious clients?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Publish your listings in minutes, activate spotlight boosts, and let verified
              tenants book inspection slots directly.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            {registerUrl ? (
              <a
                href={registerUrl}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
              >
                Get Your Properties in the Spotlight Today!
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href="/services#list-manage-market"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
              >
                Get Your Properties in the Spotlight Today!
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Section 5: Our Services Preview (Links to dedicated /services page) */}
      <section
        aria-labelledby="services-preview-heading"
        className="border-y border-hairline bg-card"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                Our Services
              </p>
              <h2
                id="services-preview-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                One ecosystem for every real-estate goal
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
            >
              Explore all {OUR_SERVICES.length} services
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OUR_SERVICES.slice(0, 6).map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-6 transition-all hover:border-brand/40 hover:bg-card hover:shadow-sm"
              >
                <div>
                  <p className="text-xs font-semibold text-brand">{service.audience}</p>
                  <h3 className="mt-2 text-base font-bold text-ink group-hover:text-brand">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {service.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                  Learn more
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-brand/25 bg-brand-pale px-6 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
            >
              See All Services &amp; How They Work
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-input-border bg-card px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
            >
              <ShieldCheckIcon className="h-4 w-4 text-brand" />
              How TapRent Protects You
            </Link>
          </div>
        </div>
      </section>

      {/* Section 6: Rotating Customer Reviews */}
      <section
        aria-labelledby="reviews-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Trusted Across Nigeria
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              What our community says about {BRAND.name}
            </h2>
          </div>
          <p className="text-xs font-semibold text-brand">
            Joined by 10,000+ tenants, landlords, agents &amp; pros
          </p>
        </div>

        <div className="mt-8">
          <CustomerReviewsCarousel reviews={CUSTOMER_REVIEWS} />
        </div>
      </section>

      {/* Section 7: Quick Support / Submit an Inquiry */}
      <section
        id="inquiry"
        aria-labelledby="inquiry-heading"
        className="border-y border-hairline bg-brand-pale/50"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Quick Support
            </p>
            <h2
              id="inquiry-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Have a question? Submit an inquiry here
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">
              Whether you need help finding a home, verifying your listing, or understanding
              our legal document workflow, our support team is ready to assist.
            </p>
            <div className="mt-5 text-sm text-charcoal">
              <p>
                Email:{" "}
                <a
                  href={`mailto:${email}`}
                  className="font-semibold text-brand hover:underline"
                >
                  {email}
                </a>
              </p>
              {phone ? <p className="mt-1">Phone: {phone}</p> : null}
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm compact />
          </div>
        </div>
      </section>

      {/* Section 8: Frequently Asked Questions (Answer-First HTML for SEO/AEO) */}
      <section
        id="faqs"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Help &amp; FAQs
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate">
            Clear answers about browsing properties, listing units, escrow inspections,
            legal documents, and artisan jobs.
          </p>
        </div>

        <div className="mt-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Section 9: Bottom Urgent Conversion CTA */}
      <section
        id="get-started"
        aria-labelledby="cta-heading"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <div className="rounded-3xl bg-brand px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white">
              Joined by 10,000+ users across Nigeria
            </p>
            <h2
              id="cta-heading"
              className="mt-4 text-2xl font-bold tracking-tight sm:text-4xl"
            >
              Ready to make your next move with {BRAND.name}?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              Create your free account in minutes to save listings, set property match alerts,
              book verified inspections, or put your properties in front of active seekers today.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {registerUrl ? (
                <a
                  href={registerUrl}
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
                >
                  Create Your Free Account Now!
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href="/support"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
                >
                  Create Your Free Account Now!
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              )}

              <Link
                href="/properties"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-white/30 bg-brand-dark/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Explore Properties
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 border-t border-white/20 pt-7">
              <p className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-white/80">
                Download the TapRent Mobile App
              </p>
              <AppDownloadBadges
                iosUrl={iosUrl}
                androidUrl={androidUrl}
                variant="dark"
                size="md"
                align="center"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
