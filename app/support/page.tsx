import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, getSupportContact } from "@/src/lib/config/env";
import { InquiryForm } from "@/src/components/landing/inquiry-form";

export const metadata: Metadata = {
  title: "Support & Inquiries",
  description: `Have a question about listing a property, booking an inspection, or partnering with ${BRAND.name}? Submit an inquiry to our support team.`,
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  const { email, phone } = getSupportContact();

  return (
    <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">
        Support &amp; Inquiries
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Submit an inquiry to {BRAND.name}
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate">
        Need help finding a property, listing your units, verifying your account, or generating
        legal documents? Send us a quick message below and our team will respond promptly.
      </p>

      <div className="mt-8">
        <InquiryForm />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-brand-pale/60 p-5 text-sm text-charcoal">
        <div>
          <p className="font-semibold text-ink">Direct Contact</p>
          <p className="mt-1 text-slate">
            Email:{" "}
            <a href={`mailto:${email}`} className="font-medium text-brand hover:underline">
              {email}
            </a>
            {phone ? ` · Phone: ${phone}` : ""}
          </p>
        </div>
        <Link
          href="/#faqs"
          className="text-sm font-semibold text-brand hover:text-brand-dark"
        >
          Browse FAQs →
        </Link>
      </div>
    </div>
  );
}

