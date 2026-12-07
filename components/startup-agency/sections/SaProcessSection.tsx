"use client";

import Link from "next/link";
import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { processSteps } from "@/lib/startup-agency/content";

export function SaProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-28 border-b border-sa-border bg-sa-bg py-8 outline-none md:scroll-mt-32 md:py-10"
    >
      <div className="sa-container">
        <SaReveal className="mb-5 md:mb-7">
          <SaSectionHeader
            align="left"
            title="From brief to launch"
            subtitle="Four clear steps on every website or app we build in Accra."
            className="max-w-2xl gap-1.5"
            titleClassName="text-2xl md:text-3xl"
          />
        </SaReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {processSteps.map((p, i) => (
            <SaReveal key={p.step} delay={i * 0.08} className="flex flex-col">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full border border-sa-border font-heading text-sm font-bold text-sa-primary md:mb-4 md:h-11 md:w-11 md:text-base">
                0{p.step}
              </div>
              <h3 className="mb-2 font-heading text-lg font-bold text-white md:text-xl">
                {p.title}
              </h3>
              <p className="mb-3 text-sm leading-snug text-sa-muted">{p.body}</p>
              <ul className="mt-auto hidden space-y-2 border-t border-sa-border/50 pt-3 md:block">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs leading-snug text-sa-muted/80">
                    <span className="mt-0.5 text-sa-primary">-</span>
                    {b}
                  </li>
                ))}
              </ul>
            </SaReveal>
          ))}
        </div>

        <SaReveal className="mt-5">
          <Link
            href="/how-we-work"
            className="inline-flex min-h-10 items-center text-sm font-medium text-sa-primary underline underline-offset-4 hover:text-white"
          >
            How we work →
          </Link>
        </SaReveal>
      </div>
    </section>
  );
}
