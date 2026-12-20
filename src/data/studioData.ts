export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://turningpebble.vercel.app";

export const STUDIO_CONTACT = {
  whatsappRaw: "918302371205",
  phoneDisplay: "+91 83023 71205",
  email: "turningpebble@gmail.com",
} as const;

export type CaseCategory = "Systems" | "Identity";

export interface CaseStudyItem {
  id: string;
  index: string;
  title: string;
  shortName: string;
  heroRole: string;
  heroStageCaption: string;
  heroStageTag: string;
  heroDotHex: string;
  domain: string;
  url: string;
  image: string;
  category: CaseCategory;
  tags: string[];
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  deliverables: string[];
  bgHex: string;
  textHex: string;
  mutedHex: string;
  accentHex: string;
  chipBg: string;
  chipText: string;
  btnBg: string;
  btnText: string;
  previewEyebrow: string;
  previewHeadline: string;
  previewSub: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "glen-nepal",
    index: "01",
    title: "Glen Kitchen Appliances Nepal",
    shortName: "Glen Nepal",
    heroRole: "E-Commerce & Service Portals",
    heroStageCaption: "Pan-Nepal Appliance Catalog & Service Hub",
    heroStageTag: "LIVE PRODUCTION",
    heroDotHex: "#C83E21",
    domain: "glennepal.com",
    url: "https://glennepal.com",
    image: "/projects/glen.png",
    category: "Systems",
    tags: ["E-Commerce", "Service Portals"],
    summary:
      "A massive multi-category kitchen appliance catalog turned into a fast, self-service storefront with online installation, repair, and dealer booking.",
    problem:
      "A major kitchen appliance brand needed a unified, high-speed digital storefront to organize a massive multi-category catalog (chimneys, built-in appliances, gas hobs, sinks, small appliances) alongside post-purchase support.",
    architecture:
      "Engineered a conversion-focused e-commerce and showcase platform featuring structured category browsing, curated combo offer engines, store locator integration, and direct online workflows for installation booking, service/repair requests, and B2B dealership inquiries.",
    outcome:
      "Transformed a complex appliance catalog into a seamless, self-service buying and after-sales experience for customers across the region.",
    deliverables: [
      "Multi-Category Catalog Engine",
      "Curated Combo Offer System",
      "Online Installation & Repair Booking",
      "B2B Dealership Inquiry Flows",
    ],
    bgHex: "#C83E21",
    textHex: "#F2EDE4",
    mutedHex: "rgba(242, 237, 228, 0.86)",
    accentHex: "#F2EDE4",
    chipBg: "rgba(18, 18, 17, 0.25)",
    chipText: "#F2EDE4",
    btnBg: "#121211",
    btnText: "#F2EDE4",
    previewEyebrow: "E-COMMERCE + AFTER-SALES",
    previewHeadline: "GLEN NEPAL",
    previewSub: "Chimneys • Gas Hobs • Built-In • Combos",
  },
  {
    id: "goldspot-nepal",
    index: "02",
    title: "GoldSpot Nepal",
    shortName: "GoldSpot Nepal",
    heroRole: "Digital Flagship",
    heroStageCaption: "High-Speed Mobile Commerce & Brand Platform",
    heroStageTag: "DIGITAL FLAGSHIP",
    heroDotHex: "#1E3FD8",
    domain: "goldspotnp.com",
    url: "https://goldspotnp.com",
    image: "/projects/goldspotnp.png",
    category: "Systems",
    tags: ["Web Platform", "Performance"],
    summary:
      "A vibrant, high-trust digital flagship engineered for instant mobile browsing, sharp brand authority, and effortless customer conversion.",
    problem:
      "Needed a modern, high-trust digital presence built for fast mobile browsing, clear brand positioning, and effortless customer inquiries.",
    architecture:
      "Architected a bespoke, performance-optimized web platform with clean visual hierarchy, mobile-first responsiveness, and streamlined backend control.",
    outcome:
      "Delivered a live, scalable digital flagship ready to capture and convert customers independently.",
    deliverables: [
      "Mobile-First Brand Flagship",
      "Sub-Second Navigation Architecture",
      "Direct Inquiry Conversion Flows",
      "Owner-Managed Backend Control",
    ],
    bgHex: "#1E3FD8",
    textHex: "#F2EDE4",
    mutedHex: "rgba(242, 237, 228, 0.86)",
    accentHex: "#F2EDE4",
    chipBg: "rgba(18, 18, 17, 0.26)",
    chipText: "#F2EDE4",
    btnBg: "#F2EDE4",
    btnText: "#121211",
    previewEyebrow: "DIGITAL FLAGSHIP",
    previewHeadline: "GOLDSPOT",
    previewSub: "Mobile Authority • Instant Conversion",
  },
  {
    id: "harsh-mobiles",
    index: "03",
    title: "Harsh Mobiles",
    shortName: "Harsh Mobiles",
    heroRole: "Storefront & Live RTS",
    heroStageCaption: "Owner-Controlled Storefront & Live Repair Tracker",
    heroStageTag: "RETAIL + LIVE RTS",
    heroDotHex: "#047857",
    domain: "harshmobiles.shop",
    url: "https://harshmobiles.shop",
    image: "/projects/harsh.png",
    category: "Systems",
    tags: ["Retail Storefront", "Custom RTS", "Zero-Code Admin"],
    summary:
      "Replaced manual paper tracking with a live Repair Tracking System (RTS) using unique customer IDs and a 100% owner-controlled mobile catalog.",
    problem:
      "Retail inventory and customer device repairs were tracked manually, leading to frequent status calls and zero online visibility.",
    architecture:
      "Engineered a mobile-first retail storefront paired with a custom Repair Tracking System (RTS) generating unique repair IDs and a private admin dashboard.",
    outcome:
      "100% owner-controlled inventory and instant self-service repair tracking for customers.",
    deliverables: [
      "Retail Mobile Storefront",
      "Live Repair Tracking System (RTS)",
      "Unique Customer Ticket IDs",
      "Zero-Code Phone Admin Panel",
    ],
    bgHex: "#EAE4D7",
    textHex: "#121211",
    mutedHex: "rgba(18, 18, 17, 0.78)",
    accentHex: "#047857",
    chipBg: "rgba(4, 120, 87, 0.14)",
    chipText: "#047857",
    btnBg: "#121211",
    btnText: "#F2EDE4",
    previewEyebrow: "RETAIL + REPAIR TRACKER",
    previewHeadline: "HARSH MOBILES",
    previewSub: "#RTS-2048 • Ready for Pickup",
  },
];

