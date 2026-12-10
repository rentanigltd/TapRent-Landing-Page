export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-taprent",
    question: "What is TapRent?",
    answer:
      "TapRent is a real-estate technology platform built by TapRent Nig Ltd that connects property seekers, landlords, real-estate agents, and property service providers in one place—combining property discovery, inspection scheduling, tenancy workflows, legal document generation, and service-provider job opportunities.",
  },
  {
    id: "who-can-use",
    question: "Who can use TapRent?",
    answer:
      "TapRent is designed for four main groups: tenants and property seekers looking for residential, commercial, or land listings; landlords managing properties and tenants; real-estate agents publishing listings and coordinating inspections; and skilled property service providers seeking local job opportunities.",
  },
  {
    id: "how-to-find",
    question: "How do I find a property?",
    answer:
      "You can browse public listings directly from the Explore Properties page using keyword search and filters for property type, state, city, bedrooms, and price range. Selecting any listing opens its full details, fee breakdown, and upcoming inspection availability.",
  },
  {
    id: "registration-required",
    question: "Is registration required to browse properties?",
    answer:
      "No. Anyone can explore public property listings, view property details, and check upcoming inspection slot availability without creating an account. You only need an account when you want to save favourites, message a host, book an inspection, apply for tenancy, or list a property.",
  },
  {
    id: "landlords-and-agents",
    question: "Can landlords and agents list properties?",
    answer:
      "Yes. Registered landlords and real-estate agents can publish residential, commercial, office, warehouse, and land listings, configure inspection availability slots, review tenancy applications, and generate digital property documents.",
  },
  {
    id: "service-providers",
    question: "Can service providers find jobs on the platform?",
    answer:
      "Yes. Skilled tradespeople—such as plumbers, electricians, HVAC technicians, carpenters, and painters—can create a service-provider profile, browse local job requests by category and location, and submit proposals directly through the Job Plug workflow.",
  },
  {
    id: "how-inspections-work",
    question: "How do property inspections work?",
    answer:
      "Landlords and agents set available inspection dates and time slots on their listings. Prospective tenants can view upcoming slots on a property page, book an available slot once signed in, confirm attendance, and log property inventory checklists.",
  },
  {
    id: "charges",
    question: "Are there charges to use the platform?",
    answer:
      "Browsing public property listings is free. Certain platform services—such as inspection booking fees, optional listing boosts, advanced Match Alerts, or Job Plug access after any applicable trial period—carry clearly displayed fees processed via Paystack.",
  },
  {
    id: "verification",
    question: "How does verification work?",
    answer:
      "TapRent supports email and phone OTP verification, user profile KYC updates, and administrative review for account and service-provider applications. Verification status is displayed transparently on public profiles where applicable.",
  },
  {
    id: "contact-support",
    question: "How can I contact support?",
    answer:
      "You can reach our support team using the contact details in the website footer or through in-app support once signed in. For urgent listing or account concerns, signed-in users can also submit a report directly from any property or profile.",
  },
];

