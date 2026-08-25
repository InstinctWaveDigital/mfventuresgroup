export default function Loading() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--color-text-muted)] flex items-center gap-3">
        <span className="w-2 h-2 bg-[var(--color-accent)] animate-pulse" />
        Loading
      </div>
    </div>
  );
}
