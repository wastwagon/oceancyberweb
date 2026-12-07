import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import {
  DetailIntroMotion,
} from "@/components/layout/DetailPageMotion";
import { CaseStudyDesignGallery } from "@/components/portfolio/CaseStudyDesignGallery";
import { SaPageAmbient } from "@/components/startup-agency/SaPageAmbient";
import { getDesignArtifactsForProject } from "@/lib/portfolio/design-artifacts";
import { CONCEPT_PORTFOLIO_BADGE_LONG } from "@/lib/marketing/concept-portfolio-copy";
import type { ConceptPortfolioNarrative } from "@/lib/marketing/concept-portfolio-narrative";
import { isConceptPortfolio } from "@/lib/portfolio/portfolio-seo-metadata";
import { resolveProjectType, getProjectTypeLabel } from "@/lib/portfolio/project-type";
import type { PortfolioCaseStudy } from "@/lib/types/portfolio-case-study";

type CaseStudyNarrative = {
  challenge?: string;
  solution?: string;
  impact?: string;
};

type Props = {
  project: PortfolioCaseStudy;
  backHref: string;
  backLabel: string;
  sidebarTitle: string;
  detailTitle: string;
  narrative?: CaseStudyNarrative | null;
  conceptNarrative?: ConceptPortfolioNarrative | null;
  relatedProjects?: PortfolioCaseStudy[];
};

