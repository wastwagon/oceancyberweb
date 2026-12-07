/** Ghana-market pricing tiers — shared by homepage cards and /pricing comparison. */

export type PricingComparisonValue = boolean | string;

export type PricingPlan = {
  id: string;
  name: string;
  priceGhs: number;
  desc: string;
  idealFor: string;
  timeline: string;
  featured: boolean;
  /** Brief bullets for homepage cards */
  homepageFeatures: readonly string[];
  /** Full inclusions on the pricing page */
  features: readonly string[];
  comparison: Record<string, PricingComparisonValue>;
};

export const pricingComparisonCategories = [
  { key: "idealFor", label: "Best for" },
  { key: "timeline", label: "Typical timeline" },
  { key: "scope", label: "Pages / screens" },
  { key: "design", label: "UI/UX design" },
  { key: "webDev", label: "Web development" },
  { key: "mobileApp", label: "Mobile app (iOS / Android)" },
  { key: "payments", label: "Paystack / MoMo checkout" },
  { key: "seo", label: "SEO & content" },
  { key: "analytics", label: "Analytics & conversion tracking" },
  { key: "integrations", label: "Third-party integrations" },
  { key: "security", label: "Security & hardening" },
  { key: "support", label: "Post-launch support" },
  { key: "projectLead", label: "Delivery lead" },
] as const;

export const pricingPlans: readonly PricingPlan[] = [
  {
    id: "startup",
    name: "Startup",
    priceGhs: 6000,
    desc: "A first company website you can launch and share with customers.",
    idealFor: "First company sites, landing pages, and a simple way to test demand",
    timeline: "3–5 weeks",
    featured: false,
    homepageFeatures: [
      "Up to 5 pages that work on phones",
      "Paystack or Mobile Money checkout",
      "Basic search setup and 30 days of support",
    ],
    features: [
      "Up to 5 pages that work on phones",
      "Template-led design with your brand colours and type",
      "Contact forms and lead capture",
      "One Paystack or Mobile Money payment flow",
      "Basic on-page search setup and page titles",
      "One content / search pass before launch",
      "Preview links and handover notes",
      "30 days of post-launch support",
    ],
    comparison: {
      idealFor: "First company sites, landing pages, and a simple way to test demand",
      timeline: "3–5 weeks",
      scope: "Up to 5 pages",
      design: "Template-led with brand styling",
      webDev: "Company website or simple web app",
      mobileApp: "Add-on from GHS 12,000",
      payments: "Basic checkout (Paystack / Mobile Money)",
      seo: "On-page search setup + one content pass",
      analytics: "Google Analytics setup",
      integrations: "1 connection (e.g. CRM or email)",
      security: "HTTPS, secure forms, and a basic security check",
      support: "30 days",
      projectLead: "Shared project team",
    },
  },
  {
    id: "professional",
    name: "Professional",
    priceGhs: 14500,
    desc: "Custom design, reliable payments, and a site built to grow with you.",
    idealFor: "Growing teams launching multi-page products",
    timeline: "6–10 weeks",
    featured: true,
    homepageFeatures: [
      "Custom design (up to 12 pages)",
      "Analytics, testing, and faster pages",
      "90 days of support",
    ],
    features: [
      "Up to 12 pages or product screens",
      "Custom design with clickable previews",
      "Simple content admin so your team can update pages",
      "Paystack and Mobile Money checkout matched to how you sell",
      "Google Analytics with enquiry or sales tracking",
      "Up to 3 connections (CRM, email, SMS, and similar)",
      "Thorough testing for phones, accessibility, and speed",
      "90 days of post-launch support",
    ],
    comparison: {
      idealFor: "Growing teams launching multi-page products",
      timeline: "6–10 weeks",
      scope: "Up to 12 pages",
      design: "Custom design with clickable previews",
      webDev: "Multi-page site or web application",
      mobileApp: "Add-on from GHS 12,000",
      payments: "Full checkout matched to how you sell",
      seo: "On-page SEO + structured data",
      analytics: "Google Analytics and tracking for enquiries or sales",
      integrations: "Up to 3 scoped connections",
      security: "Security hardening and dependency review",
      support: "90 days",
      projectLead: "Shared project manager",
    },
  },
  {
    id: "enterprise",
    name: "Enterprise",
    priceGhs: 30000,
    desc: "For larger or regulated web projects that need a named lead and stronger security.",
    idealFor: "Large companies, fintech, and teams with many approvers",
    timeline: "10–16+ weeks",
    featured: false,
    homepageFeatures: [
      "Larger web system, scoped to your needs",
      "Staff logins and Ghana data-protection guidance",
      "Dedicated delivery lead",
    ],
    features: [
      "Larger web system scoped to your needs (mobile apps quoted separately)",
      "Full design system with reusable components",
      "Staff logins, roles, and activity-friendly admin",
      "Guidance aligned with Ghana’s Data Protection Act",
      "Security review and coordinated penetration testing",
      "Dedicated delivery lead and stage reporting",
      "Agreed response times and priority help when something breaks",
      "6 months of support with improvement rounds",
    ],
    comparison: {
      idealFor: "Large companies, fintech, and teams with many approvers",
      timeline: "10–16+ weeks",
      scope: "Custom (agreed after we review your brief)",
      design: "Full design system",
      webDev: "Complex platform or product suite",
      mobileApp: "Add-on from GHS 12,000",
      payments: "MoMo, card, and other payments matched to your records",
      seo: "Ongoing SEO and content optimisation",
      analytics: "Visit-to-sale tracking plus custom dashboards",
      integrations: "Unlimited within agreed scope",
      security: "Review, fixes, and agreed response times",
      support: "6 months + monthly care options",
      projectLead: "Dedicated delivery lead",
    },
  },
] as const;

