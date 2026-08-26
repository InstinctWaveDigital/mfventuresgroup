import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export function CtaSection() {
  return (
    <section className="relative border-t border-[var(--color-border)] bg-[var(--color-bg-raised)] overflow-hidden">
      <div className="absolute inset-0 bp-grid opacity-20 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent-light)] mb-4">
          Get In Touch
        </p>
        <h2 className="mx-auto max-w-2xl font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-balance leading-[1.1]">
          Have a project that needs a procurement or engineering partner?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[var(--color-text-secondary)]">
          Tell us the scope and we&apos;ll respond with next steps.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href={site.primaryCta.href} variant="primary">
            {site.primaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
