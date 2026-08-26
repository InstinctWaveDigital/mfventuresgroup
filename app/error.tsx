"use client";

import { useEffect } from "react";
import { TitleBlock } from "@/components/ui/title-block";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bp-grid pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-6 py-32 text-center">
        <TitleBlock
          className="mx-auto"
          fields={[
            { label: "Status", value: "Error" },
            { label: "Sheet", value: "Unexpected" },
          ]}
        />
        <h1 className="mt-8 font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold">
          Something went wrong
        </h1>
        <p className="mt-4 text-[var(--color-text-secondary)] leading-relaxed">
          Please try again. If the problem persists, contact us directly by
          phone.
        </p>
        <button
          onClick={reset}
          className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] px-6 py-3.5 bg-[var(--color-accent)] text-[var(--color-text)] hover:bg-[var(--color-accent-light)] transition-colors"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
