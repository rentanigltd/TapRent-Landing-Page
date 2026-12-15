import type { Metadata } from "next";
import { BRAND } from "@/src/lib/config/env";
import { TERMS_PREAMBLE, TERMS_SECTIONS } from "@/src/content/legal";
import { LegalDocumentView } from "@/src/components/legal/legal-document-view";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Official Terms of Use governing access to ${BRAND.name}, operated by TapRent Nig. Ltd.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalDocumentView
      title="Terms of Use"
      subtitle="These Terms of Use govern your access to and use of the TapRent website, mobile application, and related services."
      preamble={TERMS_PREAMBLE}
      sections={TERMS_SECTIONS}
      siblingHref="/privacy"
      siblingLabel="View Privacy Policy"
    />
  );
}
