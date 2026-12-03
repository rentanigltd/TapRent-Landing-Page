import Link from "next/link";

export default function PropertyNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">
        404 — Listing Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
        This property listing is no longer available
      </h1>
      <p className="mt-4 text-base text-slate">
        It may have been rented, sold, or removed by the owner. You can continue
        browsing current listings in the Property Explorer.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/properties"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Explore Properties
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-input-border bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-subtle"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

