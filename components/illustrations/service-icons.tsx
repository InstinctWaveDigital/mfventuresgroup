type IconProps = { className?: string };

const common = {
  fill: "none",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Procurement Support — crate with a checkmark */
export function ProcurementIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" {...common} stroke="currentColor" className={className}>
      <path d="M6 16 L24 8 L42 16 L24 24 Z" />
      <path d="M6 16 V32 L24 40 L42 32 V16" />
      <path d="M24 24 V40" />
      <path d="M18 27 L22.5 31.5 L31 22" />
    </svg>
  );
}

/** Engineering Support for IOCs — turbine / gear with flame */
export function TurbineIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" {...common} stroke="currentColor" className={className}>
      <circle cx="20" cy="24" r="10" />
      <circle cx="20" cy="24" r="3.5" />
      <path d="M20 8 V14 M20 34 V40 M4 24 H10 M30 24 H36" />
      <path d="M9 13 L13 17 M31 31 L27 27 M31 13 L27 17 M9 35 L13 31" />
      <path d="M36 32 C36 28 40 27 40 23 C42 27 44 29 40 34 C39 35 36 34.5 36 32Z" />
    </svg>
  );
}

/** Heavy Lifting Equipment — crane hook */
export function CraneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" {...common} stroke="currentColor" className={className}>
      <path d="M6 40 H26" />
      <path d="M10 40 V16 L34 8" />
      <path d="M20 16 H40 L34 8" />
      <line x1="34" y1="16" x2="34" y2="26" strokeDasharray="2.5 3" />
      <path d="M30 26 Q34 34 38 26" />
    </svg>
  );
}

/** General Engineering Contracting — blueprint / ruler & pencil */
export function BlueprintIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" {...common} stroke="currentColor" className={className}>
      <rect x="7" y="7" width="34" height="34" rx="1" />
      <path d="M7 30 L18 19 L24 25 L34 15" />
      <circle cx="34" cy="15" r="2" />
      <path d="M13 13 H15 M13 17 H15 M13 21 H15" />
    </svg>
  );
}

/** Project Handling — clipboard with a checklist */
export function ClipboardIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" {...common} stroke="currentColor" className={className}>
      <rect x="10" y="9" width="28" height="34" rx="2" />
      <rect x="17" y="6" width="14" height="6" rx="1.5" />
      <path d="M16 22 L19 25 L25 18" />
      <line x1="16" y1="32" x2="32" y2="32" />
      <line x1="16" y1="37" x2="28" y2="37" />
    </svg>
  );
}

export const serviceIcons = {
  "procurement-support": ProcurementIcon,
  "engineering-support-ioc": TurbineIcon,
  "heavy-lifting-equipment": CraneIcon,
  "general-engineering-contracting": BlueprintIcon,
  "project-handling": ClipboardIcon,
} as const;
