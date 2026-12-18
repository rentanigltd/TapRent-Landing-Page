"use client";

import { useState } from "react";
import Link from "next/link";

interface DeleteResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

export function DeleteAccountForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    if (!email.trim() || !password) {
      setStatus("error");
      setFeedback("Please enter both your TapRent account email and password.");
      return;
    }

    if (!confirmed) {
      setStatus("error");
      setFeedback("Please confirm that you understand account deletion is permanent.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/account/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          ...(reason.trim() ? { reason: reason.trim() } : {}),
        }),
      });

      const data = (await res.json().catch(() => ({}))) as DeleteResponse;

      if (!res.ok || !data.success) {
        setStatus("error");
        setFeedback(
          data.error ||
            data.message ||
            "We could not delete your account. Please verify your credentials and try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Account successfully deleted and all sessions revoked."
      );
      setEmail("");
      setPassword("");
      setReason("");
      setConfirmed(false);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold text-lg">
          ✓
        </div>
        <h2 className="mt-4 text-xl font-semibold text-ink">
          Account Deleted
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal">
          {feedback}
        </p>
        <p className="mt-3 text-xs leading-relaxed text-slate">
          All active sessions on the TapRent mobile app and web services have been revoked. If you ever need assistance with past receipts or statutory records, reach out to{" "}
          <a
            href="mailto:support@usetaprent.com"
            className="font-semibold text-brand underline underline-offset-2"
          >
            support@usetaprent.com
          </a>
          .
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Return to TapRent Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-hairline bg-card p-6 shadow-xs sm:p-8"
    >
      <div>
        <h2 className="text-lg font-semibold text-ink">
          Verify Your Identity to Delete Account
        </h2>
        <p className="mt-1 text-sm text-slate">
          Enter your TapRent email and password to permanently delete your account and revoke all active sessions.
        </p>
      </div>

      {status === "error" && feedback ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {feedback}
        </div>
      ) : null}

      <div>
        <label
          htmlFor="delete-email"
          className="block text-sm font-medium text-ink"
        >
          Account Email <span className="text-red-600">*</span>
        </label>
        <input
          id="delete-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate/60 focus:border-brand focus:bg-card focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="delete-password"
          className="block text-sm font-medium text-ink"
        >
          Current Password <span className="text-red-600">*</span>
        </label>
        <input
          id="delete-password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your TapRent password"
          className="mt-1.5 w-full rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate/60 focus:border-brand focus:bg-card focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="delete-reason"
          className="block text-sm font-medium text-ink"
        >
          Reason for Leaving <span className="text-xs font-normal text-slate">(Optional)</span>
        </label>
        <textarea
          id="delete-reason"
          rows={3}
          maxLength={300}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Tell us briefly why you're deleting your account..."
          className="mt-1.5 w-full resize-none rounded-xl border border-hairline bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-slate/60 focus:border-brand focus:bg-card focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 cursor-pointer">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-amber-400 accent-red-600"
        />
        <span>
          I understand that deleting my TapRent account is <strong>permanent and irreversible</strong>. All active sessions will be signed out immediately, and my profile, saved listings, and alerts will be removed.
        </span>
      </label>

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "submitting" || !confirmed}
          className="w-full rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {status === "submitting"
            ? "Deleting Account..."
            : "Permanently Delete My Account"}
        </button>
      </div>
    </form>
  );
}