export const pricingAddOns = [
  {
    name: "Mobile app (single platform)",
    priceGhs: 12000,
    note: "iOS or Android — cross-platform quoted separately",
  },
  {
    name: "Extra API integration",
    priceGhs: 2500,
    note: "Per scoped third-party system",
  },
  {
    name: "Monthly care & hosting retainer",
    priceGhs: 850,
    note: "Updates, monitoring, and minor fixes billed monthly",
  },
] as const;

export function formatPlanPrice(priceGhs: number): string {
  return `From GHS ${priceGhs.toLocaleString("en-GH")}`;
}

export type ServicePricingTierHint = {
  planId?: string;
  label: string;
  priceGhs: number;
  note: string;
};

export type ServicePricingStripContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tiers: readonly ServicePricingTierHint[];
};

export const servicePricingHints = {
  webDesign: {
    eyebrow: "Pricing",
    title: "Indicative web design packages",
    subtitle:
      "Design and build in Ghana cedis — same Startup, Professional, and Enterprise tiers as on our pricing page.",
    tiers: [
      {
        planId: "startup",
        label: "Startup",
        priceGhs: 6000,
        note: "Up to 5 pages — template-led UI with your brand",
      },
      {
        planId: "professional",
        label: "Professional",
        priceGhs: 14500,
        note: "Custom UI, CMS, Paystack or MoMo reconciliation",
      },
      {
        planId: "enterprise",
        label: "Enterprise",
        priceGhs: 30000,
        note: "Portals, security review, dedicated lead",
      },
    ],
  },
  webDevelopment: {
    eyebrow: "Pricing",
    title: "Indicative web development tiers",
    subtitle:
      "Fixed-price milestones in Ghana cedis after discovery. Compare full inclusions on our pricing page or estimate scope with the project calculator.",
    tiers: [
      {
        planId: "startup",
        label: "Startup",
        priceGhs: 6000,
        note: "Up to 5 pages — landing sites and MVPs",
      },
      {
        planId: "professional",
        label: "Professional",
        priceGhs: 14500,
        note: "Up to 12 pages — custom UI, CMS, analytics",
      },
      {
        planId: "enterprise",
        label: "Enterprise",
        priceGhs: 30000,
        note: "Complex platforms, security, and SLA options",
      },
    ],
  },
  softwareDevelopment: {
    eyebrow: "Pricing",
    title: "Indicative software development tiers",
    subtitle:
      "Custom tools and platforms in Ghana cedis after discovery. Typical floor is Professional; Enterprise for multi-role systems and compliance.",
    tiers: [
      {
        planId: "professional",
        label: "Custom tools",
        priceGhs: 14500,
        note: "Internal workflows, staff roles, and integrations",
      },
      {
        planId: "enterprise",
        label: "Platform / SaaS",
        priceGhs: 30000,
        note: "Multi-branch ops, audit trails, and security review options",
      },
      {
        label: "Scoped discovery",
        priceGhs: 4500,
        note: "Written build plan before engineering — credited if you proceed",
      },
    ],
  },
  mobileApps: {
    eyebrow: "Pricing",
    title: "Indicative mobile app pricing",
    subtitle:
      "Mobile work is scoped per platform and feature set. Pair with a web package or scope standalone — full comparison on our pricing page.",
    tiers: [
      {
        label: "Single-platform app",
        priceGhs: 12000,
        note: "iOS or Android add-on — cross-platform quoted separately",
      },
      {
        planId: "professional",
        label: "Web + mobile bundle",
        priceGhs: 26500,
        note: "Professional web package plus one mobile platform",
      },
      {
        planId: "enterprise",
        label: "Enterprise web + mobile",
        priceGhs: 42000,
        note: "Enterprise web from GHS 30,000 plus one mobile platform (add-on from GHS 12,000)",
      },
    ],
  },
  ecommerce: {
    eyebrow: "Pricing",
    title: "Indicative e-commerce tiers",
    subtitle:
      "Storefronts with Paystack and MoMo checkout, scoped for Ghana buyers. Compare package inclusions or estimate with the project calculator.",
    tiers: [
      {
        planId: "startup",
        label: "Starter store",
        priceGhs: 6000,
        note: "Up to 50 SKUs, checkout, and launch SEO basics",
      },
      {
        planId: "professional",
        label: "Growth store",
        priceGhs: 14500,
        note: "Full product list, admin panel, analytics, 90-day support",
      },
      {
        planId: "enterprise",
        label: "Enterprise commerce",
        priceGhs: 30000,
        note: "Marketplace, B2B flows, reconciliation, and SLA options",
      },
    ],
  },
  cybersecurity: {
    eyebrow: "Pricing",
    title: "Indicative security engagement tiers",
    subtitle:
      "Security consulting only — assessments and hardening sprints, not managed security services or 24/7 monitoring. Enterprise tiers bundle security into broader delivery.",
    tiers: [
      {
        label: "Baseline assessment",
        priceGhs: 4500,
        note: "Vulnerability review, executive summary, and prioritised fix list",
      },
      {
        label: "Hardening programme",
        priceGhs: 12000,
        note: "Assessment plus remediation sprints and logging/runbook alignment",
      },
      {
        planId: "enterprise",
        label: "Enterprise security",
        priceGhs: 30000,
        note: "Extended consulting programme, compliance mapping, and fix sprints",
      },
    ],
  },
  uiUx: {
    eyebrow: "Pricing",
    title: "Indicative design engagement tiers",
    subtitle:
      "Brand and interface design with clickable prototypes — standalone or bundled with a website build. Full packages are on our pricing page.",
    tiers: [
      {
        label: "Brand & landing UX",
        priceGhs: 3500,
        note: "Style guide, key screens, and handoff for up to 3 pages",
      },
      {
        label: "Product UI/UX",
        priceGhs: 8500,
        note: "Research, prototypes, and design system foundations",
      },
      {
        planId: "professional",
        label: "Design + build bundle",
        priceGhs: 14500,
        note: "Full UI/UX paired with Professional web delivery",
      },
    ],
  },
  websiteToMobile: {
    eyebrow: "Pricing",
    title: "Indicative conversion tiers",
    subtitle:
      "From store-ready wrappers to full native shells — scoped after we audit your existing website.",
    tiers: [
      {
        label: "Store-ready wrapper",
        priceGhs: 8000,
        note: "Package your site for App Store and Play Store submission",
      },
      {
        label: "Enhanced native shell",
        priceGhs: 12000,
        note: "Push notifications, offline pages, and native navigation",
      },
      {
        planId: "professional",
        label: "Web + both stores",
        priceGhs: 26500,
        note: "Professional web delivery plus iOS and Android",
      },
    ],
  },
} as const satisfies Record<string, ServicePricingStripContent>;

