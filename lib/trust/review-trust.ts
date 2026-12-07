import type { GooglePlaceStats } from "@/lib/google-places-stats";
import { googleBusinessProfile } from "@/lib/startup-agency/google-business";
import { readEnvGbpOverride, staticGbpFallback } from "@/lib/trust/gbp-fallback";

export function fallbackPlaceStats(): GooglePlaceStats {
  const env = readEnvGbpOverride();
  const { rating, reviewCount } = staticGbpFallback();
  return {
    rating,
    reviewCount,
    source: env ? "env-config" : "fallback",
  };
}

export function formatReviewsTrustLine(stats: GooglePlaceStats): string {
  return `Rated ${stats.rating.toFixed(1)} from ${stats.reviewCount} Google review${stats.reviewCount === 1 ? "" : "s"}`;
}

/** Schema.org AggregateRating — keep in sync with Google Business Profile. */
export function buildAggregateRatingJsonLd(stats: GooglePlaceStats) {
  return {
    "@type": "AggregateRating" as const,
    ratingValue: stats.rating,
    reviewCount: stats.reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

export function formatCompanyPresenceLine(_stats: GooglePlaceStats): string {
  return "One Accra team designs, builds, hosts, and handles security — with prices published in Ghana cedis.";
}

export function buildTrustBlurb(stats: GooglePlaceStats) {
  const reviews = formatReviewsTrustLine(stats);
  return {
    short: "Company sites from GHS 6,000. Apps from GHS 12,000. Security reviews from GHS 4,500.",
    office: `One office at ${googleBusinessProfile.address.street}, Accra.`,
    seo: `OceanCyber is a web and mobile development agency in Accra — design, engineering, hosting, and security in one team. ${googleBusinessProfile.teamSize} people since ${googleBusinessProfile.foundedYear}, ${reviews.toLowerCase()}. Office: ${googleBusinessProfile.address.street}.`,
    reviewsOnly: reviews,
  };
}

export type TrustSignalIcon = "award" | "star" | "shield";

export type TrustSignal = {
  icon: TrustSignalIcon;
  stat: string;
  title: string;
  body: string;
};

export function buildTrustSignals(stats: GooglePlaceStats): TrustSignal[] {
  return [
    {
      icon: "award",
      stat: "18+",
      title: "Years in business",
      body: "Live client sites you can open before you sign.",
    },
    {
      icon: "star",
      stat: `${stats.rating.toFixed(1)}★`,
      title: "Google rating",
      body: `${stats.reviewCount} verified Google reviews from web, mobile, and security work. See our Google reviews page.`,
    },
    {
      icon: "shield",
      stat: "GHS",
      title: "Published pricing",
      body: "Startup, Professional, and Enterprise tiers — scope confirmed before the build starts.",
    },
  ];
}

export type HomeFaqItem = { q: string; a: string };

export function buildHomeFaqItems(_stats: GooglePlaceStats): HomeFaqItem[] {
  return [
    {
      q: "How much does a company website cost in Ghana?",
      a: "Starting prices in Ghana cedis: Startup from GHS 6,000 (up to 5 pages), Professional from GHS 14,500 (custom design, up to 12 pages), and Enterprise from GHS 30,000 (larger web systems with a named project lead). After we review your brief, we confirm a fixed quote paid in stages.",
    },
    {
      q: "How do we start a project?",
      a: "Use Get started or Contact. Tell us your goals, budget in cedis, and launch date — we reply with the right package or next step. From the pricing page you can also open Estimate in cedis for a rough GHS range before you speak with us.",
    },
    {
      q: "How long does a build take?",
      a: "Startup sites usually take 3–5 weeks. Professional builds about 6–10 weeks. Enterprise work is 10–16 weeks or more, depending on scope. You get preview links you can open on your phone at each stage.",
    },
    {
      q: "What is included in each package?",
      a: "Startup: a company website, basic search setup, one Paystack or Mobile Money checkout, and 30 days of support. Professional: custom design, analytics, more connections (for example email or SMS), and 90 days of support. Enterprise: a larger web system, staff logins where needed, a security review, and six months of support. Mobile apps are separate — from GHS 12,000 — and are not included in Enterprise web pricing.",
    },
    {
      q: "Do you set up Paystack and Mobile Money?",
      a: "Yes. We connect Paystack and Mobile Money (MoMo) on websites and shops so customers can pay the way Ghanaians already pay. The same Accra team can also handle hosting, domains, and SSL.",
    },
    {
      q: "Can we change a package or add a mobile app?",
      a: "Yes. Startup, Professional, and Enterprise are starting points — we match pages, payments, and timeline to your business. An iOS or Android app starts from GHS 12,000 as an add-on on any package.",
    },
    {
      q: "How do you bill, and what support do we get after launch?",
      a: "Most projects are paid in stages tied to agreed deliverables, written in the proposal before we start. Support is included for 30 days (Startup), 90 days (Professional), or 6 months (Enterprise). After that you can keep a monthly care plan if you want ongoing help.",
    },
  ];
}
