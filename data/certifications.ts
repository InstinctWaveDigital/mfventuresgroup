// The legacy About page displayed an ISO certification graphic
// (filename: "ISO-certificate-MF-VENTURES-SERVICES-LTD.png") but the
// specific ISO standard, scope and certifying body were not legible/stated
// in the recovered content. Flagged for client confirmation — see
// CONTENT_REVIEW.md. Not asserting a specific standard until confirmed.

export type Certification = {
  id: string;
  name: string;
  status: "confirmed" | "pending-confirmation";
};

export const certifications: Certification[] = [
  {
    id: "iso-cert",
    name: "ISO Certification (standard pending confirmation)",
    status: "pending-confirmation",
  },
];
