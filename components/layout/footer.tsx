import Link from "next/link";
import { site } from "@/data/site";
import { footerNav } from "@/data/navigation";
import { TitleBlock } from "@/components/ui/title-block";
import Image from "next/image";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-raised)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center">
              <Image src="/logo-full.png" alt={site.name} width={160} height={44} priority />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-[var(--color-text-secondary)] leading-relaxed">
              {site.description}
            </p>
            <TitleBlock
              className="mt-6"
              fields={[
                { label: "Vendor", value: "Chevron Nigeria — Cat. 1" },
                { label: "Base", value: "Lagos, NG" },
              ]}
            />
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-4">
              Company
            </p>
            <ul className="space-y-3">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-light)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-4">
              Contact
            </p>
            <address className="not-italic text-sm text-[var(--color-text-secondary)] leading-relaxed space-y-3">
              <p>
                {site.contact.address.line1}
                <br />
                {site.contact.address.line2}
                <br />
                {site.contact.address.city}, {site.contact.address.country}
              </p>
              <p>
                {site.contact.phones.map((phone, i) => (
                  <span key={phone}>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="hover:text-[var(--color-accent-light)] transition-colors"
                    >
                      {phone}
                    </a>
                    {i < site.contact.phones.length - 1 && <br />}
                  </span>
                ))}
              </p>
              <p>{site.contact.hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row justify-between gap-4 font-mono text-xs text-[var(--color-text-muted)] uppercase tracking-[0.1em]">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Engineering &amp; Procurement Support — Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
