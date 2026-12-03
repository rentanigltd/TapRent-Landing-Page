import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, getSupportContact } from "@/src/lib/config/env";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining how ${BRAND.legalEntity} handles user data on ${BRAND.name}.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  const { email } = getSupportContact();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">
        Legal
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-slate">
        Operator: {BRAND.legalEntity} ({BRAND.name})
      </p>

      <div className="mt-8 rounded-2xl border border-warning/30 bg-accent-pale/60 p-6">
        <h2 className="text-base font-semibold text-ink">
          Approved privacy policy pending publication
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate">
          This route is prepared to host the official Privacy Policy from{" "}
          <code className="rounded bg-card px-1.5 py-0.5 text-xs text-ink">
            RENTA TERM OF USE AND PRIVACY POLICIES.docx
          </code>
          . Per publication accuracy rules, no legal or data-protection clauses
          have been invented or altered here. Please supply the approved
          document to publish the complete Privacy Policy verbatim.
        </p>
      </div>

      <div className="mt-8 space-y-4 text-sm leading-relaxed text-slate">
        <p>
          For privacy enquiries or data requests
          {email ? (
            <>
              , contact{" "}
              <a
                href={`mailto:${email}`}
                className="font-medium text-brand underline hover:text-brand-dark"
              >
                {email}
              </a>
              .
            </>
          ) : (
            ", please contact the Rentas Nig Ltd privacy and support team."
          )}
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-3 border-t border-hairline pt-6">
        <Link
          href="/terms"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-input-border bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
        >
          View Terms of Use
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Back to Home
        </Link>
      </div>
    </article>
  );
}

