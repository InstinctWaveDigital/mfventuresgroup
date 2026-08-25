import { TitleBlock } from "@/components/ui/title-block";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bp-grid pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-6 py-32 text-center">
        <TitleBlock
          className="mx-auto"
          fields={[
            { label: "Status", value: "404" },
            { label: "Sheet", value: "Not Found" },
          ]}
        />
        <h1 className="mt-8 font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold">
          Page not found
        </h1>
        <p className="mt-4 text-[var(--color-text-secondary)] leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have
          moved.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/services" variant="secondary">
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
}
