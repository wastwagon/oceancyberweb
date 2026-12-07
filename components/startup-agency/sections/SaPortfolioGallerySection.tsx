"use client";

import Link from "next/link";
import { Suspense } from "react";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { PortfolioTabbedGallery } from "@/components/portfolio/PortfolioTabbedGallery";
import { SITE_CTA } from "@/lib/marketing/site-cta";
import { portfolioSectionIntro } from "@/lib/startup-agency/content";

export function SaPortfolioGallerySection() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-sa-border bg-sa-bg py-8 outline-none md:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[100vw] px-4 sm:px-6 md:px-8 lg:px-10">
        <SaSectionHeader
          align="center"
          eyebrow={portfolioSectionIntro.eyebrow}
          title={portfolioSectionIntro.title}
          subtitle={portfolioSectionIntro.subtitle}
          subtitleVariant="lead"
          className="mb-5 md:mb-6"
        />

        <Suspense fallback={<div className="min-h-[240px] animate-pulse rounded-2xl bg-white/5" />}>
          <PortfolioTabbedGallery variant="section" className="mx-auto w-full" />
        </Suspense>

        <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <Link
            href={SITE_CTA.fullPortfolio.href}
            className="inline-flex min-h-10 items-center text-sm font-semibold text-white underline underline-offset-4 hover:text-sa-primary"
          >
            {SITE_CTA.fullPortfolio.label}
          </Link>
          <Link
            href={SITE_CTA.conceptWork.href}
            className="inline-flex min-h-10 items-center text-sm font-medium text-sa-primary underline underline-offset-4 hover:text-white"
          >
            {SITE_CTA.conceptWork.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
