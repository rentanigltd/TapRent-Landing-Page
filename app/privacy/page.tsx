import type { Metadata } from "next";
import { BRAND } from "@/src/lib/config/env";
import { PRIVACY_ACKNOWLEDGEMENT, PRIVACY_SECTIONS } from "@/src/content/legal";
import { LegalDocumentView } from "@/src/components/legal/legal-document-view";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Official Privacy Policy explaining how RENTA Nig. Ltd (operating as ${BRAND.name}) collects, uses, and protects your personal information.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalDocumentView
      title="Privacy Policy"
      subtitle="How RENTA Nig. Ltd (operating as TapRent) collects, processes, protects, and manages personal information under Nigerian data-protection law."
      sections={PRIVACY_SECTIONS}
      acknowledgement={PRIVACY_ACKNOWLEDGEMENT}
      siblingHref="/terms"
      siblingLabel="View Terms of Use"
    />
  );
}
