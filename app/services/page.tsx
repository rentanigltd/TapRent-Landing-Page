import type { Metadata } from "next";
import Link from "next/link";
import { OUR_SERVICES, PERSONAS } from "@/src/content/landing";
import { BRAND, getAppUrl } from "@/src/lib/config/env";
import { ArrowRightIcon, CheckCircleIcon } from "@/src/components/ui/icons";

export const metadata: Metadata = {
  title: "Our Services",
  description: `Discover everything ${BRAND.name} offers—property listings, match alerts, verified agents, lawyer-reviewed legal documents, tenant management, referrals, and direct artisan jobs.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const registerUrl = getAppUrl("/register");

  return (
    <div className="bg-canvas">
      {/* Header */}
      <section className="border-b border-hairline bg-brand-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-pale">
            Our Services
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Everything you need to rent, list, manage, and earn in Nigerian real estate
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            Explore every service built into {BRAND.name}. Jump directly to the tools designed for
            tenants, landlords, agents, and skilled service providers.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {registerUrl ? (
              <a
                href={registerUrl}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
              >
                Create Your Free Account Now!
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            ) : (
              <Link
                href="/support"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand-pale"
              >
                Create Your Free Account Now!
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            )}
            <Link
              href="/properties"
              className="inline-flex min-h-[48px] items-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Explore Live Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Services Catalogue */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {OUR_SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-hairline bg-card p-6 shadow-xs sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-brand-pale px-3 py-1 text-xs font-semibold text-brand">
                    {service.audience}
                  </span>
                  <span className="text-xs font-semibold text-ash">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold tracking-tight text-ink">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm font-medium leading-relaxed text-charcoal">
                  {service.summary}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {service.details}
                </p>
              </div>

              <div className="mt-6 pt-2">
                {service.ctaHref === "/#get-started" && registerUrl ? (
                  <a
                    href={registerUrl}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    {service.ctaLabel}
                    <ArrowRightIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={service.ctaHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-brand/25 bg-brand-pale px-5 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                  >
                    {service.ctaLabel}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Role Highlights */}
      <section className="border-t border-hairline bg-card">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              One Platform, Different Goals
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Built for every role in Nigerian real estate
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PERSONAS.map((persona) => (
              <article
                key={persona.id}
                id={persona.anchor}
                className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-hairline bg-canvas p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    {persona.role}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-ink">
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

