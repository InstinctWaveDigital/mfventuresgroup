"use client";

import { useState } from "react";
import { services } from "@/data/services";

type Status = "idle" | "submitting" | "success" | "error";

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-[var(--color-border-strong)] p-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-success)]">
          Sent
        </p>
        <p className="mt-3 text-lg font-[family-name:var(--font-display)] font-semibold">
          Thanks — we&apos;ll be in touch shortly.
        </p>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          A member of the team will review your request and follow up by
          phone or email.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full bg-transparent border border-[var(--color-border-strong)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus-visible:border-[var(--color-accent-light)] focus:outline-none";
  const labelClass =
    "block font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-text-muted)] mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            className={inputClass}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className={inputClass}
            autoComplete="organization"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className={labelClass}>
            Work Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputClass}
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className={inputClass}
            autoComplete="tel"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          Area of Interest
        </label>
        <select id="service" name="service" className={inputClass}>
          <option value="">Select a service</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Other">Other / Not Sure</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Project Description *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputClass}
          placeholder="Tell us about the scope, timeline, and any equipment or materials involved."
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-[var(--color-error)] font-mono">
          Something went wrong sending your request. Please try again, or
          call us directly.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] px-6 py-3.5 bg-[var(--color-accent)] text-[var(--color-text)] hover:bg-[var(--color-accent-light)] transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request a Quote"}
      </button>
    </form>
  );
}
