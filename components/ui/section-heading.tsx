import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent-light)] mb-3">
          {eyebrow}
        </p>
      )}
      <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-balance leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[var(--color-text-secondary)] text-base sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
