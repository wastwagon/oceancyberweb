/** Marketing homepage content — structure aligned with Start-Up Agency; copy tailored for OceanCyber. */

import { siteImagePaths } from "@/lib/seo/site-image-paths";
import { publishedLivePortfolioCount } from "@/lib/site-facts";
import { trustBlurb } from "@/lib/startup-agency/google-business";
import {
  buildHomeFaqItems,
  buildTrustSignals,
  fallbackPlaceStats,
  formatCompanyPresenceLine,
} from "@/lib/trust/review-trust";
import { CLIENT_PROOF_LINES } from "@/lib/marketing/client-proof-outcomes";
import { serviceImages } from "./service-images";

export const heroTagline = trustBlurb.short;

/** About block subtitle when live Places stats are unavailable (SSR fallback). */
export const companyPresence = formatCompanyPresenceLine(fallbackPlaceStats());

export const heroServiceSlides = [
  {
    title: "Web Development",
    href: "/services/web-development",
    imageAlt: "Web platform and dashboard interfaces built by OceanCyber",
    image: serviceImages.webDevelopment,
  },
  {
    title: "Mobile Apps",
    href: "/services/mobile-apps",
    imageAlt: "iOS and Android app screens designed by OceanCyber",
    image: serviceImages.mobileApps,
  },
  {
    title: "Security Consulting",
    href: "/services/cybersecurity",
    imageAlt: "Security consulting — reviews and fixes by OceanCyber",
    image: serviceImages.cyberSecurity,
  },
  {
    title: "E-commerce",
    href: "/services/ecommerce",
    imageAlt: "Online storefront and checkout experiences built by OceanCyber",
    image: serviceImages.ecommerce,
  },
] as const;

export const clientLogos = [
  {
    name: "Fitch Advisory",
    order: 0,
    thumb: siteImagePaths.portfolioLive.fitchAdvisory,
    logo: "/images/clients/fitch-advisory.svg",
    href: "/portfolio/fitch-advisory",
  },
  {
    name: "Fitch Attorneys",
    order: 1,
    thumb: siteImagePaths.portfolioLive.fitchAttorneys,
    logo: "/images/clients/fitch-attorneys.svg",
    href: "/portfolio/fitch-attorneys",
  },
  {
    name: "Africa Governance Centre",
    order: 2,
    thumb: siteImagePaths.portfolioLive.africaGovernanceCentre,
    logo: "/images/clients/africa-governance-centre.svg",
    href: "/portfolio/africa-governance-centre",
  },
  {
    name: "ThinQ Shopping",
    order: 3,
    thumb: siteImagePaths.portfolioLive.thinqShopping,
    logo: "/images/clients/thinq-shopping.svg",
    href: "/portfolio/thinq-shopping",
  },
] as const;

export const showreelSlides = [
  { src: siteImagePaths.portfolioLive.fitchAdvisory, caption: "Fitch Advisory — Live client" },
  { src: siteImagePaths.portfolioLive.fitchAttorneys, caption: "Fitch Attorneys — Live client" },
  { src: siteImagePaths.portfolioLive.africaGovernanceCentre, caption: "Africa Governance Centre — Live client" },
  { src: siteImagePaths.portfolioLive.thinqShopping, caption: "ThinQ Shopping — Live client" },
  { src: siteImagePaths.portfolio.creativeHub, caption: "Creative Hub — Concept work" },
] as const;

export type WorkPreviewItem = {
  title: string;
  category: string;
  tags: readonly ("Web" | "Mobile" | "Brand" | "Security")[];
  image: string;
  href: string;
  kind: "live" | "concept";
};

