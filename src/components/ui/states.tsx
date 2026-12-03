"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { RefreshIcon, HomeIcon } from "./icons";

export function PropertyCardSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-2xl border border-hairline bg-card"
      aria-hidden="true"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-muted" />
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="h-5 w-20 animate-pulse rounded-full bg-muted" />
          <div className="h-5 w-24 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

export function PropertyGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Loading property listings"
    >
      {Array.from({ length: count }).map((_, index) => (
        <PropertyCardSkeleton key={index} />
      ))}
    </div>
  );
}

interface StateBoxProps {
  title: string;
  description: string;
  showRetry?: boolean;
  actionHref?: string;
  actionLabel?: string;
  tone?: "neutral" | "error";
}

export function ListingStateBox({
  title,
  description,
  showRetry = false,
  actionHref,
  actionLabel,
  tone = "neutral",
}: StateBoxProps) {
  const router = useRouter();

  return (
    <div
      className={`rounded-2xl border p-8 text-center sm:p-10 ${
        tone === "error"
          ? "border-error/20 bg-error-bg/50"
          : "border-hairline bg-card"
      }`}
      role={tone === "error" ? "alert" : "status"}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-pale text-brand">
        <HomeIcon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {showRetry && (
          <button
            type="button"
            onClick={() => router.refresh()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            <RefreshIcon className="h-4 w-4" />
            Try Again
          </button>
        )}
        {actionHref && actionLabel && (
          <Link
            href={actionHref}
            className="inline-flex min-h-[44px] items-center rounded-xl border border-input-border bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-subtle"
          >
            {actionLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

