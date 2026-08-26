// VERIFIED — read directly off the certificate graphic, confirmed via
// screenshot of the live About page after domain access was restored.
// See CONTENT_REVIEW.md and public/images/certifications/ for the source
// images (screenshot-resolution; request the original file from the
// client for a print-quality version).

export type Certification = {
  id: string;
  standard: string;
  certificateNumber: string;
  scope: string[];
  issueDate: string;
  expiryDate: string;
  status: "confirmed" | "pending-confirmation";
  certificateImage: string;
  badgeImage: string;
};

export const certifications: Certification[] = [
  {
    id: "iso-9001-2015",
    standard: "ISO 9001:2015 — Quality Management Systems",
    certificateNumber: "0120215277",
    scope: [
      "Major Equipment / Material Supply Services",
      "Heavy Duty Equipment Hire & Leasing",
    ],
    issueDate: "2023-09-26",
    expiryDate: "2026-09-25",
    status: "confirmed",
    certificateImage: "/images/certifications/iso-9001-certificate.png",
    badgeImage: "/images/certifications/iso-9001-badge.png",
  },
];
