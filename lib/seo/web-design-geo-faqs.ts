import type { GooglePlaceStats } from "@/lib/google-places-stats";
import { googleBusinessProfile } from "@/lib/startup-agency/google-business";
import { formatReviewsTrustLine } from "@/lib/trust/review-trust";

export function webDesignGhanaFaqs(stats: GooglePlaceStats) {
  const reviews = formatReviewsTrustLine(stats);
  return [
    {
      question: "What is the starting price for web design in Ghana?",
      answer:
        "Company website packages start at GHS 6,000 (Startup), GHS 14,500 (Professional), and GHS 30,000 (Enterprise). See our pricing page and the website cost in Ghana guide for what each includes.",
    },
    {
      question: "Do you serve all of Ghana?",
      answer:
        "Yes. We design and build in Accra for teams in Kumasi, Tema, Takoradi, Cape Coast, Tamale, and elsewhere. A screen-share call works when travel is not practical.",
    },
    {
      question: "What does a web design company in Ghana deliver?",
      answer:
        "Page structure, visuals, and a phone layout for a company site or a landing page. You approve the pages, then we build the site. For a web app, see web development in Ghana.",
    },
    {
      question: "Best website design company in Ghana — why OceanCyber?",
      answer: `We publish our GHS packages and live client sites. ${reviews}. One team handles design, the build, online stores with MoMo or Paystack, and hosting when you need it.`,
    },
    {
      question: "Do you build online store websites in Ghana?",
      answer:
        "Yes. Online stores and product sites, with checkout for buyers in Ghana. See our ecommerce service, and ThinQ Shopping in the portfolio.",
    },
    {
      question: "Where is your office?",
      answer: `Our only office is at ${googleBusinessProfile.address.street}, Accra. ${reviews}.`,
    },
    {
      question: "What kinds of websites do you design and build?",
      answer:
        "Company sites, landing pages, and online stores. Mobile apps, hosting, and domains are available when the project needs them.",
    },
    {
      question: "How do we start?",
      answer:
        "Choose Get started and send your pages, budget, and timeline. We match you to a package and send a written quote before we start the build.",
    },
  ];
}

export function webDesignAccraFaqs(stats: GooglePlaceStats) {
  const reviews = formatReviewsTrustLine(stats);
  return [
    {
      question: "What is the starting price for web design in Accra?",
      answer:
        "Packages start at GHS 6,000 for a five-page company site. Professional and Enterprise add custom UI, payments, and larger scope — see our pricing page.",
    },
    {
      question: "Best web design company in Accra — why choose OceanCyber?",
      answer: `We are website designers and developers at ${googleBusinessProfile.address.street} with published GHS packages and live client sites. ${reviews}.`,
    },
    {
      question: "Do you only hand over a design file?",
      answer:
        "No. We design the pages, then build the site. For a web app, see web development in Accra.",
    },
    {
      question: "Where can we meet in Accra?",
      answer: `Our office is at ${googleBusinessProfile.address.street}. Call ${googleBusinessProfile.phoneDisplay} to book a visit. ${reviews}.`,
    },
  ];
}
