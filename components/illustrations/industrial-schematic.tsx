/**
 * Original technical schematic illustration — industrial storage tanks,
 * connecting pipework, and a gantry crane, rendered as engineering-drawing
 * style line art with dimension marks and callout labels. Built specifically
 * for this site (not a stock photo or third-party asset) to give the hero
 * section real visual weight while sitting on the "blueprint" design
 * language already established elsewhere on the site.
 */
export function IndustrialSchematic({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ground line */}
      <line x1="40" y1="480" x2="600" y2="480" stroke="var(--color-border-strong)" strokeWidth="1.5" />

      {/* Dimension line above ground */}
      <line x1="40" y1="500" x2="600" y2="500" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="40" y1="494" x2="40" y2="506" stroke="var(--color-border)" strokeWidth="1" />
      <line x1="600" y1="494" x2="600" y2="506" stroke="var(--color-border)" strokeWidth="1" />

      {/* Storage tank 1 */}
      <g>
        <ellipse cx="130" cy="330" rx="70" ry="16" stroke="var(--color-brand)" strokeWidth="2.5" />
        <path d="M60 330 V420 A70 16 0 0 0 200 420 V330" stroke="var(--color-brand)" strokeWidth="2.5" />
        <ellipse cx="130" cy="420" rx="70" ry="16" stroke="var(--color-brand)" strokeWidth="2.5" />
        <line x1="130" y1="314" x2="130" y2="300" stroke="var(--color-brand)" strokeWidth="2.5" />
        <circle cx="130" cy="294" r="6" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
      </g>

      {/* Storage tank 2 (smaller) */}
      <g>
        <ellipse cx="270" cy="360" rx="48" ry="12" stroke="var(--color-brand-light)" strokeWidth="2.5" />
        <path d="M222 360 V430 A48 12 0 0 0 318 430 V360" stroke="var(--color-brand-light)" strokeWidth="2.5" />
        <ellipse cx="270" cy="430" rx="48" ry="12" stroke="var(--color-brand-light)" strokeWidth="2.5" />
      </g>

      {/* Connecting pipework */}
      <path
        d="M200 400 H235 V380 H300 V420 H360"
        stroke="var(--color-accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="235" cy="390" r="5" fill="var(--color-accent)" />
      <circle cx="300" cy="400" r="5" fill="var(--color-accent)" />

      {/* Valve wheel */}
      <g transform="translate(360,420)">
        <circle r="14" stroke="var(--color-accent)" strokeWidth="2.5" />
        <line x1="-14" y1="0" x2="14" y2="0" stroke="var(--color-accent)" strokeWidth="2" />
        <line x1="0" y1="-14" x2="0" y2="14" stroke="var(--color-accent)" strokeWidth="2" />
        <line x1="14" y1="0" x2="40" y2="0" stroke="var(--color-accent)" strokeWidth="3" />
      </g>

      {/* Gantry crane structure */}
      <g stroke="var(--color-text-muted)" strokeWidth="2.5" strokeLinecap="round">
        <line x1="440" y1="480" x2="440" y2="140" />
        <line x1="560" y1="480" x2="560" y2="180" />
        <line x1="440" y1="140" x2="580" y2="140" />
        <line x1="440" y1="140" x2="470" y2="170" />
        <line x1="470" y1="170" x2="440" y2="200" />
        <line x1="470" y1="170" x2="560" y2="180" />
      </g>
      {/* Crane hook + line */}
      <line x1="500" y1="170" x2="500" y2="260" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M494 260 q6 14 12 0" stroke="var(--color-accent)" strokeWidth="2.5" fill="none" />

      {/* Callout labels (mono, technical) */}
      <g fontFamily="var(--font-mono)" fontSize="11" fill="var(--color-text-muted)" letterSpacing="0.5">
        <text x="95" y="280">TANK-01</text>
        <line x1="130" y1="286" x2="130" y2="310" stroke="var(--color-border-strong)" strokeWidth="1" />
        <text x="235" y="300">TANK-02</text>
        <line x1="270" y1="306" x2="270" y2="345" stroke="var(--color-border-strong)" strokeWidth="1" />
        <text x="370" y="405">VALVE-A</text>
        <text x="470" y="130">GANTRY-01</text>
      </g>

      {/* Corner tick marks, echoing the site's title-block motif */}
      <path d="M20 20 H60 M20 20 V60" stroke="var(--color-accent)" strokeWidth="1.5" opacity="0.6" />
      <path d="M620 540 H580 M620 540 V500" stroke="var(--color-accent)" strokeWidth="1.5" opacity="0.6" />
    </svg>
  );
}
