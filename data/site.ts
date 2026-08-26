// VERIFIED — recovered from the client's original site content
// (cached copies of mfventuresgroup.com/about-us, /contact-us; the live
// root domain has since been taken over by unrelated third-party content
// and is no longer the client's website). Email confirmed via screenshot
// of the live contact page footer, captured after domain access was
// restored — see CONTENT_REVIEW.md.

export const site = {
  name: "MF Ventures Services Limited",
  shortName: "MF Ventures",
  legalName: "MF Ventures Services Ltd Group",
  tagline: "Procurement and engineering support for the oil & gas industry",
  description:
    "At MF Ventures Services Ltd Group, we are dedicated to providing top-notch mechanical solutions to meet your diverse needs. With years of expertise in the industry, we take pride in our commitment to excellence and customer satisfaction.",
  url: "https://mfventuresgroup.com",
  logo: "/logo-full.png",

  contact: {
    address: {
      line1: "AVM Complex Building, Wing A, First Floor",
      line2: "KM 4 Lekki Epe Expressway, Ologolo, Lekki",
      city: "Lagos",
      country: "Nigeria",
    },
    phones: ["+234 803 794 7849", "+234 806 379 7722", "+234 806 393 7722"],
    email: "info@mfventuresgroup.com" as string | null,
    hours: "Mon – Sat: 7:00 – 18:00",
  },

  social: {
    // Icons existed on the legacy footer (Twitter/X, Pinterest, Facebook,
    // Instagram) but all linked to "#" placeholders — no real profiles
    // were ever confirmed. Left empty until the client supplies real links.
  },

  primaryCta: {
    label: "Request a Quote",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore Our Services",
    href: "/services",
  },
} as const;
