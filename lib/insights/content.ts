import { insightCoverPath } from "@/lib/insights/covers";
import { DWUMAPOS_STARTER_MONTHLY_GHS } from "@/lib/marketing/company-identity";

export type InsightLink = {
  href: string;
  label: string;
};

export type InsightSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: InsightLink[];
};

export type InsightPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Editorial body shown on the article page. */
  paragraphs: string[];
  /** Optional headed sections. When present, they render after the opening paragraphs. */
  sections?: InsightSection[];
  related?: InsightLink[];
  image: string;
  category: string;
  date: string;
  readTime: string;
  /** Named author for E-E-A-T — defaults applied in loader when omitted. */
  authorName?: string;
  /** ISO date when facts were last reviewed. */
  lastReviewed?: string;
};

export const DEFAULT_INSIGHT_AUTHOR = "Gilbert Kwabena Amidu";

export function insightAuthorName(post: InsightPost): string {
  return post.authorName?.trim() || DEFAULT_INSIGHT_AUTHOR;
}

export function insightLastReviewedIso(post: InsightPost): string {
  return post.lastReviewed || "2026-11-01";
}

export const insightCategories = [
  "All",
  "Security",
  "Technology",
  "Finance",
  "Fintech",
  "Business",
  "Innovation",
  "Compliance",
] as const;

const VALID_FILTER_CATEGORIES = new Set<string>(
  insightCategories.filter(
    (c): c is Exclude<(typeof insightCategories)[number], "All"> => c !== "All",
  ),
);

