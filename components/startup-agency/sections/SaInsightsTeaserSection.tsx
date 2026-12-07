"use client";

import Link from "next/link";
import { SaReveal } from "@/components/startup-agency/SaReveal";
import { SaWhenVisibleImage } from "@/components/startup-agency/SaWhenVisibleImage";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { blogTeasers } from "@/lib/startup-agency/content";

const homeInsights = blogTeasers.slice(0, 4);

export function SaInsightsTeaserSection() {
  return (
    <section
      id="insights"
      className="scroll-mt-28 border-b border-sa-border bg-sa-bg py-8 outline-none md:scroll-mt-32 md:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[100vw] px-4 sm:px-6 md:px-8 lg:px-10">
        <SaReveal className="mb-5 flex flex-col gap-3 md:mb-6 md:flex-row md:items-end md:justify-between">
          <SaSectionHeader
            align="left"
            eyebrow="Insights"
            title="Latest insights"
            subtitle="Practical notes for Ghana teams choosing websites, apps, and security."
          />
          <Link
            href="/insights"
            className="inline-flex min-h-10 shrink-0 items-center text-sm font-medium text-sa-primary underline underline-offset-4 hover:text-white"
          >
            View all insights
          </Link>
        </SaReveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {homeInsights.map((post, i) => (
            <SaReveal key={post.title} delay={i * 0.06}>
              <Link href={post.href} className="group block h-full">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <SaWhenVisibleImage
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute bottom-0 left-0 rounded-tr-lg bg-sa-primary px-2.5 py-1 font-heading text-xs font-semibold text-black">
                    {post.category}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-xs text-sa-muted">{post.date}</p>
                  <h3 className="mt-2 font-heading text-base font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-sa-primary md:text-[17px]">
                    {post.title}
                  </h3>
                  <span className="mt-3 inline-block text-sm font-medium text-sa-primary underline underline-offset-4">
                    Read more
                  </span>
                </div>
              </Link>
            </SaReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
