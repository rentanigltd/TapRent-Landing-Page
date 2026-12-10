"use client";

import { useEffect, useState } from "react";
import { PropertyImage } from "./property-image";

interface PropertyCardCarouselProps {
  images: string[];
  alt: string;
  fallbackLabel: string;
}

export function PropertyCardCarousel({
  images,
  alt,
  fallbackLabel,
}: PropertyCardCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = images.length;

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, count]);

  const currentSrc = count > 0 ? images[index % count] : null;

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <PropertyImage
        src={currentSrc}
        alt={alt}
        fallbackLabel={fallbackLabel}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {count > 1 && (
        <>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
            {(index % count) + 1}/{count}
          </span>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1"
          >
            {images.slice(0, 6).map((_, dotIdx) => (
              <span
                key={dotIdx}
                className={`h-1.5 rounded-full transition-all ${
                  dotIdx === index % Math.min(count, 6)
                    ? "w-4 bg-white"
                    : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

