import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { site } from "@/data/site";
import { buildMetadata, breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { TitleBlock } from "@/components/ui/title-block";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/sections/cta-section";
import { serviceIcons } from "@/components/illustrations/service-icons";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: `${service.title} | MF Ventures Services Limited`,
    description: service.shortDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.id !== service.id);
  const Icon = serviceIcons[service.id as keyof typeof serviceIcons];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: site.url },
              { name: "Services", url: `${site.url}/services` },
              { name: service.title, url: `${site.url}/services/${service.slug}` },
            ])
          ),
        }}
      />

      <section className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-16 pb-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] hover:text-[var(--color-accent-light)]"
          >
            <ArrowLeft size={14} /> All Services
          </Link>

          <div className="mt-8 flex items-center gap-5">
            {Icon && (
              <div className="hidden sm:flex w-16 h-16 shrink-0 items-center justify-center border border-[var(--color-border)] bg-[var(--color-surface)]">
                <Icon className="w-9 h-9 text-[var(--color-brand)]" />
              </div>
            )}
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-2xl text-[var(--color-accent-light)]">
                {service.number}
              </span>
              <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.05] text-balance">
                {service.title}
              </h1>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg text-[var(--color-text-secondary)] leading-relaxed">
            {service.description}
          </p>
          <TitleBlock
            className="mt-8"
            fields={[
              { label: "Industries", value: service.industries.join(" / ") },
            ]}
          />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-8">
            Capabilities
          </p>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {service.capabilities.map((cap, i) => (
              <div key={cap.title} className="border-t border-[var(--color-border)] pt-5">
                <span className="font-mono text-xs text-[var(--color-accent-light)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <Button href={site.primaryCta.href} variant="primary">
              Discuss This Service
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-border)] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-6">
            Related Services
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => {
              const RelatedIcon = serviceIcons[s.id as keyof typeof serviceIcons];
              return (
                <Link
                  key={s.id}
                  href={`/services/${s.slug}`}
                  className="group border border-[var(--color-border)] p-5 hover:border-[var(--color-accent)] transition-colors"
                >
                  {RelatedIcon && (
                    <RelatedIcon className="w-6 h-6 mb-3 text-[var(--color-brand)] group-hover:text-[var(--color-accent-light)] transition-colors" />
                  )}
                  <span className="font-mono text-xs text-[var(--color-accent-light)]">{s.number}</span>
                  <p className="mt-2 font-[family-name:var(--font-display)] font-semibold leading-snug group-hover:text-[var(--color-accent-light)]">
                    {s.title}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
