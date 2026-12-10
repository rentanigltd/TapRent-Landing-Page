import type { Metadata } from "next";
import Link from "next/link";
import { HOW_IT_WORKS_STEPS, PROBLEMS, TRUST_PILLARS } from "@/src/content/landing";
import { BRAND, getAppUrl } from "@/src/lib/config/env";
import { ArrowRightIcon, ShieldCheckIcon } from "@/src/components/ui/icons";

export const metadata: Metadata = {
  title: "How It Works & Trust",
  description: `Learn how ${BRAND.name} streamlines property search, escrow-protected inspections, verified agents, and digital tenancy records across Nigeria.`,
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  const registerUrl = getAppUrl("/register");

  return (
    <div className="bg-canvas">
      <section className="border-b border-hairline bg-card">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            How {BRAND.name} Works
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            A straightforward path from discovery to verified action
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate">
            Browse live properties without signing in, schedule verified inspections, and manage
            tenancies and estate documents in one connected workspace.
          </p>

          <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-hairline bg-canvas p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-sm font-semibold text-white">
                  {step.number}
                </span>
                <h2 className="mt-4 text-base font-semibold text-ink">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Problems Solved */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">
            Why {BRAND.name}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Built around the real friction in Nigerian property journeys
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROBLEMS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-hairline bg-card p-6 sm:p-7"
            >
              <div>
                <p className="text-sm font-medium text-ash">{item.challenge}</p>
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
      </section>

      {/* Trust Pillars */}
      <section className="border-y border-hairline bg-brand-pale/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                <ShieldCheckIcon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand">
                Trust &amp; Transparency
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Designed around clarity, accountability, and user privacy
              </h2>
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

          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            {registerUrl ? (
              <a
                href={registerUrl}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Create Your Free Account Now!
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            ) : null}
            <Link
              href="/properties"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-input-border bg-card px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-subtle"
            >
              Explore Properties
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