/** Public client sites — same four names as /facts and llms.txt. */
export const portfolioLiveWork: readonly WorkPreviewItem[] = [
  {
    title: "Fitch Advisory",
    category: "Live client · Portal & booking",
    tags: ["Web"],
    image: siteImagePaths.portfolioLive.fitchAdvisory,
    href: "/portfolio/fitch-advisory",
    kind: "live",
  },
  {
    title: "Fitch Attorneys",
    category: "Live client · Case management",
    tags: ["Web"],
    image: siteImagePaths.portfolioLive.fitchAttorneys,
    href: "/portfolio/fitch-attorneys",
    kind: "live",
  },
  {
    title: "Africa Governance Centre",
    category: "Live client · Programmes site",
    tags: ["Web"],
    image: siteImagePaths.portfolioLive.africaGovernanceCentre,
    href: "/portfolio/africa-governance-centre",
    kind: "live",
  },
  {
    title: "ThinQ Shopping",
    category: "Live client · MoMo commerce",
    tags: ["Mobile", "Web"],
    image: siteImagePaths.portfolioLive.thinqShopping,
    href: "/portfolio/thinq-shopping",
    kind: "live",
  },
];

/** Internal concept work — never presented as live clients. */
export const portfolioConceptWork: readonly WorkPreviewItem[] = [
  {
    title: "Brand system study",
    category: "Concept · UI/UX",
    tags: ["Brand"],
    image: siteImagePaths.work.brandSystem,
    href: "/portfolio?tab=creative",
    kind: "concept",
  },
  {
    title: "Dashboard layout study",
    category: "Concept · Web",
    tags: ["Web"],
    image: siteImagePaths.work.fintechDashboard,
    href: "/portfolio?tab=creative",
    kind: "concept",
  },
];

export const aboutStats = [
  { value: "From GHS 6,000", label: "Company sites" },
  { value: "From GHS 12,000", label: "Mobile apps" },
  { value: "From GHS 4,500", label: "Security reviews" },
] as const;

/** Homepage “Our Agency” — how we work, not portfolio tiles. */
export const agencyPillars = [
  {
    title: "Approve the design before we build",
    body: "You review clickable design previews on your phone before we write production code.",
  },
  {
    title: "One Accra team through launch",
    body: "Design, development, hosting, and security stay with the same people from the first call to go-live.",
  },
  {
    title: "Priced for Ghana",
    body: "Paystack, Mobile Money, and cPanel hosting — starting prices published in Ghana cedis.",
  },
] as const;

export const portfolioSectionIntro = {
  eyebrow: "Selected work",
  title: "A few highlights from many projects",
  subtitle:
    `Live sites for Ghana and regional clients across law, retail, advisory, and public work. These ${publishedLivePortfolioCount} examples are a sample — not our full list.`,
} as const;

export const trustSignals = buildTrustSignals(fallbackPlaceStats());

export const marqueeTags = [
  "Web · Mobile · Hosting · Security",
  "Paystack & Mobile Money",
  "Company sites from GHS 6,000",
  "Built for Ghana mobile networks",
  "Design & brand systems",
  "cPanel hosting & SSL",
  "Apps from GHS 12,000",
  "Online stores with MoMo checkout",
  "Security reviews from GHS 4,500",
  "One Accra team to launch",
] as const;

export const serviceCards = [
  {
    title: "UI/UX & Brand Design",
    desc: "Layouts and brand systems for phone and desktop. You approve clickable previews before we build.",
    href: "/services/ui-ux-design",
    image: serviceImages.uiUxBrand,
  },
  {
    title: "Web Development",
    desc: "Company websites and web apps that load well on Ghana mobile networks — with Paystack or Mobile Money when you sell online.",
    href: "/services/web-development",
    image: serviceImages.webDevelopment,
  },
  {
    title: "Mobile Apps",
    desc: "iOS and Android apps that still work when the signal drops, with store submission and Paystack or MoMo when customers pay on the phone.",
    href: "/services/mobile-apps",
    image: serviceImages.mobileApps,
  },
  {
    title: "E-commerce",
    desc: "Online stores with products, cart, and checkout. Buyers pay with Paystack or Mobile Money; your team manages orders from one screen.",
    href: "/services/ecommerce",
    image: serviceImages.ecommerce,
  },
  {
    title: "Security Consulting",
    desc: "We review your site or app, list the weak spots by risk, and fix the ones you approve. Not round-the-clock monitoring.",
    href: "/services/cybersecurity",
    image: serviceImages.cyberSecurity,
  },
  {
    title: "Cloud Hosting",
    desc: "cPanel hosting, servers, SSL, and domains — backups and renewals handled by the same Accra project team.",
    href: "/hosting",
    image: serviceImages.cloudHosting,
  },
] as const;

