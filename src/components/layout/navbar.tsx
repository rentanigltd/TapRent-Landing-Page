"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BRAND, getAppUrl } from "@/src/lib/config/env";
import { OUR_SERVICES } from "@/src/content/landing";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/src/components/ui/icons";

const NAV_LINKS = [
  { href: "/properties", label: "Explore Properties" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/support", label: "Support" },
  { href: "/#faqs", label: "FAQs" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const loginUrl = getAppUrl("/login");
  const registerUrl = getAppUrl("/register");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    }
    function onClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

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
          <Link
            href="/properties"
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate transition-colors hover:bg-subtle hover:text-ink"
          >
            Explore Properties
          </Link>

          {/* Our Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-slate transition-colors hover:bg-subtle hover:text-ink"
            >
              Our Services
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180 text-brand" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 mt-2 w-[560px] rounded-2xl border border-hairline bg-card p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand">
                    Our Services
                  </p>
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="text-xs font-semibold text-brand hover:text-brand-dark"
                  >
                    View all services →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {OUR_SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services#${service.id}`}
                      onClick={() => setServicesOpen(false)}
                      className="rounded-xl p-2.5 transition-colors hover:bg-brand-pale/70"
                    >
                      <p className="text-xs font-semibold leading-snug text-ink">
                        {service.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate">
                        {service.audience}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.slice(1).map((item) => (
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
              href="/support"
              className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Log In
            </Link>
          )}

          {registerUrl ? (
            <a
              href={registerUrl}
              className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Create Free Account
            </a>
          ) : (
            <Link
              href="/#get-started"
              className="inline-flex min-h-[44px] items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Create Free Account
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
          className="max-h-[82vh] overflow-y-auto border-t border-hairline bg-card px-4 pb-6 pt-3 shadow-sm lg:hidden"
        >
          <ul className="space-y-1">
            <li>
              <Link
                href="/properties"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-ink transition-colors hover:bg-subtle"
              >
                Explore Properties
              </Link>
            </li>

            {/* Mobile Our Services Dropdown */}
            <li>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-base font-medium text-ink transition-colors hover:bg-subtle"
              >
                <span>Our Services</span>
                <ChevronDownIcon
                  className={`h-5 w-5 text-slate transition-transform ${
                    mobileServicesOpen ? "rotate-180 text-brand" : ""
                  }`}
                />
              </button>

              {mobileServicesOpen && (
                <div className="mt-1 space-y-1 rounded-xl bg-canvas p-2">
                  <Link
                    href="/services"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider text-brand hover:bg-brand-pale/60"
                  >
                    View All Services →
                  </Link>
                  {OUR_SERVICES.map((service) => (
                    <Link
                      key={service.id}
                      href={`/services#${service.id}`}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-charcoal hover:bg-brand-pale/60 hover:text-brand"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </li>

            {NAV_LINKS.slice(1).map((item) => (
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
                href="/support"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-xl border border-input-border px-4 text-sm font-medium text-ink transition-colors hover:bg-subtle"
              >
                Log In
              </Link>
            )}
            <Link
              href={registerUrl ?? "/#get-started"}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Create Your Free Account Now!
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
