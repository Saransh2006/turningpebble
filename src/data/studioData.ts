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
  name: string;
  role: string;
  specialty: string;
  bio: string;
  accentHex: string;
  textOnAccent: string;
  number: string;
}

export const CREW_ROSTER: CrewMember[] = [
  {
    number: "01",
    name: "Creative Directors",
    role: "STRATEGY & DIRECTION",
    specialty: "POSITIONING & PRODUCT ROADMAPS",
    bio: "Turns business goals into sharp digital roadmaps and ensures every build actually sells.",
    accentHex: "#E8451E",
    textOnAccent: "#F2EDE4",
  },
  {
    number: "02",
    name: "Brand & UI Designers",
    role: "VISUAL CRAFT & PACKAGING",
    specialty: "IDENTITY, PACKAGING & FIGMA UI",
    bio: "Crafts unmistakable brand identities, shelf-ready packaging, and interfaces people remember.",
    accentHex: "#F2EDE4",
    textOnAccent: "#121211",
  },
  {
    number: "03",
    name: "Frontend & Motion Developers",
    role: "INTERFACE ENGINEERING",
    specialty: "60FPS MOTION & PERFORMANCE",
    bio: "Engineers blazing-fast storefronts and fluid, mobile-first interactions that load instantly.",
    accentHex: "#2B4EFF",
    textOnAccent: "#F2EDE4",
  },
  {
    number: "04",
    name: "Backend & Systems Developers",
    role: "DASHBOARDS & INFRASTRUCTURE",
    specialty: "ZERO-CODE ADMIN & PORTALS",
    bio: "Powers custom business portals, live tracking engines, and zero-code dashboards you own.",
    accentHex: "#10B981",
    textOnAccent: "#121211",
  },
  {
    number: "05",
    name: "Media & Launch Specialists",
    role: "VISUALS, QA & DEPLOYMENT",
    specialty: "CREATIVE ASSETS & HANDOVER",
    bio: "Handles launch visuals, cross-device testing, and smooth 1-hour client handovers.",
    accentHex: "#D4A359",
    textOnAccent: "#121211",
  },
];
