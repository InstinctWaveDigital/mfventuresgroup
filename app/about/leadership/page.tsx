import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/data/site";
import { leadership } from "@/data/leadership";
import { TitleBlock } from "@/components/ui/title-block";
import { CtaSection } from "@/components/sections/cta-section";

export const metadata: Metadata = buildMetadata({
  title: "Dr. Fred Afor George | Leadership | MF Ventures Services Limited",
  description:
    "Dr. Fred Afor George, DFCISM, FCIA — 22 years of engineering services leadership behind MF Ventures Services Ltd's Category 1 vendor status with Chevron Nigeria.",
  path: "/about/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: leadership.name,
            honorificSuffix: leadership.credentials,
            jobTitle: leadership.title,
            worksFor: { "@type": "Organization", name: site.name },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: site.url },
              { name: "About", url: `${site.url}/about` },
              { name: "Leadership", url: `${site.url}/about/leadership` },
            ])
          ),
        }}
      />

      <section className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-16 grid gap-10 sm:grid-cols-[auto_1fr] items-start">
          <div className="relative w-40 h-52 sm:w-48 sm:h-64 overflow-hidden tick-corners bg-[var(--color-surface)] shrink-0">
            <Image
              src={leadership.photo}
              alt={leadership.name}
              fill
              sizes="192px"
              className="object-cover"
              priority
            />
          </div>
          <div>
            <TitleBlock
              fields={[
                { label: "Doc", value: "Leadership Profile" },
                { label: "Years", value: String(leadership.yearsExperience) },
              ]}
            />
            <h1 className="mt-8 font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold leading-[1.05]">
              {leadership.name}
            </h1>
            <p className="mt-2 font-mono text-sm text-[var(--color-text-muted)] uppercase tracking-[0.1em]">
              {leadership.credentials} — {leadership.title}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-[var(--color-text-secondary)] leading-relaxed text-lg">
            {leadership.bio.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="space-y-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-4">
                Education
              </p>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                {leadership.education.map((e) => (
                  <li key={e} className="border-l border-[var(--color-border-strong)] pl-4">
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-4">
                Certifications
              </p>
              <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
                {leadership.certifications.map((c) => (
                  <li key={c} className="border-l border-[var(--color-border-strong)] pl-4">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-4">
                Vendor Standing
              </p>
              <TitleBlock
                fields={[
                  { label: leadership.vendorStatus.company, value: leadership.vendorStatus.category },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
