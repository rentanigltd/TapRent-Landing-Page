import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, getSiteUrl, getSupportContact } from "@/src/lib/config/env";
import { DeleteAccountForm } from "@/src/components/landing/delete-account-form";

export const metadata: Metadata = {
  title: `Delete Account | ${BRAND.name}`,
  description:
    "Permanently delete your TapRent account and revoke all active sessions across mobile and web.",
  alternates: {
    canonical: `${getSiteUrl()}/delete-account`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DeleteAccountPage() {
  const { email } = getSupportContact();

  return (
    <div className="bg-canvas py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
            Account &amp; Data Deletion
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Delete Your TapRent Account
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate">
            You can permanently delete your {BRAND.name} account directly below without needing to open the mobile app. Once confirmed, your account is deleted and all active sessions are immediately revoked.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <DeleteAccountForm />
          </div>

          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-hairline bg-card p-6 shadow-xs">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
                What Gets Deleted
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate">
                <li>• Your TapRent login credentials and active sessions on all devices.</li>
                <li>• Your profile details, saved favourites, and Match Alerts.</li>
                <li>• Unpublished drafts and notification preferences.</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-hairline bg-card p-6 shadow-xs">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
                What May Be Retained
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate">
                For statutory, anti-fraud, and financial compliance under Nigerian law, completed wallet/escrow transaction logs, stamped legal documents, and dispute audit records may be retained securely in accordance with our{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-brand underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-hairline bg-card p-6 shadow-xs">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink">
                Need Help?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                If you cannot access your password or have an active wallet balance or pending inspection escrow, please contact{" "}
                <a
                  href={`mailto:${email}`}
                  className="font-medium text-brand underline underline-offset-2"
                >
                  {email}
                </a>{" "}
                before deleting your account.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