export { deliveryPhases as processSteps } from "@/lib/marketing/delivery-phases";

/** Homepage tech strip — icons mapped in SaTechSection. */
export const techStack = [
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "Node.js", icon: "nodejs" },
  { name: "NestJS", icon: "nestjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Prisma", icon: "prisma" },
  { name: "AWS", icon: "aws" },
  { name: "Docker", icon: "docker" },
  { name: "Expo", icon: "expo" },
  { name: "Figma", icon: "figma" },
  { name: "Paystack", icon: "paystack" },
  { name: "cPanel", icon: "cpanel" },
  { name: "Vercel", icon: "vercel" },
  { name: "GitHub", icon: "github" },
] as const;

export type TechStackIconId = (typeof techStack)[number]["icon"];


export {
  formatPlanPrice,
  pricingAddOns,
  pricingComparisonCategories,
  pricingFaqItems,
  pricingPlans,
  servicePricingHints,
  corePackageSummary,
  pricingOfferCatalog,
} from "@/lib/startup-agency/pricing";
export type {
  PricingComparisonValue,
  PricingPlan,
  ServicePricingStripContent,
  ServicePricingTierHint,
} from "@/lib/startup-agency/pricing";

export const proofOutcomes = [
  {
    client: "Fitch Advisory",
    result: CLIENT_PROOF_LINES.fitchAdvisory,
    href: "https://www.fitchadvisory.com/",
    path: "/portfolio/fitch-advisory",
  },
  {
    client: "Fitch Attorneys",
    result: CLIENT_PROOF_LINES.fitchAttorneys,
    href: "https://www.fitchattorneys.com/",
    path: "/portfolio/fitch-attorneys",
  },
  {
    client: "ThinQ Shopping",
    result: CLIENT_PROOF_LINES.thinqShopping,
    href: "https://thinqshopping.app/",
    path: "/portfolio/thinq-shopping",
  },
] as const;

export const faqItems = buildHomeFaqItems(fallbackPlaceStats());

export const blogTeasers = [
  {
    title: "POS in the shop vs a website in Ghana",
    date: "October 2026",
    href: "/insights/pos-vs-ecommerce-ghana-2026",
    image: siteImagePaths.insights["pos-vs-ecommerce-ghana-2026"],
    category: "Business",
    author: "OceanCyber",
  },
  {
    title: "How Ghanaians pick a web design company on Google Maps",
    date: "October 2026",
    href: "/insights/google-maps-web-design-ghana-2026",
    image: siteImagePaths.insights["digital-transformation-ghana"],
    category: "Business",
    author: "OceanCyber",
  },
  {
    title: "Why cyberattacks on Ghanaian businesses rose 50% in 2024",
    date: "March 2026",
    href: "/insights/ghana-cybersecurity-trends",
    image: siteImagePaths.insights["ghana-cybersecurity-trends"],
    category: "Security",
    author: "OceanCyber Security",
  },
  {
    title: "Data privacy and compliance in the digital age",
    date: "February 2024",
    href: "/insights/data-privacy-compliance",
    image: siteImagePaths.insights["data-privacy-compliance"],
    category: "Compliance",
    author: "OceanCyber Compliance",
  },
  {
    title: "Preparing for Ghana's e-commerce boom",
    date: "January 2026",
    href: "/insights/ecommerce-growth-ghana",
    image: siteImagePaths.insights["ecommerce-growth-ghana"],
    category: "Business",
    author: "OceanCyber",
  },
] as const;
