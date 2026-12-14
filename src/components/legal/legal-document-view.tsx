import Link from "next/link";
import type { LegalSection } from "@/src/content/legal";
import { LEGAL_META } from "@/src/content/legal";

interface LegalDocumentViewProps {
  title: string;
  subtitle: string;
  preamble?: string;
  sections: LegalSection[];
  acknowledgement?: string;
  siblingHref: string;
  siblingLabel: string;
}

export function LegalDocumentView({
  title,
  subtitle,
  preamble,
  sections,
  acknowledgement,
  siblingHref,
  siblingLabel,
}: LegalDocumentViewProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="border-b border-hairline pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">
          Legal &amp; Compliance
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate">{subtitle}</p>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-hairline bg-card p-4 text-xs sm:grid-cols-3">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-ash">
              Operator
            </dt>
            <dd className="mt-1 font-medium text-ink">{LEGAL_META.company}</dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-ash">
              Effective Date
            </dt>
            <dd className="mt-1 font-medium text-ink">
              {LEGAL_META.effectiveDate}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-ash">
              Last Updated
            </dt>
            <dd className="mt-1 font-medium text-ink">
              {LEGAL_META.lastUpdated}
            </dd>
          </div>
        </dl>
      </header>

      {preamble && (
        <div className="mt-8 rounded-2xl border border-brand/20 bg-brand-pale/40 p-5 text-sm leading-relaxed text-charcoal">
          {preamble}
        </div>
      )}

      {/* Jump-to-section table of contents */}
      <nav
        aria-label="Document sections"
        className="mt-8 rounded-2xl border border-hairline bg-card p-5"
      >
        <h2 className="text-xs font-semibold uppercase tracking-wider text-ash">
          Contents
        </h2>
        <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-flex items-baseline gap-2 text-slate transition-colors hover:text-brand"
              >
                <span className="font-mono font-semibold text-brand">
                  {section.number}
                </span>
                <span>{section.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Sections */}
      <div className="mt-10 space-y-10">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-24 border-b border-hairline/70 pb-8 last:border-b-0"
          >
            <h2 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
              <span className="mr-2 font-mono text-brand">{section.number}</span>
              {section.title}
            </h2>

            {section.paragraphs && (
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            )}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}

            {section.subSections && section.subSections.length > 0 && (
              <div className="mt-5 space-y-5">
                {section.subSections.map((sub, idx) => (
                  <div
                    key={idx}
                    className={
                      sub.heading
                        ? "rounded-xl border border-hairline bg-canvas/70 p-4"
                        : ""
                    }
                  >
                    {sub.heading && (
                      <h3 className="text-sm font-semibold text-ink">
                        {sub.heading}
                      </h3>
                    )}
                    {sub.paragraphs && (
                      <div
                        className={`${
                          sub.heading ? "mt-2" : ""
                        } space-y-2.5 text-sm leading-relaxed text-slate`}
                      >
                        {sub.paragraphs.map((p, pIdx) => (
                          <p key={pIdx}>{p}</p>
                        ))}
                      </div>
                    )}
                    {sub.bullets && sub.bullets.length > 0 && (
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate">
                        {sub.bullets.map((bullet, bIdx) => (
                          <li key={bIdx}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {acknowledgement && (
        <div className="mt-8 rounded-2xl border border-brand/25 bg-brand-pale/50 p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-dark">
            Acknowledgement
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal">
            {acknowledgement}
          </p>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <p className="text-xs text-slate">
          Questions? Contact{" "}
          <a
            href={`mailto:${LEGAL_META.email}`}
            className="font-semibold text-brand underline hover:text-brand-dark"
          >
            {LEGAL_META.email}
          </a>
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={siblingHref}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-input-border bg-card px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
          >
            {siblingLabel}
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </article>
  );
}

