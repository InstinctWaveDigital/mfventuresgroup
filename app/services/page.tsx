import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/data/site";
import { TitleBlock } from "@/components/ui/title-block";
import { ServiceList } from "@/components/services/service-list";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = buildMetadata({
  title: "Services | Procurement & Engineering Support | MF Ventures",
  description:
    "Procurement support, engineering support for international oil companies, heavy lifting equipment, general engineering contracting, and project handling.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: site.url },
              { name: "Services", url: `${site.url}/services` },
            ])
          ),
        }}
      />

      <section className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-16">
          <TitleBlock
            fields={[
              { label: "Doc", value: "Service Schedule" },
              { label: "Lines", value: "05" },
            ]}
          />
          <h1 className="mt-8 max-w-3xl font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold leading-[1.05] text-balance">
            Every service, one accountable partner
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Procurement and engineering support built around what
            international oil company operations actually need — from
            supplier qualification through equipment commissioning.
          </p>
        </div>
      </section>

      <section className="pb-4">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ServiceList />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
