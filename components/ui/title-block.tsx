import { cn } from "@/lib/utils";

type TitleBlockProps = {
  fields: { label: string; value: string }[];
  className?: string;
};

/**
 * Signature element — reproduces the "title block" info panel found in the
 * corner of an engineering drawing sheet (rev / scale / drawn-by / status),
 * repurposed as a recurring UI motif tying the site's visual language back
 * to the client's own professional world.
 */
export function TitleBlock({ fields, className }: TitleBlockProps) {
  return (
    <div className={cn("title-block inline-flex flex-wrap bg-[var(--color-bg-raised)]", className)}>
      {fields.map((field) => (
        <div key={field.label} className="title-block-cell">
          <span className="text-[var(--color-text-muted)]">{field.label}</span>
          <span className="ml-2 text-[var(--color-accent-light)]">{field.value}</span>
        </div>
      ))}
    </div>
  );
}
