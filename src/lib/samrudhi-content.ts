export const COMPANY = {
  name: "SAMRUDHI CONSTRUCTIONS",
  tagline: "Building Dreams • Creating Value",
  contactName: "Yashwant Jadhav",
  phone: "9620025346",
  phoneInternational: "+919620025346",
  whatsappUrl: "https://wa.me/919620025346",
  coverage: "Across Karnataka",
} as const;

export const SPECIFICATION_CATEGORIES = [
  "Design and Development",
  "Structure",
  "Kitchen",
  "Bathroom",
  "Plumbing",
  "Doors and Windows",
  "Painting",
  "Flooring",
  "Electrical",
  "Elevation Cost",
  "Miscellaneous",
] as const;

export type SpecificationCategory = (typeof SPECIFICATION_CATEGORIES)[number];

export const HERO_SLIDE_INTERVAL_MS = 4500;

export const SERVICE_CATALOG = [
  {
    slug: "residential-house-construction",
    title: "Residential House Construction",
    description: "Explore a home-building brief shaped around your plans, plot, and priorities.",
  },
  {
    slug: "commercial-building-construction",
    title: "Commercial Building Construction",
    description: "Discuss a construction scope for your planned commercial space.",
  },
  {
    slug: "apartment-construction",
    title: "Apartment Construction",
    description: "Share your apartment project needs and discuss a suitable next step.",
  },
  {
    slug: "turnkey-construction",
    title: "Turnkey Construction",
    description: "Bring your home's planning and construction conversation together.",
  },
  {
    slug: "jcb-excavation",
    title: "JCB & Excavation",
    description: "Discuss excavation and earthwork needs for your project.",
  },
  {
    slug: "ready-mix-concrete",
    title: "Ready Mix Concrete",
    description: "Talk through ready mix concrete requirements for your build.",
  },
  {
    slug: "layout-development",
    title: "Layout Development",
    description: "Professional land planning and residential layout development services.",
  },
  {
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    description: "Plan the next phase of an existing home or workspace.",
  },
] as const;

export type ServiceSlug = (typeof SERVICE_CATALOG)[number]["slug"];

export const PACKAGES = [
  {
    id: "basic",
    name: "Basic",
    description: "A practical starting point for discussing your construction brief.",
    pricePerSqFt: null,
  },
  {
    id: "premium",
    name: "Premium",
    description: "A balanced conversation around your priorities and project scope.",
    pricePerSqFt: null,
  },
  {
    id: "elite",
    name: "Elite",
    description: "A more tailored brief shaped around your planned home.",
    pricePerSqFt: null,
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "A bespoke planning conversation for a distinctive home.",
    pricePerSqFt: null,
  },
] as const;

export const PROJECT_CATEGORIES = [
  "Residential",
  "Commercial",
  "Apartments",
  "Layout Development",
  "Other Projects",
] as const;

export const PROCESS_STEPS = [
  "Raise a Request",
  "Meet Our Expert",
  "Confirm Project",
  "Receive Designs",
  "Track Construction",
  "Final Handover",
] as const;

export const FAQS = [
  {
    question: "Where does Samrudhi Constructions work?",
    answer: "Samrudhi Constructions serves projects across Karnataka. Share your project location in the quotation form so the team can respond to your enquiry.",
  },
  {
    question: "What types of construction work can I ask about?",
    answer: "You can enquire about residential and rental houses, commercial construction, turnkey construction, JCB and excavation, ready mix concrete, layout development, and renovation or remodeling.",
  },
  {
    question: "How much does construction cost per square foot?",
    answer: "Samrudhi’s current package rates have not yet been confirmed. Submit your project details or call the team for an up-to-date discussion; no unconfirmed rate is shown here.",
  },
  {
    question: "What materials are included in each package?",
    answer: "Package specifications are being confirmed by the company. The comparison lists every category so the final materials and inclusions can be added once approved.",
  },
  {
    question: "Can I discuss a different number of floors or a rental build?",
    answer: "Yes. Include the construction type and planned floor count in your enquiry so the team can understand your brief.",
  },
  {
    question: "How do I begin a project discussion?",
    answer: "Share your contact details, location, plot size, construction type, floor count, and estimated budget in the quotation form, or call Yashwant Jadhav directly.",
  },
  {
    question: "Can I discuss layout development and excavation?",
    answer: "Layout development and JCB and excavation are among the services listed by Samrudhi Constructions.",
  },
  {
    question: "Are the displayed project photos completed Samrudhi projects?",
    answer: "No completed project photos have been supplied yet. The project gallery will show only genuine Samrudhi work once the company adds it.",
  },
] as const;