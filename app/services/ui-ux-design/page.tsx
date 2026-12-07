"use client";

import {
  ServicePremiumPage,
  type ServicePageContent,
} from "@/components/services/ServicePremiumPage";
import { serviceHeroCta } from "@/lib/marketing/site-cta";
import { serviceImages } from "@/lib/startup-agency/service-images";
import { servicePricingHints } from "@/lib/startup-agency/pricing";

const content: ServicePageContent = {
  heroEyebrow: "Design",
  heroPrefix: "",
  heroHighlight: "UI/UX & brand",
  heroSuffix: "",
  heroHighlightTone: "white",
  heroDescription:
    "Interfaces and brand systems for Ghana teams — researched with real users, shown as clickable prototypes, and handed to engineering without guesswork.",
  heroCtaLabel: serviceHeroCta.label,
  heroCtaHref: serviceHeroCta.href,
  showOwnership: true,
  serviceHubPath: "/services/ui-ux-design",
  hireGeoHref: "/services/ui-ux-design-in-accra",
  hireGeoLabel: "UI/UX design in Accra →",
  heroImage: serviceImages.uiUxBrand,
  pills: ["Brand", "Prototypes", "Systems"],
  focusEyebrow: "What we design",
  focusTitle: "Screens your customers can finish on a phone",
  focusSubtitle:
    "Clear hierarchy, readable type, and flows that match how people in Ghana actually use a website or app.",
  focusAreas: [
    {
      title: "Brand and visual language",
      description:
        "Logo, colour, and type that look professional next to peers in your industry.",
    },
    {
      title: "UX research and flows",
      description:
        "Short interviews and task tests so we fix confusion before build spend.",
    },
    {
      title: "Interactive prototypes",
      description:
        "Clickable journeys your team can review on a phone before coding starts.",
    },
    {
      title: "Design systems",
      description:
        "Components and spacing rules so the tenth page matches the first.",
    },
  ],
  stackEyebrow: "Tools we use",
  stackTitle: "Handoff engineers can build from",
  stackSubtitle:
    "Build-ready design files with specs — not mood boards that die in a PDF.",
  stack: [
    { title: "Design files", description: "Source of truth for screens and components." },
    { title: "Prototypes", description: "Click-through flows for review meetings." },
    { title: "Design tokens", description: "Colour, type, and spacing that map to code." },
    { title: "Content notes", description: "Real Ghana English microcopy, not lorem." },
    { title: "Accessibility checks", description: "Contrast and focus paths before handoff." },
    { title: "Dev walkthrough", description: "We sit with engineers on the first build." },
  ],
  deliverEyebrow: "Deliverables",
  deliverTitle: "What you leave with",
  deliverSubtitle: "Assets marketing and engineering can both own.",
  deliverables: [
    {
      title: "Design source",
      description: "Organised pages, components, and prototype links.",
    },
    {
      title: "Brand basics",
      description: "Logo usage, colour, and type when brand is in scope.",
    },
    {
      title: "Handoff notes",
      description: "Spacing, states, and edge cases called out for build.",
    },
    {
      title: "Optional build bundle",
      description: "We can build the designs in Next.js when you want both.",
    },
  ],
  outcomesEyebrow: "Outcomes",
  outcomesTitle: "Design that ships",
  outcomesSubtitle: "Illustrative — every website or app starts with different constraints.",
  outcomes: [
    {
      title: "App and portal UI systems",
      client: "Subscription tools and portals",
      result: "Consistent screens before engineering scales the backlog.",
    },
    {
      title: "Brand refresh",
      client: "Professional firms",
      result: "Clearer trust signals for Ghana clients.",
    },
    {
      title: "Store UX",
      client: "Retailers",
      result: "Fewer abandoned carts from confusing mobile checkout.",
    },
  ],
  ctaTitle: "Need design before you build?",
  ctaDescription:
    "Tell us whether you need brand, interface design, or both — we will recommend a package from GHS 3,500.",
  pricing: servicePricingHints.uiUx,
};

export default function UiUxDesignPage() {
  return <ServicePremiumPage content={content} />;
}