/** Compact row for hub pages — the three core delivery packages */
export const corePackageSummary = pricingPlans.map((plan) => ({
  id: plan.id,
  name: plan.name,
  priceGhs: plan.priceGhs,
  desc: plan.desc,
}));

/** Flat list for structured data — core packages plus service-specific starting offers */
export const pricingOfferCatalog = [
  ...pricingPlans.map((plan) => ({
    id: plan.id,
    name: `${plan.name} package`,
    description: plan.desc,
    priceGhs: plan.priceGhs,
    urlPath: `/pricing#${plan.id}`,
    category: "Core delivery package",
  })),
  ...Object.values(servicePricingHints).flatMap((hint) =>
    hint.tiers
      .filter((tier) => !("planId" in tier))
      .map((tier) => ({
        id: tier.label.toLowerCase().replace(/\s+/g, "-"),
        name: tier.label,
        description: tier.note,
        priceGhs: tier.priceGhs,
        urlPath: "/pricing",
        category: hint.title,
      })),
  ),
  ...pricingAddOns.map((addon) => ({
    id: addon.name.toLowerCase().replace(/\s+/g, "-"),
    name: addon.name,
    description: addon.note,
    priceGhs: addon.priceGhs,
    urlPath: "/pricing",
    category: "Add-on",
  })),
] as const;