export interface CapabilityRow {
  index: string;
  title: string;
  description: string;
  sweepHex: string;
  sweepTextHex: string;
  tag: string;
}

export const CAPABILITIES_DATA: Record<CaseCategory, CapabilityRow[]> = {
  Systems: [
    {
      index: "01",
      title: "High-Speed Storefronts",
      description:
        "Sub-second catalogs and e-commerce builds engineered to convert on mobile.",
      sweepHex: "#C83E21",
      sweepTextHex: "#F2EDE4",
      tag: "SUB-SECOND COMMERCE",
    },
    {
      index: "02",
      title: "Zero-Code Admin Dashboards",
      description:
        "Edit prices, swap photos, and toggle stock from your phone in 30 seconds.",
      sweepHex: "#1E3FD8",
      sweepTextHex: "#F2EDE4",
      tag: "OWNER AUTONOMY",
    },
    {
      index: "03",
      title: "Custom Business Portals",
      description:
        "Live repair trackers (RTS), booking workflows, and B2B dealer engines.",
      sweepHex: "#EAE4D7",
      sweepTextHex: "#121211",
      tag: "TAILORED OPERATIONS",
    },
  ],
  Identity: [
    {
      index: "01",
      title: "Brand Identity Systems",
      description:
        "Distinct logos, expressive typography, and color worlds that stand out instantly.",
      sweepHex: "#EAE4D7",
      sweepTextHex: "#121211",
      tag: "BRAND ARCHITECTURE",
    },
    {
      index: "02",
      title: "Packaging & Print Craft",
      description:
        "Shelf-ready 3D commercial packaging and tactile print collateral.",
      sweepHex: "#1E3FD8",
      sweepTextHex: "#F2EDE4",
      tag: "TACTILE PACKAGING",
    },
    {
      index: "03",
      title: "Interactive UI/UX Prototypes",
      description:
        "Clickable Figma experiences felt and refined before a line of code ships.",
      sweepHex: "#C83E21",
      sweepTextHex: "#F2EDE4",
      tag: "PROTOTYPE FIRST",
    },
  ],
};

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  linkedin?: string;
}

export const CREW_ROSTER: CrewMember[] = [
  {
    id: "aawesh",
    name: "Aawesh",
    role: "Full-Stack Developer",
    focus: "ADMIN SYSTEMS & BACKEND",
    bio: "Powers custom business portals, zero-code owner dashboards, and reliable backend infrastructure.",
    linkedin: "https://www.linkedin.com/in/aawesh31371/",
  },
  {
    id: "aayush",
    name: "Aayush",
    role: "Full-Stack Developer",
    focus: "FRONTEND & PERFORMANCE",
    bio: "Engineers fast, responsive storefronts and rock-solid frontend architectures built to scale.",
    linkedin: "https://www.linkedin.com/in/aayush-singh43/",
  },
  {
    id: "abhijeet",
    name: "Abhijeet",
    role: "Full-Stack Developer",
    focus: "SYSTEMS & INTEGRATIONS",
    bio: "Builds seamless integrations, scalable features, and production-ready workflows end to end.",
    linkedin: "https://www.linkedin.com/in/abhijeet-creat",
  },
  {
    id: "saransh",
    name: "Saransh",
    role: "Director & Full-Stack Developer",
    focus: "STRATEGY & ARCHITECTURE",
    bio: "Turns business goals into sharp roadmaps and engineers high-converting web systems end to end.",
    linkedin: "https://www.linkedin.com/in/saranshmangal10/",
  },
  {
    id: "yashaswi",
    name: "Yashaswi",
    role: "Brand & Graphic Designer",
    focus: "IDENTITY & PACKAGING",
    bio: "Crafts unmistakable brand identities, shelf-ready packaging, and visual systems people remember.",
    linkedin: "https://www.linkedin.com/in/yashaswi-swami-150033371/",
  },
];

