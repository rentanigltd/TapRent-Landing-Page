export interface ProblemItem {
  id: string;
  challenge: string;
  solutionTitle: string;
  description: string;
  capability: string;
}

export interface PersonaItem {
  id: string;
  anchor: string;
  role: string;
  headline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  audience: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
}

export const PROBLEMS: ProblemItem[] = [
  {
    id: "discovery",
    challenge: "Finding a suitable property shouldn't feel overwhelming.",
    solutionTitle: "Structured property discovery",
    description:
      "Filter real listings by state, city, area, property type, budget, and key features so you spend time comparing viable options instead of chasing unclear leads.",
    capability: "Public search, filters & Match Alerts",
  },
  {
    id: "management",
    challenge: "Managing rental relationships shouldn't be fragmented.",
    solutionTitle: "Organised tenancies and records",
    description:
      "Track tenancy applications, keep inspection inventory logs, and generate digital rent receipts and notices in one structured workspace.",
    capability: "Tenancy workflow & Document Vault",
  },
  {
    id: "professionals",
    challenge: "Property professionals need clearer ways to reach clients.",
    solutionTitle: "Built-in visibility for agents",
    description:
      "Publish residential, commercial, or land listings, set structured inspection availability slots, and communicate directly with prospective clients.",
    capability: "Agent profiles, listings & booking slots",
  },
  {
    id: "services",
    challenge: "Finding skilled property service providers shouldn't rely on guesswork.",
    solutionTitle: "A connected ecosystem of artisans",
    description:
      "Discover trade professionals by category and state—from plumbing and electrical work to HVAC—or post property service jobs and review proposals.",
    capability: "Service Provider Directory & Job Plug",
  },
];

export const PERSONAS: PersonaItem[] = [
  {
    id: "tenants",
    anchor: "for-tenants",
    role: "Tenants & Property Seekers",
    headline: "Find a home with clearer details from day one.",
    description:
      "Browse public listings without creating an account, compare transparent fee breakdowns, view upcoming inspection slots, and connect directly with landlords or agents when you are ready.",
    highlights: [
      "Search by location, budget, and property attributes",
      "View transparent fee breakdowns where provided",
      "Book inspections and track tenancy applications in-app",
    ],
    ctaLabel: "Explore Properties",
    ctaHref: "/properties",
  },
  {
    id: "landlords",
    anchor: "for-landlords",
    role: "Landlords",
    headline: "Manage your properties and tenant relationships in one place.",
    description:
      "Advertise available properties, review incoming tenancy applications, coordinate inspections, and keep essential rental documents organised across every unit.",
    highlights: [
      "Publish and update residential, commercial, or land listings",
      "Review applications and maintain tenancy history",
      "Issue digital rent receipts and property inventory logs",
    ],
    ctaLabel: "List a Property",
    ctaHref: "#get-started",
  },
  {
    id: "agents",
    anchor: "for-agents",
    role: "Real-Estate Agents",
    headline: "Grow your real-estate business with structured tools.",
    description:
      "Build a public agent profile, manage inspection slots in batches, respond to property enquiries in-app, and showcase listings to active seekers.",
    highlights: [
      "Dedicated public agent profile and listing portfolio",
      "Batch inspection slot scheduling and booking confirmations",
      "Direct in-app messaging with prospective tenants and landlords",
    ],
    ctaLabel: "Join as an Agent",
    ctaHref: "#get-started",
  },
  {
    id: "service-providers",
    anchor: "for-service-providers",
    role: "Service Providers & Artisans",
    headline: "Find real property service opportunities near you.",
    description:
      "TapRent connects skilled tradespeople—plumbers, electricians, HVAC technicians, carpenters, and more—with property owners and tenants who need dependable work.",
    highlights: [
      "Discover local job listings by trade category and state",
      "Submit proposals and manage job progress transparently",
      "Build a public profile with certifications and client reviews",
    ],
    ctaLabel: "Find Opportunities",
    ctaHref: "#get-started",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: "01",
    title: "Discover what you need",
    description:
      "Browse public property listings by location, type, and budget—no account required to explore listings and view details.",
  },
  {
    number: "02",
    title: "Connect with the right person",
    description:
      "Create an account when you are ready to message a landlord, agent, or service provider directly inside the platform.",
  },
  {
    number: "03",
    title: "Inspect and take the next step",
    description:
      "Choose an available inspection slot, confirm attendance, and submit a tenancy application or job proposal with clear records.",
  },
  {
    number: "04",
    title: "Keep your records organised",
    description:
      "Access property inventory checklists, rent receipts, and tenancy documents whenever you need them.",
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "inspections",
    title: "Structured Property Inspections",
    description:
      "Hosts publish real time slots so seekers can view upcoming availability, book inspections, and log property inventory checklists.",
    audience: "Tenants, Landlords & Agents",
  },
  {
    id: "documents",
    title: "Document Vault & Digital Receipts",
    description:
      "Generate and download property inventory checklists, rent receipts, and formal notices—with legal practitioner review workflows built into the platform.",
    audience: "Landlords, Agents & Tenants",
  },
  {
    id: "job-plug",
    title: "Service Provider Directory & Job Plug",
    description:
      "Browse tradespeople by category and state or post maintenance and installation jobs for verified service providers to apply.",
    audience: "Property Owners & Artisans",
  },
  {
    id: "messaging",
    title: "Direct In-App Messaging",
    description:
      "Keep property enquiries, agent scouting conversations, and service requests organised in dedicated threads instead of scattered chats.",
    audience: "All Platform Users",
  },
  {
    id: "match-alerts",
    title: "Saved Listings & Match Alerts",
    description:
      "Favourite properties to compare later and configure multi-criteria alerts to get notified when matching listings arrive.",
    audience: "Tenants & Property Seekers",
  },
  {
    id: "reviews",
    title: "Ratings & Reviews",
    description:
      "Eligible users can leave structured ratings and reviews on listings, agents, landlords, and service providers to support informed decisions.",
    audience: "All Platform Users",
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "verification",
    title: "Account & Profile Verification",
    description:
      "Supports email and phone OTP verification, profile KYC updates, and admin review workflows for accounts and service-provider profiles.",
  },
  {
    id: "payments",
    title: "Payment Processing via Paystack",
    description:
      "Supported platform fees, wallet top-ups, and service subscriptions are processed through Paystack with transaction verification and ledger records.",
  },
  {
    id: "privacy",
    title: "Sanitized Public Profiles",
    description:
      "Public landlord and agent views expose only safe professional information and active listing counts—never bank details or private KYC numbers.",
  },
  {
    id: "moderation",
    title: "Reporting & Moderation",
    description:
      "Signed-in users can report suspicious listings, accounts, or reviews for investigation by the moderation team.",
  },
];

export const LISTING_TYPE_OPTIONS = [
  { value: "", label: "All property types" },
  { value: "apartment", label: "Apartment" },
  { value: "house", label: "House" },
  { value: "duplex", label: "Duplex" },
  { value: "land", label: "Land" },
  { value: "office", label: "Office Space" },
  { value: "commercial", label: "Commercial" },
  { value: "warehouse", label: "Warehouse" },
] as const;

export const NIGERIAN_STATES = [
  "Lagos",
  "Abuja",
  "Rivers",
  "Ogun",
  "Oyo",
  "Enugu",
  "Kano",
  "Kaduna",
  "Edo",
  "Delta",
  "Anambra",
  "Akwa Ibom",
] as const;