export function CaseStudyDetailView({
  project,
  backHref,
  backLabel,
  sidebarTitle,
  detailTitle: _detailTitle,
  narrative,
  conceptNarrative,
  relatedProjects = [],
}: Props) {
  const designArtifacts = getDesignArtifactsForProject(project);
  const projectType = resolveProjectType(project);
  const conceptWork = isConceptPortfolio(project);

  return (
    <div className="relative min-h-screen overflow-hidden bg-sa-bg text-sa-muted antialiased">
      <SaPageAmbient />
      
      <div className="sa-container relative z-10 py-32">
        <div className="mx-auto max-w-6xl">
          <DetailIntroMotion>
            <>
              <div className="mb-12">
                <Link
                  href={backHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sa-primary transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {backLabel}
                </Link>
              </div>

              <div className="mb-12 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
                  <span className="sa-eyebrow">
                    {project.category}
                  </span>
                  {conceptWork ? (
                    <>
                      <span className="h-1 w-1 rounded-full bg-sa-border" />
                      <span className="rounded-full border border-sa-primary/30 bg-sa-primary/10 px-3 py-1 text-xs font-semibold text-sa-primary">
                        {CONCEPT_PORTFOLIO_BADGE_LONG}
                      </span>
                    </>
                  ) : null}
                  <span className="h-1 w-1 rounded-full bg-sa-border" />
                  <span className="text-sm font-medium text-sa-muted/70">
                    {project.year}
                  </span>
                </div>
                <h1 className="sa-title-lg mt-6">
                  {project.title}
                </h1>
                <p className="mt-4 text-xl font-medium text-sa-muted/80">
                  {project.client}
                </p>
              </div>
            </>
          </DetailIntroMotion>

          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-12 lg:col-span-2">
              <div className="sa-card overflow-hidden">
                <div className="relative aspect-video w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 800px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sa-bg/40 to-transparent" />
                </div>
              </div>

              {/* Quick Metrics */}
              {project.metrics ? (
                <div className="sa-card p-8 border-l-4 border-sa-primary">
                  <div className="text-4xl font-bold text-white md:text-5xl">
                    {project.metrics.increase}
                  </div>
                  <div className="mt-2 text-sm font-semibold text-sa-primary">
                    {project.metrics.metric}
                  </div>
                </div>
              ) : null}

              <div className="space-y-6">
                <h2 className="font-heading text-2xl font-bold text-white md:text-3xl">
                  {conceptWork ? "About this sample" : "Project overview"}
                </h2>
                <p className="text-lg leading-relaxed text-sa-muted/90">
                  {project.description}
                </p>
              </div>

              {conceptWork && conceptNarrative ? (
                <div className="space-y-10 rounded-2xl border border-sa-primary/20 bg-sa-primary/5 p-6 md:p-8">
                  <div className="space-y-4">
                    <h3 className="font-heading text-xl font-bold text-white">
                      Why this sample exists
                    </h3>
                    <p className="leading-relaxed text-sa-muted/80">
                      {conceptNarrative.purpose}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-heading text-xl font-bold text-white">
                      What it demonstrates
                    </h3>
                    <p className="leading-relaxed text-sa-muted/80">
                      {conceptNarrative.whatItShows}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-heading text-xl font-bold text-white">
                      How we label it
                    </h3>
                    <p className="leading-relaxed text-sa-muted/80">
                      {conceptNarrative.labelling}
                    </p>
                  </div>
                </div>
              ) : null}

              {!conceptWork &&
              (narrative?.challenge || narrative?.solution || narrative?.impact) ? (
                <div className="space-y-10">
                  {narrative?.challenge ? (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-white">
                        The Challenge
                      </h3>
                      <p className="leading-relaxed text-sa-muted/80">
                        {narrative.challenge}
                      </p>
                    </div>
                  ) : null}
                  {narrative?.solution ? (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-white">
                        Our Solution
                      </h3>
                      <p className="leading-relaxed text-sa-muted/80">
                        {narrative.solution}
                      </p>
                    </div>
                  ) : null}
                  {narrative?.impact ? (
                    <div className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-white">
                        Impact & Results
                      </h3>
                      <p className="leading-relaxed text-sa-muted/80">
                        {narrative.impact}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <CaseStudyDesignGallery
                artifacts={designArtifacts}
                projectTitle={project.title}
              />

              {project.services ? (
                <div className="space-y-6">
                  <h2 className="font-heading text-xl font-bold text-white">
                    Services Provided
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-sa-border bg-sa-surface/50 px-4 py-2 text-xs font-bold text-sa-muted/80"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {!conceptWork && project.testimonial ? (
                <div className="sa-card relative p-8 md:p-12">
                  <span className="absolute -top-4 left-8 text-6xl font-serif text-sa-primary/20">
                    {String.fromCharCode(8220)}
                  </span>
                  <div className="relative z-10">
                    <p className="text-xl italic leading-relaxed text-white/90">
                      {project.testimonial}
                    </p>
                    <div className="mt-8 flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-sa-primary/10 flex items-center justify-center text-sa-primary font-bold">
                        {project.client[0]}
                      </div>
                      <div>
                        <div className="font-bold text-white">
                          {project.client}
                        </div>
                        <div className="text-sm text-sa-muted/70">
                          Verified client
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                <div className="sa-card p-8">
                  <h3 className="font-heading mb-8 text-sm font-semibold text-sa-primary">
                    {sidebarTitle}
                  </h3>
                  <div className="space-y-6">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-sa-muted">
                        {conceptWork ? "Source" : "Client"}
                      </span>
                      <span className="font-bold text-white">{project.client}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-sa-muted">Industry</span>
                      <span className="font-bold text-white">{project.category}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-sa-muted">Delivery type</span>
                      <span className="font-bold text-white">
                        {getProjectTypeLabel(projectType)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-sa-muted">Year</span>
                      <span className="font-bold text-white">{project.year}</span>
                    </div>
                  </div>

                  <div className="mt-10 pt-8 border-t border-sa-border">
                    <h4 className="mb-4 text-sm font-medium text-sa-muted">Core stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs font-medium text-white/70 bg-white/5 px-2 py-1 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sa-btn-primary w-full justify-center sm:w-auto"
                    >
                      Visit live site
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  ) : null}
                  {conceptWork ? (
                    <Link
                      href="/portfolio?tab=creative"
                      className="inline-flex min-h-11 items-center text-sm font-medium text-sa-primary underline-offset-4 hover:underline"
                    >
                      More in-house concept work
                    </Link>
                  ) : (
                    <Link
                      href={`/contact?topic=${encodeURIComponent(project.title)}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-sa-primary underline-offset-4 hover:underline"
                    >
                      Discuss this project
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {relatedProjects.length > 0 ? (
            <div className="mt-20 space-y-6">
              <h2 className="font-heading text-2xl font-bold text-white md:text-3xl">Related work</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProjects.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/portfolio/${item.slug}`}
                    className="sa-card group overflow-hidden transition hover:border-sa-primary/30"
                  >
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        loading="eager"
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 400px"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-sm font-medium text-sa-primary">
                        {item.category}
                      </p>
                      <h3 className="mt-2 font-heading text-lg font-bold text-white group-hover:text-sa-primary">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