export const pricingFaqItems = [
  {
    q: "Are these prices final?",
    a: "No — published tiers are starting prices in Ghana cedis. After we review your brief, we issue a fixed quote with stage payments.",
  },
  {
    q: "What is included in each package?",
    a: "Startup covers up to 5 pages with basic search setup and 30 days of support. Professional adds custom design, analytics, and 90 days of support. Enterprise covers larger web systems, a security review, a dedicated delivery lead, and six months of support. See the comparison table for the full breakdown.",
  },
  {
    q: "Can I add a mobile app to a web package?",
    a: "Yes. A single-platform iOS or Android app starts from GHS 12,000 as an add-on on any package. Cross-platform builds are quoted separately. Mobile is never bundled into Enterprise web pricing.",
  },
  {
    q: "Do you accept Paystack or Mobile Money for project payments?",
    a: "Yes. We bill in Ghana cedis and can take stage payments through Paystack and Mobile Money.",
  },
  {
    q: "How does this compare to hiring in-house in Accra?",
    a: "Packages often cost less than a six-month in-house hire when you factor in recruitment, benefits, and tools — especially for a defined launch. Our insights article on agency vs in-house has a cost map for Ghana teams.",
  },
  {
    q: "What if my project does not fit a tier?",
    a: "Use the project calculator for a tailored GHS range, or contact us. Most projects mix a package baseline with add-ons such as extra connections or a monthly care plan.",
  },
  {
    q: "How much does a security assessment cost?",
    a: "Basic vulnerability reviews start from GHS 4,500. Hardening with fix rounds starts from GHS 12,000. Larger security work sits inside our GHS 30,000+ Enterprise delivery tier.",
  },
] as const;

/** @deprecated Use `formatPlanPrice(plan.priceGhs)` — kept for any legacy string consumers */
export const pricingPlansLegacy = pricingPlans.map((plan) => ({
  ...plan,
  price: formatPlanPrice(plan.priceGhs),
}));
