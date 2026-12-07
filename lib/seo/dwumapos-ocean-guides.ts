import type { IntentPage } from "@/lib/seo/intent-pages";
import {
  DWUMAPOS_AI_URL,
  DWUMAPOS_ENTERPRISE_URL,
  DWUMAPOS_PAYMENTS_LINE,
  DWUMAPOS_PRICING_URL,
  DWUMAPOS_PRODUCT_SENTENCE,
  DWUMAPOS_RELATIONSHIP_LINE,
  DWUMAPOS_SIGNUP_URL,
  DWUMAPOS_SITE_URL,
  DWUMAPOS_STARTER_MONTHLY_GHS,
  DWUMAPOS_TRIAL_SENTENCES,
  DWUMAPOS_YEARLY_LINE,
  OCEANCYBER_CUSTOM_SITE_PITCH,
} from "@/lib/marketing/company-identity";

const GUIDE_DATE = "2026-12-07";

const planFacts = `Starter is GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month. 1 branch. 3 staff. Offline on POS Desktop for up to 3 days. Business is GHS 249/month. Up to 3 branches. 10 staff. Offline on POS Desktop for up to 7 days. Unlimited products on both. More than 3 branches is Enterprise: ${DWUMAPOS_ENTERPRISE_URL}. ${DWUMAPOS_YEARLY_LINE}`;

const paymentsParagraph =
  "The shop connects its own Paystack or Hubtel account. Customer MoMo and card go to that account. DwumaPOS never holds buyer money. The DwumaPOS fee is the software plan only. Paystack and Hubtel charge their own fee on each transaction. A shop that wants its bank connected asks DwumaPOS and shares the connection guide from the bank.";

const offlineParagraph =
  "POS Desktop runs on Windows or Mac. When the internet is down, staff take cash, or MoMo after the customer has paid and staff have confirmed it on their phone. Live MoMo and card need internet. Sales sync when the internet is back.";

const deliveryParagraph =
  "The shop chooses collect at the shop, its own rider, a Dwuma rider, or a courier (Terminal Africa in Ghana). Cash on delivery works only with the shop’s own rider. For a Dwuma rider, the customer pays by MoMo or card before the rider collects the order. Pickup and shop delivery are included. There is no separate delivery-app software fee. Courier charges show at checkout. The shop collects that money and pays its riders or the courier.";

const canonicalShop = DWUMAPOS_SITE_URL;
const canonicalRestaurant = `${DWUMAPOS_SITE_URL}/solutions/restaurant-pos-ghana`;
const canonicalPharmacy = `${DWUMAPOS_SITE_URL}/solutions/pharmacy-pos-ghana`;

/** Short summaries on OceanCyber — canonical URLs point to DwumaPOS. */
export const dwumaPosOceanGuideSlugs = [
  "dwumapos-for-ghana-shops",
  "dwumapos-restaurant-pos-ghana",
  "dwumapos-pharmacy-pos-ghana",
] as const;

