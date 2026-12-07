import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { SaAgencySpotlight } from "@/components/startup-agency/sections/SaAgencySpotlight";
import { aboutStats, companyPresence } from "@/lib/startup-agency/content";

type Props = {
  presenceSubtitle?: string;
};

export function SaAboutSection({ presenceSubtitle = companyPresence }: Props) {
  return (
    <section
      id="about"
      className="scroll-mt-28 border-b border-sa-border bg-sa-bg py-8 outline-none md:scroll-mt-32 md:py-10"
    >
      <div className="sa-container">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SaReveal>
              <SaSectionHeader
                align="left"
                eyebrow="Our approach"
                title="The design you approve is the website or app we build"
                subtitle={presenceSubtitle}
              />
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-sa-muted md:text-base">
                No hand-off between a designer abroad and a developer somewhere else — the
                same Accra team takes your approved screens live.
              </p>
            </SaReveal>

            <SaReveal delay={0.12} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-sa-border bg-sa-surface/30 px-4 py-4 text-center sm:py-5"
                >
                  <p className="font-heading text-lg font-bold text-white md:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-sa-muted/90 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </SaReveal>
          </div>

          <SaReveal delay={0.15}>
            <SaAgencySpotlight />
          </SaReveal>
        </div>
      </div>
    </section>
  );
}
