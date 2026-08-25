// VERIFIED — condensed and restructured from the client's original five
// service pages (recovered cached copies of mfventuresgroup.com/services/*).
// Capability descriptions are paraphrased for the new site's tone but the
// underlying claims and scope are preserved from the source pages.

export type ServiceCapability = {
  title: string;
  description: string;
};

export type Service = {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  capabilities: ServiceCapability[];
  industries: string[];
};

export const services: Service[] = [
  {
    id: "procurement-support",
    slug: "procurement-support",
    number: "01",
    title: "Procurement Support",
    shortDescription:
      "Strategic sourcing and procurement management for oil & gas materials and equipment.",
    description:
      "End-to-end procurement support for the oil and gas industry — from supplier identification through to delivery — built to keep sourcing efficient, cost-effective and on schedule.",
    capabilities: [
      {
        title: "Supplier Identification",
        description:
          "An extensive network of vetted local and international vendors covering oil & gas equipment, materials and services.",
      },
      {
        title: "Vendor Qualification",
        description:
          "Verification of supplier certifications, track record, financial stability and compliance before they're brought into a project.",
      },
      {
        title: "RFQ Management",
        description:
          "Preparation and issuance of requests for quotation with clearly defined scope, so bids come back accurate and comparable.",
      },
      {
        title: "Bid Evaluation & Negotiation",
        description:
          "Structured comparison of price, lead time and suitability, followed by negotiation to secure favourable contract terms.",
      },
      {
        title: "Purchase Order Management",
        description:
          "Ownership of the PO lifecycle from placement through delivery, coordinated with suppliers and logistics partners.",
      },
      {
        title: "Expediting",
        description:
          "Active order-status monitoring to keep suppliers accountable to agreed delivery schedules and prevent slippage.",
      },
      {
        title: "Quality Control & Inspection",
        description:
          "Pre-shipment inspection and quality checks to confirm delivered materials meet the specified standard.",
      },
      {
        title: "Supply Chain Optimization",
        description:
          "Review of existing procurement processes to reduce lead times and cost while holding the quality bar.",
      },
    ],
    industries: ["Oil & Gas", "Energy"],
  },
  {
    id: "engineering-support-ioc",
    slug: "engineering-support-international-oil-companies",
    number: "02",
    title: "Engineering Support for International Oil Companies",
    shortDescription:
      "Installation and servicing of gas plants, generators and turbines for IOC operations.",
    description:
      "Engineering support built around the equipment that keeps oil & gas operations running — gas plants, generators and turbines — from installation through ongoing maintenance.",
    capabilities: [
      {
        title: "Gas Plant Installation & Commissioning",
        description:
          "End-to-end support from site assessment through commissioning, aligned to industry standards.",
      },
      {
        title: "Preventive & Corrective Maintenance",
        description:
          "Routine inspection and maintenance to reduce breakdown risk, plus prompt corrective response when issues arise.",
      },
      {
        title: "Turbine Installation & Overhaul",
        description:
          "Installation and overhaul of gas and steam turbines, with precise alignment, calibration and testing.",
      },
      {
        title: "Generator Servicing & Load Testing",
        description:
          "Fuel system checks, electrical inspection and load testing to keep power supply reliable.",
      },
      {
        title: "Equipment Refurbishment & Upgrades",
        description:
          "Upgrades aligned to current industry standards to extend equipment lifespan and improve efficiency.",
      },
      {
        title: "Onsite Technical Support",
        description:
          "Engineering presence on-site for complex installations and critical maintenance work.",
      },
      {
        title: "Equipment Performance Monitoring",
        description:
          "Remote monitoring and diagnostics to flag issues early and keep equipment running at optimal efficiency.",
      },
    ],
    industries: ["Oil & Gas", "Energy", "Power Generation"],
  },
  {
    id: "heavy-lifting-equipment",
    slug: "heavy-lifting-equipment",
    number: "03",
    title: "Heavy Lifting Equipment Support",
    shortDescription:
      "Rental, installation and technical support for heavy lifting equipment on oil & gas sites.",
    description:
      "Engineering support centred on heavy lifting equipment for the oil and gas industry — equipment selection, rental, installation, operator training and ongoing maintenance.",
    capabilities: [
      {
        title: "Heavy Lifting Equipment Rental",
        description:
          "A maintained fleet spanning cranes, hoists, gantries and jacks, sized to the project.",
      },
      {
        title: "Equipment Selection & Consultation",
        description:
          "Assessment of operational environment and project scope to recommend the right equipment for the job.",
      },
      {
        title: "Installation & Setup",
        description:
          "On-site installation by qualified technicians and engineers, with safety protocols followed throughout.",
      },
      {
        title: "Operator Training",
        description:
          "Training programs that build competent, confident operators and reduce accident and downtime risk.",
      },
      {
        title: "Equipment Maintenance & Support",
        description:
          "Ongoing maintenance to keep equipment in peak condition and reduce unplanned downtime.",
      },
      {
        title: "Custom Engineering Solutions",
        description:
          "Design and fabrication of specialized lifting systems for non-standard lifting challenges.",
      },
      {
        title: "Compliance & Safety Standards",
        description:
          "Equipment and process aligned to local and international safety regulation throughout its lifecycle.",
      },
    ],
    industries: ["Oil & Gas", "Industrial"],
  },
  {
    id: "general-engineering-contracting",
    slug: "general-engineering-contracting",
    number: "04",
    title: "General Engineering Contracting Support",
    shortDescription:
      "Project management, design and construction support for international oil company projects.",
    description:
      "General engineering contracting support built for international oil companies — spanning project management, design, procurement, construction and post-project maintenance.",
    capabilities: [
      {
        title: "Project Management",
        description:
          "Oversight and coordination across planning, execution and completion, held to schedule and budget.",
      },
      {
        title: "Engineering Design",
        description:
          "Design services built to client requirements and to relevant industry standards.",
      },
      {
        title: "Procurement & Supply Chain Management",
        description:
          "Materials and equipment sourcing handled for timely, cost-effective delivery.",
      },
      {
        title: "Construction & Installation",
        description:
          "Oversight of construction and installation phases, from infrastructure work to offshore installation.",
      },
      {
        title: "HSE Compliance",
        description:
          "Regulatory compliance and safety measures built into the workforce and the operation.",
      },
      {
        title: "Quality Control & Assurance",
        description:
          "Rigorous QA processes to hold workmanship and delivery to a consistent standard.",
      },
      {
        title: "Testing & Commissioning",
        description:
          "Thorough system and equipment testing ahead of handover to minimize post-handover issues.",
      },
      {
        title: "Maintenance & Support",
        description:
          "Ongoing post-project support to keep assets performing and extend infrastructure lifespan.",
      },
    ],
    industries: ["Oil & Gas", "Energy", "Government"],
  },
  {
    id: "project-handling",
    slug: "project-handling",
    number: "05",
    title: "Project Handling",
    shortDescription:
      "Dedicated project management across planning, execution and delivery.",
    description:
      "Project management built around meticulous planning, transparent communication and disciplined execution — spanning oil & gas, construction and engineering work.",
    capabilities: [
      {
        title: "Comprehensive Planning",
        description:
          "Feasibility studies, risk assessment and resource planning behind every project plan.",
      },
      {
        title: "Agile Methodology",
        description:
          "An adaptable approach that keeps projects on track through changing circumstances.",
      },
      {
        title: "Effective Communication",
        description:
          "Clear channels between team, stakeholders and client throughout the project lifecycle.",
      },
      {
        title: "Resource Optimization",
        description:
          "Disciplined budget and resource allocation without compromising on quality.",
      },
      {
        title: "Risk Management",
        description:
          "Proactive risk identification with contingency plans to limit impact.",
      },
      {
        title: "Quality Assurance",
        description:
          "QA processes built to meet or exceed industry standards and client expectations.",
      },
      {
        title: "Stakeholder Engagement",
        description:
          "Active stakeholder involvement in decision-making across the project lifecycle.",
      },
      {
        title: "Post-Project Evaluation",
        description:
          "Structured evaluation after completion to capture lessons for future projects.",
      },
    ],
    industries: ["Oil & Gas", "Construction", "Engineering"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}
