"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, getAppUrl } from "@/src/lib/config/env";
import { CloseIcon, MenuIcon } from "@/src/components/ui/icons";

const NAV_LINKS = [
  { href: "/properties", label: "Explore Properties" },
  { href: "/#for-landlords", label: "For Landlords" },
  { href: "/#for-agents", label: "For Agents" },
  { href: "/#for-service-providers", label: "For Service Providers" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#faqs", label: "FAQs" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const loginUrl = getAppUrl("/login");
  const registerUrl = getAppUrl("/register");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    if (menuOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline/90 bg-card/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg py-1 text-ink transition-opacity hover:opacity-90"
          aria-label={`${BRAND.name} home`}
        >
          <Image
            src="/brand/app-logo.jpg"
            alt={`${BRAND.name} logo`}
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg object-cover ring-1 ring-hairline"
            priority
          />
          <span className="text-lg font-semibold tracking-tight text-ink">
            {BRAND.name}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate transition-colors hover:bg-subtle hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {loginUrl ? (
            <a
              href={loginUrl}
              className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Log In
            </a>
          ) : (
            <Link
              href="/#get-started"
              className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Log In
            </Link>
          )}

          {registerUrl ? (
            <a
              href={registerUrl}
              className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Get Started
            </a>
          ) : (
            <Link
              href="/properties"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Explore Properties
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-card text-ink transition-colors hover:bg-subtle lg:hidden"
        >
          {menuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-card px-4 pb-6 pt-3 shadow-sm lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink transition-colors hover:bg-subtle"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-hairline pt-4">
            {loginUrl ? (
              <a
                href={loginUrl}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-input-border px-4 text-sm font-medium text-ink transition-colors hover:bg-subtle"
              >
                Log In
              </a>
            ) : (
              <Link
                href="/#get-started"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-input-border px-4 text-sm font-medium text-ink transition-colors hover:bg-subtle"
              >
                Log In
              </Link>
            )}
            <Link
              href={registerUrl ?? "/properties"}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
            >
              {registerUrl ? "Get Started" : "Explore Properties"}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

