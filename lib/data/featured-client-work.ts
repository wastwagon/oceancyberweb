import { siteImagePaths } from "@/lib/seo/site-image-paths";

/** Live client deliveries — cards link out; preview images from live URL screenshots. */
export type FeaturedClientWork = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Screenshot from liveUrl — regenerate via npm run capture:live-previews */
  image: string;
  liveUrl: string;
};

export const featuredClientWork: FeaturedClientWork[] = [
  {
    slug: "fitch-advisory",
    title: "Fitch Advisory",
    category: "Advisory & Consultancy",
    summary:
      "Public website for an Accra advisory firm — services, insights, and sector pages clients can open today.",
    image: siteImagePaths.portfolioLive.fitchAdvisory,
    liveUrl: "https://www.fitchadvisory.com/",
  },
  {
    slug: "fitch-attorneys",
    title: "Fitch Attorneys",
    category: "Legal Services",
    summary:
      "Corporate law firm site covering practice areas, sectors, and how clients get in touch.",
    image: siteImagePaths.portfolioLive.fitchAttorneys,
    liveUrl: "https://www.fitchattorneys.com/",
  },
  {
    slug: "africa-governance-centre",
    title: "Africa Governance Centre",
    category: "Governance & Policy",
    summary:
      "Programmes, research, and events site for a continental governance centre.",
    image: siteImagePaths.portfolioLive.africaGovernanceCentre,
    liveUrl: "https://www.africagovernancecentre.org/",
  },
  {
    slug: "thinq-shopping",
    title: "ThinQ Shopping",
    category: "E-Commerce & Services",
    summary:
      "Mobile shopping app with product browsing and Paystack / Mobile Money checkout.",
    image: siteImagePaths.portfolioLive.thinqShopping,
    liveUrl: "https://thinqshopping.app/",
  },
];

export function getFeaturedClientBySlug(slug: string): FeaturedClientWork | undefined {
  return featuredClientWork.find((item) => item.slug === slug);
}

export const featuredClientSlugs = featuredClientWork.map((item) => item.slug);