export const dwumaPosOceanIntentGuides: readonly IntentPage[] = [
  {
    kind: "guide",
    slug: "dwumapos-for-ghana-shops",
    title: "DwumaPOS for Ghana shops",
    metaTitle: "DwumaPOS for Ghana shops — summary | OceanCyber",
    description:
      "Website, POS, Marketplace, and shop delivery on one stock list. Starter GHS 79/month. Business GHS 249/month. Get started with 30 days on your own shop. Those 30 days start on Business.",
    openGraphLocale: "en_GH",
    dateModified: GUIDE_DATE,
    canonicalExternal: canonicalShop,
    eyebrow: "Flagship product",
    image: "/images/articles/dwumapos-shop-ghana.png",
    imageAlt: "POS and phone in a Ghana shop",
    intro: `${DWUMAPOS_PRODUCT_SENTENCE} When WhatsApp and the POS disagree on stock, you oversell. DwumaPOS keeps the same products in the shop and on the website.`,
    introParagraphs: [
      `${DWUMAPOS_RELATIONSHIP_LINE} ${OCEANCYBER_CUSTOM_SITE_PITCH}`,
      `${DWUMAPOS_TRIAL_SENTENCES} Every plan includes the website. ${planFacts} ${DWUMAPOS_PAYMENTS_LINE}`,
    ],
    sections: [
      {
        heading: "Payments",
        paragraphs: [paymentsParagraph],
        links: [
          { href: `${DWUMAPOS_SITE_URL}/payments`, label: "Payments and a bank connection" },
          { href: DWUMAPOS_PRICING_URL, label: "Pricing in GHS" },
        ],
        linksInline: true,
      },
      {
        heading: "When the internet is down",
        paragraphs: [offlineParagraph],
        links: [
          { href: `${DWUMAPOS_SITE_URL}/desktop`, label: "POS Desktop" },
        ],
        linksInline: true,
      },
      {
        heading: "Shop delivery",
        paragraphs: [deliveryParagraph],
        links: [
          { href: `${DWUMAPOS_SITE_URL}/solutions/delivery-drivers-ghana`, label: "Collect at the shop and riders" },
          { href: DWUMAPOS_AI_URL, label: "Product facts" },
          { href: DWUMAPOS_SIGNUP_URL, label: "Get started" },
        ],
        linksInline: true,
      },
    ],
    faqs: [
      {
        question: "Is DwumaPOS the same as a custom website from OceanCyber?",
        answer:
          "No. DwumaPOS is subscription software with a website, POS, Marketplace, and shop delivery on one stock list. OceanCyber builds custom websites, apps, and security projects as separate work.",
      },
      {
        question: "How much does DwumaPOS cost?",
        answer: `${planFacts} ${DWUMAPOS_TRIAL_SENTENCES}`,
      },
      {
        question: "Where do customer MoMo payments go?",
        answer:
          "To the Paystack or Hubtel account you connect. DwumaPOS bills the software plan only. Paystack and Hubtel charge their own fee on each transaction.",
      },
      {
        question: "What if I need more than 3 branches?",
        answer: `More than 3 branches is Enterprise: ${DWUMAPOS_ENTERPRISE_URL}`,
      },
    ],
    related: [
      { href: "/services/ecommerce", label: "Custom websites (OceanCyber)" },
      { href: "/guides/dwumapos-restaurant-pos-ghana", label: "Restaurant summary" },
      { href: "/guides/dwumapos-pharmacy-pos-ghana", label: "Pharmacy summary" },
    ],
    cta: {
      title: "Get started on DwumaPOS",
      body: DWUMAPOS_TRIAL_SENTENCES,
      href: DWUMAPOS_SIGNUP_URL,
      label: "Get started",
    },
  },
  {
    kind: "guide",
    slug: "dwumapos-restaurant-pos-ghana",
    title: "Restaurant POS on DwumaPOS",
    metaTitle: "Restaurant POS on DwumaPOS — summary | OceanCyber",
    description:
      "DwumaPOS for chop bars, cafés, and takeaway in Ghana: kitchen tickets, one stock list, collect at the shop, and shop delivery. Summary with a link to dwumapos.com.",
    openGraphLocale: "en_GH",
    dateModified: GUIDE_DATE,
    canonicalExternal: canonicalRestaurant,
    eyebrow: "Flagship product",
    image: "/images/articles/dwumapos-restaurant-ghana.png",
    imageAlt: "Restaurant POS and kitchen service in Ghana",
    intro:
      "Restaurants on DwumaPOS run floor service, kitchen tickets, and takeaway from one product list — the same dishes on the POS and the website, so a sold-out item does not stay for sale on WhatsApp.",
    introParagraphs: [
      DWUMAPOS_RELATIONSHIP_LINE,
      `${DWUMAPOS_PRODUCT_SENTENCE} ${OCEANCYBER_CUSTOM_SITE_PITCH}`,
    ],
    sections: [
      {
        heading: "Full restaurant setup on DwumaPOS",
        paragraphs: [
          "Table names, kitchen tickets, and shop delivery are documented on the DwumaPOS restaurant page.",
          deliveryParagraph,
        ],
        links: [
          { href: canonicalRestaurant, label: "Restaurant POS Ghana" },
          { href: DWUMAPOS_PRICING_URL, label: "Pricing" },
          { href: DWUMAPOS_SIGNUP_URL, label: "Get started" },
        ],
        linksInline: true,
      },
    ],
    faqs: [
      {
        question: "Are restaurant plans different from other shops?",
        answer:
          `Pricing is the same Starter and Business plans. Starter is GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month. Business is GHS 249/month. The shop type changes the POS tools and the website theme.`,
      },
      {
        question: "Can customers collect at the shop or get shop delivery?",
        answer: deliveryParagraph,
      },
    ],
    related: [
      { href: "/guides/dwumapos-for-ghana-shops", label: "Shop POS summary" },
      { href: "/services/web-development", label: "Custom restaurant websites" },
    ],
    cta: {
      title: "Get started on DwumaPOS",
      body: DWUMAPOS_TRIAL_SENTENCES,
      href: DWUMAPOS_SIGNUP_URL,
      label: "Get started",
    },
  },
  {
    kind: "guide",
    slug: "dwumapos-pharmacy-pos-ghana",
    title: "Pharmacy POS on DwumaPOS",
    metaTitle: "Pharmacy POS on DwumaPOS — summary | OceanCyber",
    description:
      "DwumaPOS for pharmacies and chemical shops in Ghana: batch and expiry on one stock list, shared with the website. Summary with a link to dwumapos.com and the Pharmacy Council note.",
    openGraphLocale: "en_GH",
    dateModified: GUIDE_DATE,
    canonicalExternal: canonicalPharmacy,
    eyebrow: "Flagship product",
    image: "/images/articles/dwumapos-pharmacy-pos-ghana.png",
    imageAlt: "Pharmacy POS in Ghana",
    intro:
      "Pharmacies use DwumaPOS for batch and expiry tracking on the same stock list as the website. Prescription rules stay on the DwumaPOS pharmacy page.",
    introParagraphs: [
      DWUMAPOS_RELATIONSHIP_LINE,
      "Selling medicines online in Ghana may require Pharmacy Council approval under ePharmacy — see https://www.pharmacycouncilgh.org/ before you list medicines on the website.",
    ],
    sections: [
      {
        heading: "Full pharmacy guide on DwumaPOS",
        paragraphs: [
          "Batch lists and pharmacy workflows are maintained on dwumapos.com. OceanCyber builds separate healthcare software on request.",
          `${DWUMAPOS_TRIAL_SENTENCES} Starter is GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month. Business is GHS 249/month.`,
        ],
        links: [
          { href: canonicalPharmacy, label: "Pharmacy POS Ghana" },
          { href: DWUMAPOS_PRICING_URL, label: "Pricing" },
          { href: "https://www.pharmacycouncilgh.org/", label: "Pharmacy Council Ghana" },
        ],
        linksInline: true,
      },
    ],
    faqs: [
      {
        question: "Does DwumaPOS register my pharmacy with regulators?",
        answer:
          "No. Confirm ePharmacy and other rules with the Pharmacy Council and your pharmacist before selling online.",
      },
      {
        question: "Where is the full compliance wording?",
        answer:
          "On dwumapos.com pharmacy pages and marketplace policies — not on this summary.",
      },
    ],
    related: [
      { href: "/industries/healthcare", label: "Custom healthcare software" },
      { href: "/guides/dwumapos-for-ghana-shops", label: "Shop POS summary" },
    ],
    cta: {
      title: "Get started on DwumaPOS",
      body: `${DWUMAPOS_TRIAL_SENTENCES} Starter is GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month. Business is GHS 249/month.`,
      href: DWUMAPOS_SIGNUP_URL,
      label: "Get started",
    },
  },
];

export function replaceDwumaPosOceanGuides(pages: readonly IntentPage[]): IntentPage[] {
  const shortBySlug = new Map(dwumaPosOceanIntentGuides.map((p) => [p.slug, p]));
  const replaced = pages.map((page) => {
    if (page.kind !== "guide") return page;
    return shortBySlug.get(page.slug) ?? page;
  });
  const present = new Set(replaced.map((page) => page.slug));
  const missing = dwumaPosOceanIntentGuides.filter((page) => !present.has(page.slug));
  return [...replaced, ...missing];
}
