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
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT (Abuja)",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  audience: string;
  summary: string;
  details: string;
  ctaLabel: string;
  ctaHref: string;
}

export const OUR_SERVICES: ServiceItem[] = [
  {
    id: "list-manage-market",
    title: "List, manage & market your properties with ease",
    shortTitle: "List, manage & market properties",
    audience: "Landlords & Agents",
    summary:
      "Publish residential, commercial, short-let, or land listings in minutes and boost high-priority units into the spotlight.",
    details:
      "Upload photos, set transparent fee breakdowns, manage multi-unit apartments, revalidate availability in one click, and promote featured listings to active property seekers across Nigeria.",
    ctaLabel: "Get Your Properties in the Spotlight Today!",
    ctaHref: "/#get-started",
  },
  {
    id: "refer-and-earn",
    title: "Refer & earn unlimitedly",
    shortTitle: "Refer & earn unlimitedly",
    audience: "Everyone on TapRent",
    summary:
      "Share your personal TapRent referral code with friends, agents, landlords, and artisans and earn rewards on every qualifying activity.",
    details:
      "Track your referrals and earnings directly from your TapRent wallet with transparent ledger records and straightforward payouts.",
    ctaLabel: "Create Your Free Account Now!",
    ctaHref: "/#get-started",
  },
  {
    id: "direct-job-offers",
    title: "Get direct job offers as a professional",
    shortTitle: "Get direct job offers as a pro",
    audience: "Service Providers & Artisans",
    summary:
      "Receive direct property maintenance requests and browse verified local jobs in plumbing, electrical, HVAC, carpentry, painting, and more.",
    details:
      "Build a verified artisan profile, showcase your certifications and ratings, submit proposals via Job Plug, and chat directly with property owners and tenants.",
    ctaLabel: "Join as a Service Provider",
    ctaHref: "/#get-started",
  },
  {
    id: "manage-tenants",
    title: "Manage your tenants with ease",
    shortTitle: "Manage your tenants with ease",
    audience: "Landlords & Property Managers",
    summary:
      "Organise active leases, rent histories, service tickets, and tenant communications in one structured portal.",
    details:
      "Review tenancy applications, track active units, receive tenant maintenance tickets with full context, and keep every lease record accessible whenever you need it.",
    ctaLabel: "Create Your Free Account Now!",
    ctaHref: "/#get-started",
  },
  {
    id: "property-match-alerts",
    title: "Set property match alerts",
    shortTitle: "Set property match alerts",
    audience: "Tenants & Property Seekers",
    summary:
      "Tell TapRent your preferred state, city, property type, purpose, and budget—get instant alerts the moment a matching listing goes live.",
    details:
      "Stop scrolling endlessly. Configure match alerts for rent, sale, or short-let listings and be first to book an inspection when new properties match your criteria.",
    ctaLabel: "Explore Properties Now",
    ctaHref: "/properties",
  },
  {
    id: "get-hired-as-agent",
    title: "Get hired as an agent",
    shortTitle: "Get hired as an agent",
    audience: "Real-Estate Agents",
    summary:
      "Showcase your verified agency profile, active portfolio, and client reviews so landlords and seekers hire you directly.",
    details:
      "Stand out in the TapRent Agent Directory, coordinate batch inspection schedules, and grow your client pipeline without losing leads in scattered chats.",
    ctaLabel: "Create Your Free Account Now!",
    ctaHref: "/#get-started",
  },
  {
    id: "hire-verified-agent",
    title: "Hire a verified agent",
    shortTitle: "Hire a verified agent",
    audience: "Landlords & Property Seekers",
    summary:
      "Find KYC-verified real-estate agents by location, view their active listings and ratings, and message them securely in-app.",
    details:
      "Work with accountable professionals whose verification status, office details, and past client reviews are visible upfront.",
    ctaLabel: "Explore Verified Listings",
    ctaHref: "/properties",
  },
  {
    id: "lawyers-legal-documents",
    title: "Connect with lawyers & generate legal documents",
    shortTitle: "Lawyers & legal documents",
    audience: "Landlords, Agents & Tenants",
    summary:
      "Generate tenancy agreements, notices to quit, notices of owner's intention, and final notices reviewed and stamped by licensed legal practitioners.",
    details:
      "Pay-as-you-go with transparent split legal and platform fees—no advance credit bundles required. TapRent connects you with independent legal practitioners for review and stamping.",
    ctaLabel: "Create Your Free Account Now!",
    ctaHref: "/#get-started",
  },
  {
    id: "estate-document-vault",
    title: "Manage your estate documents in one place",
    shortTitle: "Manage estate documents",
    audience: "Landlords, Agents & Tenants",
    summary:
      "Keep rent receipts, property inventory checklists, guarantor forms, and stamped tenancy agreements securely stored in your Document Vault.",
    details:
      "Access verified digital records anytime from your account so neither landlords nor tenants lose critical proof of payment or lease terms.",
    ctaLabel: "Create Your Free Account Now!",
    ctaHref: "/#get-started",
  },
  {
    id: "verified-inspections",
    title: "Schedule & track verified property inspections",
    shortTitle: "Verified property inspections",
    audience: "Tenants, Landlords & Agents",
    summary:
      "Book real inspection time slots online with escrow-protected fees, dual attendance confirmation, and post-inspection property accuracy ratings.",
    details:
      "No more wasted trips or unclear meeting times. Both host and seeker confirm attendance on one unified calendar.",
    ctaLabel: "Explore Properties",
    ctaHref: "/properties",
  },
];

