import Link from "next/link";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { StartupAgencyFaq } from "@/components/startup-agency/StartupAgencyFaq";
import { faqItems } from "@/lib/startup-agency/content";
import { SITE_CTA } from "@/lib/marketing/site-cta";
import type { HomeFaqItem } from "@/lib/trust/review-trust";

type Props = {
  items?: readonly HomeFaqItem[];
};

export function SaHomeFaqSection({ items = faqItems }: Props) {
  return (
    <section
      id="faq"
      className="scroll-mt-28 border-b border-sa-border bg-sa-bg py-8 outline-none md:scroll-mt-32 md:py-10"
    >
      <FaqPageJsonLd items={items} />
      <div className="sa-container">
        <SaReveal className="mb-5 md:mb-6">
          <SaSectionHeader
            eyebrow="FAQ"
            title="Common questions"
            subtitle="Straight answers on Ghana cedis pricing, timelines, packages, and how an Accra project runs."
          />
        </SaReveal>

        <StartupAgencyFaq items={items} />

        <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-sa-muted">
          Still unsure?{" "}
          <Link href={SITE_CTA.comparePackages.href} className="sa-text-link">
            Compare packages
          </Link>
          {" · "}
          <Link href={SITE_CTA.talkToTeam.href} className="sa-text-link">
            {SITE_CTA.talkToTeam.label}
          </Link>
        </p>
      </div>
    </section>
  );
}
