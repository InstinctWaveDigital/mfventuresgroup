import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/data/site";
import { TitleBlock } from "@/components/ui/title-block";
import { QuoteForm } from "@/components/forms/quote-form";

export const metadata: Metadata = buildMetadata({
  title: "Contact | Request a Quote | MF Ventures Services Limited",
  description:
    "Get in touch with MF Ventures Services Ltd for procurement and engineering support enquiries. Lagos, Nigeria.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: site.url },
              { name: "Contact", url: `${site.url}/contact` },
            ])
          ),
        }}
      />

      <section className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-16">
          <TitleBlock
            fields={[
              { label: "Doc", value: "Enquiry Form" },
              { label: "Response", value: "Within 2 business days" },
            ]}
          />
          <h1 className="mt-8 max-w-2xl font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-semibold leading-[1.05] text-balance">
            Request a Quote
          </h1>
          <p className="mt-6 max-w-xl text-lg text-[var(--color-text-secondary)] leading-relaxed">
            Tell us about your project and we&apos;ll follow up with next
            steps.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-10">
            <div className="flex gap-4">
              <MapPin size={20} className="shrink-0 mt-1 text-[var(--color-accent-light)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-text-muted)] mb-1">
                  Office
                </p>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {site.contact.address.line1}
                  <br />
                  {site.contact.address.line2}
                  <br />
                  {site.contact.address.city}, {site.contact.address.country}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone size={20} className="shrink-0 mt-1 text-[var(--color-accent-light)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-text-muted)] mb-1">
                  Phone
                </p>
                {site.contact.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="block text-[var(--color-text-secondary)] hover:text-[var(--color-accent-light)] transition-colors"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            {site.contact.email && (
              <div className="flex gap-4">
                <Mail size={20} className="shrink-0 mt-1 text-[var(--color-accent-light)]" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-text-muted)] mb-1">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-light)] transition-colors"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Clock size={20} className="shrink-0 mt-1 text-[var(--color-accent-light)]" />
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-[var(--color-text-muted)] mb-1">
                  Hours
                </p>
                <p className="text-[var(--color-text-secondary)]">{site.contact.hours}</p>
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </section>
    </>
  );
}