export interface CustomerReviewItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
}

export const CUSTOMER_REVIEWS: CustomerReviewItem[] = [
  {
    id: "rev-1",
    name: "Tunde Adebayo",
    role: "Tenant",
    location: "Lekki, Lagos",
    rating: 5,
    quote:
      "I set a property match alert for a 2-bedroom apartment in Lekki and booked an inspection the same week. Seeing the full fee breakdown upfront saved me days of back-and-forth.",
  },
  {
    id: "rev-2",
    name: "Chidinma Okafor",
    role: "Landlord",
    location: "Wuse II, Abuja",
    rating: 5,
    quote:
      "Managing my tenants, rent receipts, and lawyer-reviewed tenancy agreements from one portal has completely removed the paperwork headaches I used to deal with.",
  },
  {
    id: "rev-3",
    name: "Ibrahim Musa",
    role: "Verified Agent",
    location: "Ikeja, Lagos",
    rating: 5,
    quote:
      "Boosting my listings on TapRent put my duplexes in front of serious clients fast. The scheduled inspection slots mean I only meet verified prospects who are ready to view.",
  },
  {
    id: "rev-4",
    name: "Samuel Eze",
    role: "HVAC & Electrical Pro",
    location: "Port Harcourt, Rivers",
    rating: 5,
    quote:
      "Through TapRent Job Plug, I started getting direct job offers from landlords and estate managers in my area. My ratings and completed jobs keep bringing repeat work.",
  },
  {
    id: "rev-5",
    name: "Amina Bello",
    role: "Property Seeker",
    location: "Gwarinpa, Abuja",
    rating: 5,
    quote:
      "Having escrow protection on inspection fees and verified agent profiles gave me real peace of mind while relocating to Abuja.",
  },
];

export interface SeoStatePageConfig {
  slug: string;
  name: string;
  apiState: string;
  popularAreas: string[];
}

export const SEO_STATE_PAGES: SeoStatePageConfig[] = [
  { slug: "lagos", name: "Lagos", apiState: "Lagos", popularAreas: ["Lekki", "Yaba", "Ikeja", "Victoria Island", "Ikoyi", "Surulere"] },
  { slug: "abuja", name: "Abuja (FCT)", apiState: "FCT", popularAreas: ["Wuse II", "Gwarinpa", "Maitama", "Garki", "Lugbe", "Jahi"] },
  { slug: "rivers", name: "Rivers", apiState: "Rivers", popularAreas: ["GRA Phase 2", "Rumuola", "Trans-Amadi", "Peter Odili Road"] },
  { slug: "ogun", name: "Ogun", apiState: "Ogun", popularAreas: ["Abeokuta", "Mowe", "Arepo", "Magboro", "Ogijo", "Ota"] },
  { slug: "oyo", name: "Oyo", apiState: "Oyo", popularAreas: ["Bodija", "Ring Road", "Akobo", "Jericho", "Oluyole"] },
  { slug: "enugu", name: "Enugu", apiState: "Enugu", popularAreas: ["Independence Layout", "New Haven", "GRA", "Trans-Ekulu"] },
  { slug: "kano", name: "Kano", apiState: "Kano", popularAreas: ["Nassarawa GRA", "Tarauni", "Bompai", "Kano Municipal"] },
  { slug: "kaduna", name: "Kaduna", apiState: "Kaduna", popularAreas: ["Barnawa", "Malali", "Ungwan Rimi", "Sabon Tasha"] },
  { slug: "edo", name: "Edo", apiState: "Edo", popularAreas: ["GRA Benin", "Ugbowo", "Sapele Road", "Airport Road"] },
  { slug: "delta", name: "Delta", apiState: "Delta", popularAreas: ["Asaba", "Warri", "Effurun", "Okpanam"] },
  { slug: "anambra", name: "Anambra", apiState: "Anambra", popularAreas: ["Awka", "Onitsha", "Nnewi", "GRA Awka"] },
  { slug: "akwa-ibom", name: "Akwa Ibom", apiState: "Akwa Ibom", popularAreas: ["Ewet Housing", "Shelter Afrique", "Uyo", "Oron Road"] },
];

