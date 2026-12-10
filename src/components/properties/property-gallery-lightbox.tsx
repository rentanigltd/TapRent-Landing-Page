"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/src/components/ui/icons";
import { PropertyImage } from "./property-image";

interface PropertyGalleryLightboxProps {
  images: string[];
  title: string;
  fallbackLabel: string;
}

export function PropertyGalleryLightbox({
  images,
  title,
  fallbackLabel,
}: PropertyGalleryLightboxProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const count = images.length;

  const openAt = useCallback((idx: number) => {
    setActiveIndex(idx);
    setZoomed(false);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    setZoomed(false);
  }, []);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setZoomed(false);
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setZoomed(false);
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, closeLightbox, goPrev, goNext]);

  if (count === 0) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline bg-subtle">
        <PropertyImage src={null} alt={title} fallbackLabel={fallbackLabel} />
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => openAt(0)}
          aria-label={`Open full-screen photo viewer for ${title}`}
          className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-hairline bg-subtle text-left lg:col-span-8"
        >
          <PropertyImage
            src={images[0]}
            alt={title}
            fallbackLabel={fallbackLabel}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-3 right-3 rounded-xl bg-black/65 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
            Click to zoom · {count} {count === 1 ? "photo" : "photos"}
          </span>
        </button>

        {count > 1 && (
          <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
            {images.slice(1, 3).map((imgUrl, idx) => {
              const photoIndex = idx + 1;
              const remaining = count - 3;
              return (
                <button
                  key={`${imgUrl}-${photoIndex}`}
                  type="button"
                  onClick={() => openAt(photoIndex)}
                  aria-label={`View photo ${photoIndex + 1} of ${count}`}
                  className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl border border-hairline bg-subtle text-left"
                >
                  <PropertyImage
                    src={imgUrl}
                    alt={`${title} photo ${photoIndex + 1}`}
                    fallbackLabel={fallbackLabel}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {idx === 1 && remaining > 0 && (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-semibold text-white">
                      +{remaining} more photos
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Full-Screen Zoom & Swipe Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
          className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const delta = endX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(delta) > 45) {
              if (delta > 0) goPrev();
              else goNext();
            }
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="text-sm font-medium text-white/90">
              {activeIndex + 1} / {count} ·{" "}
              <span className="text-white/65">
                {zoomed ? "Click image to reset zoom" : "Click image to zoom in"}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                {zoomed ? "Zoom Out" : "Zoom In"}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-auto p-4">
            {count > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg font-bold text-white ring-1 ring-white/25 transition-colors hover:bg-black/85 sm:left-6"
              >
                ←
              </button>
            )}

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[activeIndex]}
              alt={`${title} photo ${activeIndex + 1}`}
              onClick={() => setZoomed((z) => !z)}
              className={`rounded-xl object-contain transition-transform duration-200 ${
                zoomed
                  ? "max-h-none max-w-none scale-150 cursor-zoom-out"
                  : "max-h-[75vh] max-w-full cursor-zoom-in"
              }`}
            />

            {count > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg font-bold text-white ring-1 ring-white/25 transition-colors hover:bg-black/85 sm:right-6"
              >
                →
              </button>
            )}
          </div>

          {/* Thumbnail Strip */}
          {count > 1 && (
            <div className="flex items-center justify-center gap-2 overflow-x-auto px-4 pb-5 pt-2">
              {images.map((imgUrl, idx) => (
                <button
                  key={`thumb-${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setZoomed(false);
                  }}
                  aria-label={`Select photo ${idx + 1}`}
                  className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                    idx === activeIndex
                      ? "border-brand opacity-100"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgUrl}
                    alt={`${title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

