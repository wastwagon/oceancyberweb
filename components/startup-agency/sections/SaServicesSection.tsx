"use client";

import Link from "next/link";
import { ArrowUpRight, Code, Smartphone, Shield, ShoppingCart, Cloud, Palette } from "lucide-react";
import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaWhenVisibleImage } from "@/components/startup-agency/SaWhenVisibleImage";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { serviceCards } from "@/lib/startup-agency/content";

function getServiceIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes("ui") || t.includes("brand") || t.includes("ux")) return Palette;
  if (t.includes("web")) return Code;
  if (t.includes("mobile")) return Smartphone;
  if (t.includes("cyber") || t.includes("security")) return Shield;
  if (t.includes("commerce")) return ShoppingCart;
  if (t.includes("cloud") || t.includes("hosting")) return Cloud;
  return Code;
}

export function SaServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-sa-border bg-sa-bg py-8 outline-none md:py-10"
    >
      <div className="sa-container">
        <SaSectionHeader
          align="center"
          eyebrow="Services"
          title="What we do"
          subtitle="Design, websites, mobile apps, online stores, security reviews, and hosting — for Ghana businesses."
          className="mb-5 md:mb-6"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {serviceCards.map((service, index) => {
            const Icon = getServiceIcon(service.title);

            return (
              <SaReveal key={service.title} delay={index * 0.05}>
                <Link
                  href={service.href}
                  className="sa-pressable group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-sa-surface/30 transition-colors duration-300 hover:border-sa-primary/35 hover:bg-white/[0.03] active:scale-[0.99]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <SaWhenVisibleImage
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sa-bg via-sa-bg/20 to-transparent" />
                    <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-sa-primary text-black transition-colors duration-300 group-hover:bg-white">
                      <Icon className="h-4 w-4" aria-hidden />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-base font-bold text-white md:text-lg">
                        {service.title}
                      </h3>
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors duration-300 group-hover:border-sa-primary group-hover:bg-sa-primary group-hover:text-black">
                        <ArrowUpRight className="h-4 w-4" aria-hidden />
                      </span>
                    </div>
                    <p className="text-sm leading-snug text-sa-muted">
                      {service.desc}
                    </p>
                  </div>
                </Link>
              </SaReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
