import Image from "next/image";
import Link from "next/link";
import { BRAND, getSupportContact } from "@/src/lib/config/env";

export function Footer() {
  const { email, phone } = getSupportContact();

  return (
    <footer className="border-t border-hairline bg-brand-deep text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/app-logo.jpg"
                alt={`${BRAND.name} logo`}
                width={36}
                height={36}
                className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/20"
              />
              <span className="text-lg font-semibold tracking-tight text-white">
                {BRAND.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/75">
              {BRAND.description}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/properties" className="text-white/80 transition-colors hover:text-white">
                  Explore Properties
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white/80 transition-colors hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/rent/lagos" className="text-white/80 transition-colors hover:text-white">
                  Properties in Lagos
                </Link>
              </li>
              <li>
                <Link href="/rent/abuja" className="text-white/80 transition-colors hover:text-white">
                  Properties in Abuja
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Resources
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/how-it-works" className="text-white/80 transition-colors hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-white/80 transition-colors hover:text-white">
                  Support &amp; Inquiries
                </Link>
              </li>
              <li>
                <Link href="/#faqs" className="text-white/80 transition-colors hover:text-white">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white/80 transition-colors hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-white/80 transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Contact &amp; Support
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={`mailto:${email}`}
                  className="transition-colors hover:text-white"
                >
                  {email}
                </a>
              </li>
              {phone ? (
                <li>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-white"
                  >
                    {phone}
                  </a>
                </li>
              ) : null}
              <li>
                <Link
                  href="/support"
                  className="inline-flex text-xs font-medium text-brand-pale underline underline-offset-4 transition-colors hover:text-white"
                >
                  Submit an inquiry →
                </Link>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-white/60">
                Operated by {BRAND.legalEntity}.
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BRAND.legalEntity}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

