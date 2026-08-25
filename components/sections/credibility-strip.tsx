const facts = [
  { value: "22", unit: "Years", label: "Engineering & procurement experience under current leadership" },
  { value: "Cat. 1", unit: "", label: "Vendor status with Chevron Nigeria Ltd" },
  { value: "05", unit: "", label: "Core service lines across procurement and engineering" },
  { value: "Lagos", unit: "", label: "Nigeria-based, serving international oil companies" },
];

export function CredibilityStrip() {
  return (
    <section className="border-b border-[var(--color-border)]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[var(--color-border)] border-x border-[var(--color-border)]">
          {facts.map((fact) => (
            <div key={fact.label} className="px-6 py-10 border-b lg:border-b-0 border-[var(--color-border)]">
              <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold text-[var(--color-accent-light)]">
                {fact.value}
                {fact.unit && (
                  <span className="ml-1 text-base font-mono text-[var(--color-text-muted)] align-middle">
                    {fact.unit}
                  </span>
                )}
              </p>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)] leading-snug">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
