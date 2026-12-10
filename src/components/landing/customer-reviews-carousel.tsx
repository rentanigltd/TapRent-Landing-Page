"use client";

import { useEffect, useState } from "react";
import type { CustomerReviewItem } from "@/src/content/landing";

interface CustomerReviewsCarouselProps {
  reviews: CustomerReviewItem[];
}

export function CustomerReviewsCarousel({
  reviews,
}: CustomerReviewsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reviews.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, reviews.length]);

  if (reviews.length === 0) return null;

  const visibleReviews = [
    reviews[activeIndex],
    reviews[(activeIndex + 1) % reviews.length],
    reviews[(activeIndex + 2) % reviews.length],
  ].filter(Boolean);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {visibleReviews.map((review, idx) => (
          <article
            key={`${review.id}-${idx}`}
            className={`flex flex-col justify-between rounded-2xl border border-hairline bg-card p-6 shadow-xs transition-all duration-300 ${
              idx === 0 ? "ring-1 ring-brand/20" : "hidden md:flex"
            }`}
          >
            <div>
              <div
                className="flex items-center gap-1 text-amber-500"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, starIdx) => (
                  <span key={starIdx} aria-hidden="true" className="text-base">
                    ★
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-charcoal">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-pale text-sm font-semibold text-brand">
                {review.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-ink">
                  {review.name}
                </p>
                <p className="truncate text-xs text-slate">
                  {review.role} · {review.location}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2" role="tablist" aria-label="Customer reviews">
          {reviews.map((rev, idx) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show review ${idx + 1} from ${rev.name}`}
              aria-selected={idx === activeIndex}
              role="tab"
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-7 bg-brand"
                  : "w-2.5 bg-input-border hover:bg-brand/40"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
            }
            aria-label="Previous review"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-card text-sm font-semibold text-ink transition-colors hover:bg-subtle"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % reviews.length)}
            aria-label="Next review"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-card text-sm font-semibold text-ink transition-colors hover:bg-subtle"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

