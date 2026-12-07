"use client";

import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  SiCpanel,
  SiDocker,
  SiExpo,
  SiFigma,
  SiGithub,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { techStack, type TechStackIconId } from "@/lib/startup-agency/content";

/** Paystack mark — not in react-icons Simple Icons set. */
function PaystackIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M2.5 5.5c0-1.1.9-2 2-2h15c1.1 0 2 .9 2 2v2.2c0 .4-.3.8-.8.8H3.3c-.5 0-.8-.4-.8-.8V5.5zm0 5.5c0-.4.3-.8.8-.8h17.4c.5 0 .8.4.8.8v2.2c0 1.1-.9 2-2 2H4.5c-1.1 0-2-.9-2-2V11zm0 7.5c0-.4.3-.8.8-.8H12c.4 0 .8.4.8.8v1.2c0 1.1-.9 2-2 2H4.5c-1.1 0-2-.9-2-2v-1.2z"
      />
    </svg>
  );
}

const iconMap: Record<TechStackIconId, IconType | typeof PaystackIcon> = {
  nextjs: SiNextdotjs,
  react: SiReact,
  typescript: SiTypescript,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  nestjs: SiNestjs,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  aws: FaAws,
  docker: SiDocker,
  expo: SiExpo,
  figma: SiFigma,
  paystack: PaystackIcon,
  cpanel: SiCpanel,
  vercel: SiVercel,
  github: SiGithub,
};

export function SaTechSection() {
  return (
    <section
      id="tech"
      className="scroll-mt-28 border-b border-sa-border bg-sa-bg py-8 outline-none md:scroll-mt-32 md:py-10"
    >
      <div className="sa-container">
        <SaReveal className="mb-5 md:mb-6">
          <SaSectionHeader
            eyebrow="Tech"
            title="Stack we build with"
            subtitle="Modern tools behind our Accra builds — websites, apps, hosting, and Paystack or Mobile Money checkout."
          />
        </SaReveal>

        <div className="flex flex-wrap justify-center gap-2.5 md:gap-3">
          {techStack.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <SaReveal key={item.name} delay={Math.min(i * 0.03, 0.24)}>
                <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sa-border bg-sa-surface/50 px-3.5 py-2 text-sm font-medium text-white transition hover:border-sa-primary/40 hover:text-sa-primary">
                  <Icon className="h-4 w-4 shrink-0 text-sa-primary" aria-hidden />
                  {item.name}
                </span>
              </SaReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