export const insightPosts: InsightPost[] = [
  {
    slug: "future-cybersecurity-africa",
    title: "The Future of Cybersecurity in Africa",
    excerpt:
      "Exploring the evolving cybersecurity landscape across African nations and the unique challenges and opportunities that lie ahead.",
    paragraphs: [
      "Africa’s digital economies are expanding faster than many legacy security programmes can absorb. That gap shows up as phishing-driven fraud, ransomware targeting SMEs, and inconsistent visibility into cloud and mobile-first stacks.",
      "National frameworks and sector regulators are maturing, but execution still varies by industry and company size. The teams that win treat security as a product discipline: measurable controls, incident playbooks, and executive-level accountability—not checkbox audits alone.",
      "For leaders delivering software or operating critical services, the practical sequence is risk prioritisation, identity and endpoint hygiene, logging that supports investigation, and vendor oversight that matches how data actually flows.",
    ],
    image: insightCoverPath("future-cybersecurity-africa"),
    category: "Security",
    date: "March 15, 2024",
    readTime: "5 min read",
  },
  {
    slug: "digital-transformation-ghana",
    title: "Going digital in Ghana without the buzzwords",
    excerpt:
      "How Ghana businesses actually digitise payments, ordering, and service channels — and what to fix so the back office keeps up.",
    paragraphs: [
      "In Ghana, digital work often starts with customer-facing channels — payments, ordering, and service delivery — while back-office systems catch up. That order makes sense when revenue is urgent, but it creates messy integrations if core data stays fragmented.",
      "Teams that win pick a few measurable outcomes: shorter fulfilment, fewer manual reconciliations, and clear ownership between business and engineering.",
      "Local context matters. Regulation, telco and banking rails, and real connectivity should shape architecture early — not after launch.",
    ],
    image: insightCoverPath("digital-transformation-ghana"),
    category: "Technology",
    date: "March 10, 2024",
    readTime: "7 min read",
  },
  {
    slug: "fintech-banking-unbanked",
    title: "Fintech Revolution: Banking the Unbanked",
    excerpt:
      "Examining how fintech solutions are bringing financial services to underserved communities across Africa.",
    paragraphs: [
      "Mobile money demonstrated that reliable rails plus simple UX can move inclusion faster than traditional branch expansion. The next wave layers credit, savings, and business tools on those same habits — often with stricter fraud expectations.",
      "Building for underserved users means designing for intermittent connectivity, shared devices, and support channels that do not assume desktop literacy. Interfaces must build trust step by step.",
      "Compliance and partnership rules are not overhead — they protect users and keep products stable when volumes spike or regulation shifts.",
    ],
    image: insightCoverPath("fintech-banking-unbanked"),
    category: "Finance",
    date: "March 5, 2024",
    readTime: "6 min read",
  },
  {
    slug: "ecommerce-emerging-markets",
    title: "E-commerce Growth in Emerging Markets",
    excerpt:
      "Strategies for success in the rapidly growing e-commerce sector across emerging African economies.",
    paragraphs: [
      "Growth is rarely limited by storefront templates — it is constrained by logistics, returns, payments acceptance, and honest merchandising. Operators who map the full journey beat those who optimise ads alone.",
      "Checkout friction remains the silent killer: carrier-defined delivery expectations, cash versus digital incentives, and clear duty or fee disclosure matter more than marginal conversion tweaks.",
      "Inventory and supplier coordination systems become the bottleneck at scale. Investing early in operational visibility pays off when traffic spikes during campaigns.",
    ],
    image: insightCoverPath("ecommerce-emerging-markets"),
    category: "Business",
    date: "February 28, 2024",
    readTime: "8 min read",
  },
  {
    slug: "ai-ml-practical",
    title: "AI and Machine Learning: Practical Applications",
    excerpt:
      "Real-world applications of AI and ML technologies that are transforming industries today.",
    paragraphs: [
      "Useful ML deployments start with a decision pipeline: what input data exists, what decision it supports, and how errors show up to customers or staff. Without that clarity, models become demos.",
      "Document extraction, support triage, forecasting, and ranking are common early wins because evaluation is straightforward and humans remain in the loop during rollout.",
      "Responsible rollout includes monitoring drift, documenting limitations, and avoiding features that infer sensitive attributes without governance. Moving fast still requires audit trails.",
    ],
    image: insightCoverPath("ai-ml-practical"),
    category: "Innovation",
    date: "February 20, 2024",
    readTime: "10 min read",
  },
  {
    slug: "ghana-momo-economy",
    title: "Navigating the GH¢3 Trillion Mobile Money Economy",
    excerpt:
      "How Ghana's mobile money volume reshapes product design, fraud controls, and partnership strategy for fintech and commerce teams.",
    paragraphs: [
      "Ghana's mobile money rails now move volumes that rival many traditional banking segments. For product teams, that scale changes the baseline: users expect instant transfers, agent-network fallbacks, and reconciliation that survives end-of-day spikes.",
      "Winning operators treat MoMo as infrastructure—not a checkout checkbox. That means clear fee disclosure, idempotent payment callbacks, dispute flows tied to telco statements, and fraud monitoring tuned to SIM-swap and social-engineering patterns common in high-velocity wallets.",
      "Partnership governance matters as much as UX. API uptime, settlement timing, and KYC handoffs between aggregators and merchants should be contracted early. Teams that map money movement before marketing spend avoid painful retrofits when volume grows.",
    ],
    image: insightCoverPath("ghana-momo-economy"),
    category: "Finance",
    date: "May 12, 2024",
    readTime: "6 min read",
  },
  {
    slug: "ghana-cybersecurity-trends",
    title: "Why Cyberattacks on Ghanaian Businesses Rose 50% in 2024",
    excerpt:
      "The threat patterns driving higher incident rates for Ghanaian SMEs—and the controls that reduce exposure without slowing delivery.",
    paragraphs: [
      "Rising attack rates against Ghanaian businesses reflect a familiar mix: phishing aimed at finance and HR inboxes, exposed admin panels on hastily launched sites, and credential reuse across business email and cloud tools.",
      "SMEs are hit hardest because security is often deferred until after launch. The practical fix is sequencing: MFA on email and admin accounts, patched dependencies on public-facing apps, backups that are tested—not just scheduled—and an incident contact list before campaigns go live.",
      "Leaders should align security spend with revenue risk. Payment flows, customer data, and brand-facing properties deserve earlier hardening than internal experiments. Measurable baselines—patch age, MFA coverage, phishing simulation results—beat generic awareness slides.",
    ],
    image: insightCoverPath("ghana-cybersecurity-trends"),
    category: "Security",
    date: "April 18, 2024",
    readTime: "5 min read",
  },
  {
    slug: "ecommerce-growth-ghana",
    title: "Preparing for Ghana's US$1 Billion E‑commerce Boom in 2025",
    excerpt:
      "What merchants and marketplaces should invest in now—logistics, payments, and ops systems—to capture Ghana's accelerating online retail growth.",
    paragraphs: [
      "Ghana's e-commerce trajectory is less about storefront aesthetics and more about fulfillment truth: accurate delivery windows, returns policies customers trust, and payment options that match how people actually pay on mobile.",
      "Operators preparing for the next growth wave should prioritize inventory visibility, carrier integrations with realistic SLA messaging, and checkout flows that surface fees before confirmation. Campaign traffic amplifies weak ops faster than it fixes them.",
      "Platform choices should support scale without re-platforming every year — catalogue tooling, promo engines, and reporting that finance and marketing both trust. Teams that build operational muscle early compound gains when demand spikes.",
    ],
    image: insightCoverPath("ecommerce-growth-ghana"),
    category: "Business",
    date: "March 22, 2024",
    readTime: "7 min read",
  },
  {
    slug: "data-privacy-compliance",
    title: "Data Privacy and Compliance in the Digital Age",
    excerpt:
      "Understanding data protection regulations and implementing effective privacy measures for your business.",
    paragraphs: [
      "Privacy expectations have converged globally even where statutes differ: collect less, explain clearly, secure storage and transfers, and respond to individuals without friction.",
      "Engineering teams implement privacy through data inventories, retention limits, access controls, and breach procedures—not through policy PDFs alone.",
      "For cross-border services, vendor contracts and subprocessors must match where data is processed and who can access it. Early mapping prevents emergency redesigns.",
      "In Ghana, the Data Protection Act and Data Protection Commission guidance mean product and engineering leaders should be involved early. Consent banners, privacy notices, and actual data flows must align — especially for SaaS, fintech, and customer portals.",
      "A practical operating model is to maintain a living data register, assign owners for each system that stores personal data, and rehearse breach response before regulators or enterprise clients ask for evidence.",
    ],
    image: insightCoverPath("data-privacy-compliance"),
    category: "Compliance",
    date: "February 15, 2024",
    readTime: "7 min read",
    authorName: DEFAULT_INSIGHT_AUTHOR,
    lastReviewed: "2026-11-01",
  },
  {
    slug: "pos-vs-ecommerce-ghana-2026",
    title: "In-store POS vs an ecommerce website in Ghana",
    excerpt:
      "Counter sales, branches, and MoMo at the till are not the same problem as a Paystack checkout online — here is how to choose and where OceanCyber fits.",
    paragraphs: [
      "Retail teams in Ghana often ask for “a system to sell” when they mean two different things: staff ringing up walk-in customers at a branch, or customers paying on a website or app. Mixing the two in one brief leads to wrong budgets and the wrong vendor.",
      "OceanCyber designs and builds marketing sites and ecommerce stores — catalogue, checkout, Paystack and Mobile Money, delivery notes — from GHS 6,000 upward. That is custom or platform-led web commerce, not counter POS software.",
      "In-store POS — live stock, branches, kitchen or pharmacy workflows — is DwumaPOS, our flagship product on dwumapos.com. OceanCyber builds custom websites and ecommerce stores separately when you need a bespoke build rather than shop-scale POS software.",
    ],
    sections: [
      {
        heading: "Choose ecommerce when",
        paragraphs: ["OceanCyber can scope and build the storefront and checkout."],
        bullets: [
          "Customers discover products online and pay before pickup or delivery.",
          "You need SEO, campaigns, and a branded domain.",
          "Checkout must use Paystack or Mobile Money on the web.",
        ],
        links: [
          { href: "/services/ecommerce", label: "E-commerce service" },
          { href: "/guides/ecommerce-website-timeline-ghana", label: "Ecommerce timeline in Ghana" },
        ],
      },
      {
        heading: "Read POS guides when",
        paragraphs: [
          `Use DwumaPOS (from GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month with a 30-day trial) or our short summary guides — then open dwumapos.com for full pricing and setup.`,
        ],
        bullets: [
          "Staff sell at a physical counter or multiple branches.",
          "You need inventory, receipts, and branch reporting at the till.",
          "You want DwumaPOS plan comparisons in Ghana cedis.",
        ],
        links: [
          { href: "/guides/dwumapos-for-ghana-shops", label: "DwumaPOS for Ghana shops" },
          { href: "/guides/dwumapos-restaurant-pos-ghana", label: "Restaurant POS guide" },
          { href: "/guides/dwumapos-pharmacy-pos-ghana", label: "Pharmacy POS guide" },
        ],
      },
    ],
    related: [
      { href: "/help-center", label: "Help center — POS vs ecommerce article" },
      { href: "/guides/accept-mobile-money-paystack", label: "Mobile Money and Paystack" },
    ],
    image: insightCoverPath("pos-vs-ecommerce-ghana-2026"),
    category: "Business",
    date: "October 28, 2026",
    readTime: "4 min read",
    authorName: DEFAULT_INSIGHT_AUTHOR,
    lastReviewed: "2026-11-15",
  },
  {
    slug: "google-maps-web-design-ghana-2026",
    title: "How Ghanaians pick a web design company on Google Maps",
    excerpt:
      "What “best web design company” and “website developers” searches mean in Accra — and how to compare packages, reviews, and real delivery before you call.",
    paragraphs: [
      "Most buyers in Ghana search Google Maps for best web design company in Ghana, website developers in Accra, or web development company — not “hire a developer.” Rankings blend reviews, profile services, and review text that mentions real deliverables.",
      "Compare teams on published GHS prices, live portfolio URLs, and consistent office details — not keyword-stuffed business names that risk policy issues.",
    ],
    sections: [
      {
        heading: "Pages that match how you searched",
        paragraphs: ["Use local owner pages for design vs development intent."],
        links: [
          { href: "/services/web-design-in-ghana", label: "Web design company in Ghana" },
          { href: "/services/web-development-in-ghana", label: "Website developers in Ghana" },
        ],
      },
      {
        heading: "Managing your own Maps listing",
        paragraphs: ["Use Company facts for paste-ready GBP description, services, and Q&A."],
        links: [
          { href: "/facts", label: "Company facts & Maps kit" },
          { href: "/help-center", label: "Help center" },
        ],
      },
    ],
    related: [
      { href: "/guides/website-cost-in-ghana", label: "Website cost in Ghana" },
      { href: "/insights/pos-vs-ecommerce-ghana-2026", label: "POS vs ecommerce in Ghana" },
      { href: "/reviews", label: "Google reviews" },
    ],
    image: insightCoverPath("digital-transformation-ghana"),
    category: "Business",
    date: "October 28, 2026",
    readTime: "3 min read",
  },
];

export function getInsightPostBySlug(slug: string): InsightPost | undefined {
  return insightPosts.find((p) => p.slug === slug);
}

export function insightArticlePath(slug: string): string {
  return `/insights/${slug}`;
}

/** Normalizes `category` query value to a tab label (`All` or a known category). */
export function parseInsightCategoryParam(raw: string | null): string {
  if (!raw || raw === "All") return "All";
  return VALID_FILTER_CATEGORIES.has(raw) ? raw : "All";
}

/** Builds `/insights` URL with optional `q` and `category` (omit when All). */
export function buildInsightsHref(q: string, categoryLabel: string): string {
  const params = new URLSearchParams();
  const trimmed = q.trim();
  if (trimmed) params.set("q", trimmed);
  if (categoryLabel !== "All") params.set("category", categoryLabel);
  const qs = params.toString();
  return qs ? `/insights?${qs}` : "/insights";
}
