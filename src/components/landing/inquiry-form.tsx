"use client";

import { useState, type FormEvent } from "react";

interface InquiryFormProps {
  compact?: boolean;
}

export function InquiryForm({ compact = false }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !contact.trim() || !description.trim()) {
      setStatus("error");
      setFeedback("Please fill in your name, email or phone number, and inquiry details.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          description: description.trim(),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(data?.error || "Unable to submit your inquiry right now. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data?.message ||
          "Thank you! Your inquiry has been received. Our support team will reach out shortly."
      );
      setName("");
      setContact("");
      setDescription("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while submitting your inquiry. You can also email us at support@usetaprent.com."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border border-hairline bg-card ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      } shadow-xs`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inquiry-name"
            className="mb-1.5 block text-xs font-medium text-slate"
          >
            Your Name *
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Chinedu Okafor"
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3.5 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-contact"
            className="mb-1.5 block text-xs font-medium text-slate"
          >
            Email or Phone Number *
          </label>
          <input
            id="inquiry-contact"
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g. you@email.com or 0803 000 0000"
            className="h-11 w-full rounded-xl border border-input-border bg-canvas px-3.5 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="inquiry-description"
          className="mb-1.5 block text-xs font-medium text-slate"
        >
          How can we help you? *
        </label>
        <textarea
          id="inquiry-description"
          required
          rows={compact ? 3 : 4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us what you're looking for, a listing question, or how our team can assist..."
          className="w-full rounded-xl border border-input-border bg-canvas px-3.5 py-3 text-sm text-ink placeholder:text-ash focus:border-brand focus:bg-card focus:outline-none"
        />
      </div>

      {feedback && (
        <div
          role="status"
          className={`mt-4 rounded-xl px-4 py-3 text-sm ${
            status === "success"
              ? "border border-brand/25 bg-brand-pale text-brand-dark"
              : "border border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {feedback}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ash">
          Direct support:{" "}
          <a
            href="mailto:support@usetaprent.com"
            className="font-medium text-brand hover:underline"
          >
            support@usetaprent.com
          </a>
        </p>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {status === "submitting" ? "Submitting..." : "Submit Inquiry"}
        </button>
      </div>
    </form>
  );
}

