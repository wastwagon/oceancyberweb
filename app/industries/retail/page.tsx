"use client";

import {
  IndustryPremiumPage,
  type IndustryPageContent,
} from "@/components/industries/IndustryPremiumPage";
import { IndustryPageExtras } from "@/components/industries/IndustryPageExtras";
import { retailIndustryRelatedReading } from "@/lib/marketing/related-reading-presets";

const content: IndustryPageContent = {
  heroEyebrow: "Retail",
  heroPrefix: "",
  heroHighlight: "Retail",
  heroSuffix: "",
  heroHighlightTone: "white",
  heroDescription:
    "Retail systems for stores, warehouses, and digital channels. For a shop that sells in the shop and on a website from one stock list, use DwumaPOS (Starter GHS 79/month, Business GHS 249/month) at https://www.dwumapos.com/pricing. OceanCyber still builds custom websites when the shop wants a bespoke site.",
  pills: ["E-commerce", "Customer experience", "Retail innovation"],
  solutionsEyebrow: "Solutions",
  solutionsTitle: "Commerce & operations",
  solutionsSubtitle:
    "From the shop floor to delivery: speed, payments, and reports in one place.",
  services: [
    {
      title: "E-commerce solutions",
      description:
        "Products, checkout, and product pages built so more visitors buy.",
    },
    {
      title: "Retail technology",
      description:
        "In-store systems that reduce friction for staff and shoppers.",
    },
    {
      title: "Customer engagement",
      description:
        "Loyalty, campaigns, and lifecycle messaging with clear attribution.",
    },
    {
      title: "Inventory management",
      description:
        "Real-time stock, transfers, and alerts across locations.",
    },
    {
      title: "Payment processing",
      description:
        "MoMo, card, and cash recorded on the same sale.",
    },
    {
      title: "Analytics & insights",
      description:
        "Retail KPIs your teams can act on weekly, not quarterly.",
    },
  ],
  capabilitiesEyebrow: "Stack",
  capabilitiesTitle: "Capabilities we bring",
  capabilitiesSubtitle:
    "Patterns for peak traffic, fraud, and omnichannel returns.",
  technologies: [
    { title: "Omnichannel platforms", description: "Unified products and orders" },
    { title: "Mobile commerce", description: "Fast mobile paths to purchase" },
    { title: "AI recommendations", description: "Personalization with guardrails" },
    { title: "Inventory systems", description: "Accuracy across channels" },
    { title: "Customer analytics", description: "Segments and cohort behaviors" },
    { title: "Payment gateways", description: "Local and international methods" },
  ],
  storiesEyebrow: "Outcomes",
  storiesTitle: "Representative engagements",
  storiesSubtitle:
    "Directional results: category and footprint change the curve.",
  caseStudies: [
    {
      title: "E-commerce store launch",
      client: "Fashion retailer",
      result: "Strong online revenue lift within the first two quarters.",
    },
    {
      title: "Retail POS system",
      client: "Store chain",
      result: "Faster checkout and fewer reconciliation issues.",
    },
    {
      title: "Customer loyalty program",
      client: "Supermarket",
      result: "Higher repeat visits through targeted rewards.",
    },
  ],
  ctaTitle: "Grow retail revenue?",
  ctaDescription:
    "Share channels, how many products you sell, and peak traffic, and we'll align platform, payments, and analytics.",
  relatedReading: retailIndustryRelatedReading,
};

export default function RetailPage() {
  return (
    <>
      <IndustryPremiumPage content={content} />
      <IndustryPageExtras industrySlug="retail" />
    </>
  );
}
