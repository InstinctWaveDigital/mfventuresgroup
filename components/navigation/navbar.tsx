"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-[var(--color-bg)]/95 backdrop-blur border-b border-[var(--color-border)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">

          <Link href="/" className="flex items-center">
            <Image src="/logo-full.png" alt={site.name} width={160} height={44} priority />
          </Link>

        <nav className="hidden md:flex items-center gap-8">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "font-mono text-xs uppercase tracking-[0.14em] transition-colors",
                pathname === item.href
                  ? "text-[var(--color-accent-light)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href={site.primaryCta.href}
            className="hidden md:inline-flex items-center font-mono text-xs uppercase tracking-[0.14em] bg-[var(--color-accent)] text-[var(--color-border)] px-5 py-2.5 hover:bg-[var(--color-accent-light)] transition-colors"
          >
            {site.primaryCta.label}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 -mr-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--color-border)] bg-[var(--color-bg)]">
          <nav className="flex flex-col px-6 py-6 gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-mono text-sm uppercase tracking-[0.14em] py-3 border-b border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={site.primaryCta.href}
              className="mt-4 inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.14em] bg-[var(--color-accent)] text-[var(--color-border)] px-5 py-3.5"
            >
              {site.primaryCta.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
