"use client";

import { useState } from "react";
import { HomeIcon } from "@/src/components/ui/icons";

interface PropertyImageProps {
  src?: string | null;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

function isLikelyImageUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.hostname === "example.com" ||
      parsed.hostname.endsWith(".example.com") ||
      (parsed.hostname.includes("google.") &&
        (parsed.pathname.startsWith("/url") ||
          parsed.pathname.startsWith("/imgres")))
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function PropertyImage({
  src,
  alt,
  fallbackLabel = "Property",
  className = "h-full w-full object-cover",
}: PropertyImageProps) {
  const [failed, setFailed] = useState(false);

  if (!isLikelyImageUrl(src) || failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-pale/70 text-brand/75">
        <HomeIcon className="h-8 w-8" />
        <span className="text-xs font-medium">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

