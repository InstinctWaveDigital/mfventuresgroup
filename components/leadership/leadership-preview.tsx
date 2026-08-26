import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { leadership } from "@/data/leadership";
import { SectionHeading } from "@/components/ui/section-heading";

export function LeadershipPreview() {
  return (
    <section className="border-t border-[var(--color-border)] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid gap-12 lg:grid-cols-[0.7fr_1fr_1.2fr] items-start">
        <div className="relative aspect-[3/4] w-full max-w-[240px] overflow-hidden tick-corners bg-[var(--color-surface)]">
          <Image
            src={leadership.photo}
            alt={leadership.name}
            fill
            sizes="240px"
            className="object-cover"
          />
        </div>

        <SectionHeading eyebrow="Leadership" title="Guided by 22 years in the field" />

        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold">
            {leadership.name}
            <span className="ml-2 text-base font-mono text-[var(--color-text-muted)] align-middle">
              {leadership.credentials}
            </span>
          </p>
          <div className="mt-6 space-y-4 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            {leadership.bio.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <Link
            href="/about/leadership"
            className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-accent-light)] hover:text-[var(--color-brand)]"
          >
            Full profile
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
