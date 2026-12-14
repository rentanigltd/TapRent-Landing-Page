import Link from "next/link";
import { AppleIcon, GooglePlayIcon } from "@/src/components/ui/icons";

interface AppDownloadBadgesProps {
  iosUrl?: string | null;
  androidUrl?: string | null;
  variant?: "dark" | "light";
  size?: "md" | "sm";
  align?: "left" | "center";
}

export function AppDownloadBadges({
  iosUrl,
  androidUrl,
  variant = "dark",
  size = "md",
  align = "center",
}: AppDownloadBadgesProps) {
  const baseBtn =
    variant === "dark"
      ? "border border-white/25 bg-[#0A1F15] text-white hover:bg-[#06140D] hover:border-white/40 shadow-md shadow-black/20"
      : "border border-hairline bg-ink text-white hover:bg-brand-deep shadow-xs";

  const paddingClass =
    size === "sm" ? "px-3.5 py-2 gap-2.5 rounded-xl" : "px-5 py-3 gap-3 rounded-xl";

  const iconSize = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  const topLabelSize = size === "sm" ? "text-[10px]" : "text-[11px]";
  const storeNameSize = size === "sm" ? "text-xs" : "text-sm";

  const stores = [
    {
      key: "ios",
      topLabel: "Download on the",
      storeName: "App Store",
      href: iosUrl || "/support#inquiry",
      isExternal: Boolean(iosUrl),
      icon: <AppleIcon className={`${iconSize} shrink-0`} />,
      ariaLabel: iosUrl
        ? "Download TapRent on the Apple App Store"
        : "Download TapRent on the Apple App Store — request early access",
    },
    {
      key: "android",
      topLabel: "GET IT ON",
      storeName: "Google Play",
      href: androidUrl || "/support#inquiry",
      isExternal: Boolean(androidUrl),
      icon: <GooglePlayIcon className={`${iconSize} shrink-0`} />,
      ariaLabel: androidUrl
        ? "Get TapRent on Google Play"
        : "Get TapRent on Google Play — request early access",
    },
  ];

  return (
    <div
      className={`flex flex-wrap items-center gap-3 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      {stores.map((store) => {
        const content = (
          <>
            {store.icon}
            <span className="flex flex-col text-left leading-tight">
              <span className={`${topLabelSize} font-medium tracking-wide text-white/75`}>
                {store.topLabel}
              </span>
              <span className={`${storeNameSize} font-bold tracking-tight text-white`}>
                {store.storeName}
              </span>
            </span>
          </>
        );

        if (store.isExternal) {
          return (
            <a
              key={store.key}
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={store.ariaLabel}
              className={`inline-flex items-center transition-all ${paddingClass} ${baseBtn}`}
            >
              {content}
            </a>
          );
        }

        return (
          <Link
            key={store.key}
            href={store.href}
            aria-label={store.ariaLabel}
            className={`inline-flex items-center transition-all ${paddingClass} ${baseBtn}`}
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}

