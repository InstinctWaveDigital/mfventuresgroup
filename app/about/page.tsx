import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { TitleBlock } from "@/components/ui/title-block";
import { CtaSection } from "@/components/sections/cta-section";
import { CertificationsSection } from "@/components/sections/certifications-section";

export const metadata: Metadata = buildMetadata({
  title: "About MF Ventures Services Limited | Engineering & Procurement Partner",
  description:
    "MF Ventures Services Ltd is a Lagos-based procurement and engineering support partner to international oil companies, and a Category 1 vendor to Chevron Nigeria.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: site.url },
              { name: "About", url: `${site.url}/about` },
            ])
          ),
        }}
      />

      <section className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-16">
          <TitleBlock
            fields={[
              { label: "Doc", value: "Company Profile" },
              { label: "Rev", value: "01" },
            ]}
          />
          <h1 className="mt-8 max-w-3xl font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold leading-[1.08] text-balance">
            Who We Are
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[var(--color-text-secondary)] leading-relaxed">
            {site.description}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our Approach" title="Efficiency, cost-effectiveness, timely delivery" />
            <p className="mt-6 text-[var(--color-text-secondary)] leading-relaxed">
              With a working understanding of the dynamic energy sector, MF
              Ventures facilitates the procurement process end-to-end — so
              essential materials and equipment reach international oil
              company sites reliably and on schedule.
            </p>
          </div>
          <div>
            <SectionHeading eyebrow="Why Clients Work With Us" title="A trusted, standing partner" />
            <p className="mt-6 text-[var(--color-text-secondary)] leading-relaxed">
              MF Ventures holds Category 1 vendor status with Chevron
              Nigeria Ltd — a standing built on consistent delivery against
              industry expectations rather than a one-off engagement.
            </p>
            <Link
              href="/about/leadership"
              className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-accent-light)] hover:text-[var(--color-brand)]"
            >
              Read leadership profile →
            </Link>
          </div>
        </div>
      </section>

      <CertificationsSection />

      <CtaSection />
    </>
  );
}
