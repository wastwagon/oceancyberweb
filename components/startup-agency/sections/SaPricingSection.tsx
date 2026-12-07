"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { SITE_CTA, getStartedHref } from "@/lib/marketing/site-cta";
import { pricingPlans } from "@/lib/startup-agency/pricing";

export function SaPricingSection() {
  return (
    <section
      id="pricing"
      className="scroll-mt-28 border-b border-sa-border bg-sa-bg py-8 outline-none md:scroll-mt-32 md:py-10"
    >
      <div className="sa-container">
        <SaReveal className="mb-5 md:mb-6">
          <SaSectionHeader
            eyebrow="Pricing"
            title="Clear pricing in cedis"
            subtitle={
              <>
                Starting prices in Ghana cedis. We confirm a fixed quote after we review your
                brief — or try{" "}
                <Link href={SITE_CTA.estimateInCedis.href} className="sa-text-link">
                  {SITE_CTA.estimateInCedis.label}
                </Link>
                .
              </>
            }
          />
          <div className="mt-3">
            <Link
              href={SITE_CTA.comparePackages.href}
              className="inline-flex min-h-10 items-center text-sm font-medium text-sa-primary underline underline-offset-4 hover:text-white"
            >
              {SITE_CTA.comparePackages.label}
            </Link>
          </div>
        </SaReveal>

        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          {pricingPlans.map((plan, i) => (
            <SaReveal key={plan.name} delay={i * 0.08}>
              <div
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:border-sa-primary/40 md:p-5 ${
                  plan.featured
                    ? "border-sa-primary bg-sa-surface/80"
                    : "border-sa-border bg-sa-surface/30"
                }`}
              >
                {plan.featured ? (
                  <div className="mb-2 inline-flex self-start rounded-full bg-sa-primary px-2.5 py-0.5 text-xs font-semibold text-black">
                    Popular
                  </div>
                ) : null}

                <div className="mb-3">
                  <h3 className="font-heading text-xl font-bold text-white transition-colors group-hover:text-sa-primary">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-snug text-sa-muted line-clamp-2">
                    {plan.desc}
                  </p>
                </div>

                <div className="mb-4 flex items-baseline gap-1.5">
                  <span className="text-xs font-medium text-sa-muted">From</span>
                  <span className="font-heading text-2xl font-bold tracking-tight text-white md:text-3xl">
                    GHS {plan.priceGhs.toLocaleString("en-GH")}
                  </span>
                </div>

                <ul className="flex-1 space-y-2.5 border-t border-sa-border pt-4">
                  {plan.homepageFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-sa-muted">
                      <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sa-primary/10 text-sa-primary">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={
                    plan.featured ? getStartedHref({ plan: plan.id }) : `/pricing#${plan.id}`
                  }
                  className={`mt-5 sa-btn-${plan.featured ? "primary" : "outline"} group w-full !min-h-10 !py-2 text-sm`}
                >
                  {plan.featured ? `Choose ${plan.name}` : "View full details"}
                  <ArrowRight className="ml-2 inline h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </SaReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
