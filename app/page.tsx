import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, getAppUrl, getSupportContact } from "@/src/lib/config/env";
import {
  CAPABILITIES,
  HOW_IT_WORKS_STEPS,
  PERSONAS,
  PROBLEMS,
  TRUST_PILLARS,
} from "@/src/content/landing";
import { FAQ_ITEMS } from "@/src/content/faq";
import { HeroSearchForm } from "@/src/components/landing/hero-search-form";
import { FeaturedPropertiesGrid } from "@/src/components/landing/featured-properties-section";
import { FaqAccordion } from "@/src/components/landing/faq-accordion";
import { PropertyGridSkeleton } from "@/src/components/ui/states";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
} from "@/src/components/ui/icons";

export default function HomePage() {
  const registerUrl = getAppUrl("/register");
  const { email, phone } = getSupportContact();

  return (
    <>
      {/* Section 2: Hero Experience */}
      <section className="relative border-b border-hairline bg-card">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center rounded-full bg-brand-pale px-3.5 py-1 text-xs font-medium text-brand">
                Connected Real Estate for Nigeria
              </p>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
                {BRAND.tagline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate sm:text-lg">
                Real estate is easier to navigate when the properties, landlords,
                agents, and skilled service providers you need are connected in
                one place.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/properties"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
                >
                  Explore Properties
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="#how-it-works"
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-input-border bg-card px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-subtle"
                >
                  How It Works
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline bg-subtle shadow-sm">
                <Image
                  src="/images/hero-residence.jpg"
                  alt="Modern residential apartment courtyard in Lagos"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-12">
            <HeroSearchForm />
          </div>
        </div>
      </section>

      {/* Section 3: Live Property Discovery */}
      <section
        id="discover"
        aria-labelledby="discover-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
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
            <p className="mt-3 text-base leading-relaxed text-slate">
              Browse live listings published on {BRAND.name}. Inspect key
              attributes, location details, and pricing before taking the next
              step.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            View all listings
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10">
          <Suspense fallback={<PropertyGridSkeleton count={6} />}>
            <FeaturedPropertiesGrid />
          </Suspense>
        </div>
      </section>

      {/* Section 4: The Problems We Help Solve */}
      <section
        aria-labelledby="problems-heading"
        className="border-y border-hairline bg-card"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Why {BRAND.name}
            </p>
            <h2
              id="problems-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Built around the real friction in property journeys
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate">
              Every part of the platform addresses a practical bottleneck faced
              by seekers, property owners, agents, and tradespeople.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROBLEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-6 sm:p-7"
              >
                <div>
                  <p className="text-sm font-medium text-ash">
                    {item.challenge}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-ink">
                    {item.solutionTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {item.description}
                  </p>
                </div>
                <p className="mt-5 inline-flex w-fit rounded-lg bg-brand-pale px-3 py-1 text-xs font-medium text-brand">
                  {item.capability}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: One Platform, Different Goals */}
      <section
        aria-labelledby="personas-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            One Platform, Different Goals
          </p>
          <h2
            id="personas-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Designed for everyone in the real-estate ecosystem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate">
            Whether you are looking for your next home, managing units, growing
            an agency, or offering skilled trade services, {BRAND.name} gives
            you a clear path forward.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PERSONAS.map((persona) => (
            <article
              key={persona.id}
              id={persona.anchor}
              className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-hairline bg-card p-6 sm:p-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {persona.role}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
                  {persona.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate">
                  {persona.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {persona.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm text-charcoal"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <Link
                  href={persona.ctaHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-brand/25 bg-brand-pale px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  {persona.ctaLabel}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 6: How TapRent Works */}
      <section
        id="how-it-works"
        aria-labelledby="how-heading"
        className="scroll-mt-20 border-y border-hairline bg-card"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              How It Works
            </p>
            <h2
              id="how-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              A straightforward path from discovery to action
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li key={step.number} className="relative">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-pale text-sm font-semibold text-brand">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section 7: More Than Property Listings */}
      <section
        aria-labelledby="capabilities-heading"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Beyond Listings
          </p>
          <h2
            id="capabilities-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            Practical tools that support the entire rental lifecycle
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate">
            {BRAND.name} goes beyond property adverts by bringing inspections,
            documents, messaging, and trade services into one cohesive system.
          </p>
        </div>

        <div className="mt-12 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-card md:grid md:grid-cols-2 md:divide-y-0">
          {CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.id}
              className={`p-6 sm:p-7 ${
                idx % 2 === 1 ? "md:border-l md:border-hairline" : ""
              } ${idx >= 2 ? "md:border-t md:border-hairline" : ""}`}
            >
              <p className="text-xs font-medium text-ash">{cap.audience}</p>
              <h3 className="mt-1.5 text-base font-semibold text-ink">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: Trust and Confidence */}
      <section
        id="trust"
        aria-labelledby="trust-heading"
        className="scroll-mt-20 border-y border-hairline bg-brand-pale/60"
      >
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                <ShieldCheckIcon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">
                Trust &amp; Transparency
              </p>
              <h2
                id="trust-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
              >
                Designed around clarity, accountability, and user privacy
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate">
                Trust in real estate comes from clear processes—verified contact
                channels, documented records, and transparent workflows rather
                than empty promises.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-hairline bg-card p-6"
                >
                  <h3 className="text-base font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Frequently Asked Questions */}
      <section
        id="faqs"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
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
            Straightforward answers about browsing properties, listing units,
            inspections, and service-provider opportunities.
          </p>
        </div>

        <div className="mt-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Section 11: Final Conversion Section */}
      <section
        id="get-started"
        aria-labelledby="cta-heading"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <div className="rounded-3xl bg-brand px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="cta-heading"
              className="text-2xl font-bold tracking-tight sm:text-4xl"
            >
              Ready to navigate real estate with greater clarity?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
              Start by exploring live property listings right here, or join{" "}
              {BRAND.name} to list properties, book inspections, and connect
              with verified professionals.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/properties"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
              >
                Explore Properties
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              {registerUrl ? (
                <a
                  href={registerUrl}
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-brand-dark/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  Create an Account
                </a>
              ) : email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-brand-dark/50 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                >
                  Contact Support
                </a>
              ) : null}
            </div>

            {(email || phone) && (
              <p className="mt-6 text-xs text-white/75">
                Need assistance?{" "}
                {email && (
                  <a href={`mailto:${email}`} className="underline hover:text-white">
                    {email}
                  </a>
                )}
                {email && phone ? " · " : ""}
                {phone && (
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="underline hover:text-white"
                  >
                    {phone}
                  </a>
                )}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
