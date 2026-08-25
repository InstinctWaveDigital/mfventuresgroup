// Derived strictly from the industries named across the five verified
// service pages — no sectors invented beyond what the source content
// supports.

export type Industry = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

export const industries: Industry[] = [
  {
    id: "oil-gas",
    slug: "oil-gas",
    name: "Oil & Gas",
    description:
      "Procurement and engineering support for international oil companies operating in Nigeria, including a Category 1 vendor relationship with Chevron Nigeria Ltd.",
  },
  {
    id: "energy",
    slug: "energy",
    name: "Energy & Power Generation",
    description:
      "Installation, servicing and load testing of generators and turbines supporting power generation operations.",
  },
  {
    id: "industrial",
    slug: "industrial",
    name: "Industrial",
    description:
      "Heavy lifting equipment, rental fleet management and technical support for industrial site operations.",
  },
];

export function getIndustryBySlug(slug: string) {
  return industries.find((i) => i.slug === slug);
}
