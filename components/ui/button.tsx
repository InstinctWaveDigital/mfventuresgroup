import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  showArrow?: boolean;
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  showArrow = true,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] px-6 py-3.5 transition-colors duration-200 focus-visible:outline-2";

  const variants = {
    primary:
      "bg-[var(--color-accent)] text-[var(--color-border)] hover:bg-[var(--color-accent-light)]",
    secondary:
      "border border-[var(--color-border-strong)] text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-light)]",
    ghost:
      "text-[var(--color-text-secondary)] hover:text-[var(--color-accent-light)]",
  };

  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {showArrow && <ArrowUpRight size={14} strokeWidth={2} />}
    </Link>
  );
}
