import Image from "next/image";
import { certifications } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/section-heading";

export function CertificationsSection() {
  return (
    <section className="border-t border-[var(--color-border)] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Standards"
          title="Certified quality management"
          description="Independently audited and certified against ISO 9001:2015."
        />

        <div className="mt-12 grid gap-10 sm:grid-cols-[auto_auto_1fr] items-center">
          {certifications.map((cert) => (
            <div key={cert.id} className="contents">
              <div className="relative w-40 h-52 shrink-0 border border-[var(--color-border)] bg-white overflow-hidden">
                <Image
                  src={cert.certificateImage}
                  alt={`${cert.standard} certificate`}
                  fill
                  sizes="160px"
                  className="object-contain p-2"
                />
              </div>
              <div className="relative w-32 h-32 shrink-0 hidden sm:block">
                <Image
                  src={cert.badgeImage}
                  alt={`${cert.standard} seal`}
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold">
                  {cert.standard}
                </p>
                <dl className="mt-3 space-y-1.5 text-sm text-[var(--color-text-secondary)]">
                  <div className="flex gap-2">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-text-muted)] w-28 shrink-0">
                      Certificate No.
                    </dt>
                    <dd>{cert.certificateNumber}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-text-muted)] w-28 shrink-0">
                      Scope
                    </dt>
                    <dd>{cert.scope.join("; ")}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--color-text-muted)] w-28 shrink-0">
                      Valid
                    </dt>
                    <dd>
                      {cert.issueDate} → {cert.expiryDate}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