export interface PricingTrack {
  id: string;
  badge: string;
  title: string;
  pricePrefix?: string;
  price: string;
  priceNote: string;
  timeline: string;
  bestFor: string;
  deliverables: string[];
  ctaLabel: string;
  href: string;
  featured: boolean;
}

export const PRICING_TRACKS: PricingTrack[] = [
  {
    id: "foundation",
    badge: "BASE PACKAGE",
    title: "Foundation Launch",
    pricePrefix: "Starting at",
    price: "₹8,999",
    priceNote:
      "50% kickoff deposit · Domain & paid third-party tools billed at actuals",
    timeline: "1–3 Weeks",
    bestFor:
      "Local businesses, founders, and growing brands that need a fast, custom-built web presence without agency bloat.",
    deliverables: [
      "Custom responsive website (up to 5 focused sections or pages)",
      "Mobile-first speed optimization & core on-page SEO",
      "WhatsApp & direct email lead capture integration",
      "Custom domain connection, SSL & edge deployment",
      "100% source code ownership + clean launch handover",
    ],
    ctaLabel: "Start with Base Package ↗",
    href: "/start",
    featured: false,
  },
  {
    id: "custom",
    badge: "TAILORED TO REQUIREMENTS",
    title: "Custom-Scoped System",
    price: "Custom Scoped",
    priceNote:
      "Quoted transparently after a short scope call · Milestone billing",
    timeline: "3–8 Weeks",
    bestFor:
      "Businesses needing live databases, custom owner dashboards, e-commerce catalogs, or full brand & packaging identity.",
    deliverables: [
      "Everything in Foundation Launch",
      "Custom mobile-friendly admin dashboard & backend database",
      "E-commerce stores, booking/repair tracking & API integrations",
      "Brand identity, print packaging & launch media assets",
      "Low-risk Phase 1 Pilot option before full build commitment",
    ],
    ctaLabel: "Scope a Custom Build ↗",
    href: "/start",
    featured: true,
  },
];

export interface ScopeDriver {
  title: string;
  detail: string;
}

export const SCOPE_DRIVERS: ScopeDriver[] = [
  {
    title: "Functional Complexity",
    detail: "Static storefront vs. live admin portals & databases",
  },
  {
    title: "Brand & Print Assets",
    detail: "Web-only vs. logo identity, packaging & launch media",
  },
  {
    title: "Integrations",
    detail: "WhatsApp flows, payment gateways, custom APIs",
  },
  {
    title: "Turnaround Speed",
    detail: "Standard sprint vs. priority launch schedule",
  },
];

export interface StudioFaq {
  question: string;
  answer: string;
}

export const STUDIO_FAQS: StudioFaq[] = [
  {
    question: "How does your pricing and payment schedule work?",
    answer:
      "Foundation Launch starts at ₹8,999 for static web builds, while custom systems with databases, dashboards, or packaging are quoted transparently upfront. Projects run on a 50% kickoff deposit and milestone handover—zero hidden retainers, with domain renewals or third-party subscriptions billed directly at actuals.",
  },
  {
    question: "What is the Low-Risk Phase 1 Pilot?",
    answer:
      "For larger builds, we start with a focused Phase 1 sprint so you can verify our design quality, speed, and engineering before committing to the full system.",
  },
  {
    question: "Do I actually own the website, code, and domain?",
    answer:
      "100%. Everything is deployed under accounts you control, with full code ownership and a 1-hour walkthrough so you are never locked into us.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Foundation Launch sites typically ship in 1–3 weeks (covering discovery, custom design, build, and launch QA), while custom dashboards, catalogs, and multi-system builds take 3–8 weeks depending on scope.",
  },
  {
    question:
      "Can TurningPebble handle branding and packaging alongside the website?",
    answer:
      "Yes—our crew includes dedicated brand and graphic design alongside full-stack engineering so your site, identity, and packaging match from day one.",
  },
  {
    question: "What happens after launch if I need updates?",
    answer:
      "You get a clean handover and—for custom systems—your own admin panel for day-to-day edits. For future features, you can book ad-hoc sprints anytime.",
  },
];
