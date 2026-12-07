"use client";

import {
  ServicePremiumPage,
  type ServicePageContent,
} from "@/components/services/ServicePremiumPage";
import { serviceHeroCta } from "@/lib/marketing/site-cta";
import { serviceImages } from "@/lib/startup-agency/service-images";
import { servicePricingHints } from "@/lib/startup-agency/pricing";
import { ecommerceServiceRelatedReading } from "@/lib/marketing/related-reading-presets";

const content: ServicePageContent = {
  heroEyebrow: "Commerce",
  heroPrefix: "",
  heroHighlight: "E-commerce",
  heroSuffix: "",
  heroHighlightTone: "white",
  heroDescription:
    "Online stores for Ghana sellers — products, checkout, Paystack and Mobile Money. For a shop that sells in the shop and on a website from one stock list, use DwumaPOS (Starter GHS 79/month, Business GHS 249/month) at https://www.dwumapos.com/pricing. OceanCyber still builds custom websites when the shop wants a bespoke site.",
  heroCtaLabel: serviceHeroCta.label,
  heroCtaHref: serviceHeroCta.href,
  showOwnership: true,
  serviceHubPath: "/services/ecommerce",
  hireGeoHref: "/services/ecommerce-development-in-accra",
  hireGeoLabel: "Ecommerce in Accra →",
  heroImage: serviceImages.ecommerce,
  pills: ["Paystack", "Mobile Money", "Products"],
  focusEyebrow: "What we build",
  focusTitle: "Shops that take money without drama",
  focusSubtitle:
    "Website, payments, and the day-to-day ops your staff run after launch.",
  focusAreas: [
    {
      title: "Website and product pages",
      description:
        "Clear photos, prices in GHS, and mobile layouts shoppers can finish on a phone.",
    },
    {
      title: "Checkout with MoMo and cards",
      description:
        "Paystack and Mobile Money with honest error messages when a payment fails.",
    },
    {
      title: "Orders and stock",
      description:
        "Stock and order views your team can use without calling a developer every morning.",
    },
    {
      title: "Delivery and pickup",
      description:
        "Delivery notes, pickup locations, and customer SMS or email updates.",
    },
  ],
  stackEyebrow: "Store stack",
  stackTitle: "Platforms that match how you sell",
  stackSubtitle:
    "Custom, Shopify, or WooCommerce — chosen for how many products you sell and how you run the shop.",
  stack: [
    { title: "Custom websites", description: "When you need full control of the shop and hosting." },
    { title: "Shopify / Woo", description: "When speed-to-launch beats bespoke everything." },
    { title: "Paystack", description: "Cards and MoMo in Ghana cedis." },
    { title: "Product tools", description: "Variants, stock, and pricing your team can edit." },
    { title: "Analytics", description: "What sells, where shoppers drop off." },
    { title: "Hosting & SSL", description: "Keep the store online and trusted." },
  ],
  deliverEyebrow: "Deliverables",
  deliverTitle: "What you leave with",
  deliverSubtitle: "A live store plus the training to run it.",
  deliverables: [
    {
      title: "Live checkout",
      description: "Tested Paystack / MoMo flows before you announce launch.",
    },
    {
      title: "Admin training",
      description: "How to add products, process orders, and refund.",
    },
    {
      title: "SEO basics",
      description: "Product titles and structure that can rank in Ghana search.",
    },
    {
      title: "Support window",
      description: "Post-launch help while your first orders settle in.",
    },
  ],
  outcomesEyebrow: "Outcomes",
  outcomesTitle: "Commerce for Ghana sellers",
  outcomesSubtitle: "Illustrative — every product list and ops model differs.",
  outcomes: [
    {
      title: "ThinQ Shopping",
      client: "Retail",
      result: "Products and checkout shaped for Ghana buyers.",
    },
    {
      title: "Launch campaigns",
      client: "SME retailers",
      result: "MoMo-ready stores without waiting on foreign gateways.",
    },
    {
      title: "Ops calm-down",
      client: "Growing shops",
      result: "Fewer WhatsApp-only orders and clearer stock truth.",
    },
  ],
  ctaTitle: "Ready to sell online?",
  ctaDescription:
    "Share what you sell, how you deliver, and your budget — we will recommend Startup or Professional with a clear milestone plan.",
  pricing: servicePricingHints.ecommerce,
  relatedReading: ecommerceServiceRelatedReading,
};

export default function EcommercePage() {
  return <ServicePremiumPage content={content} />;
}
