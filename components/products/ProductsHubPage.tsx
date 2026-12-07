"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Boxes, Store } from "lucide-react";
import Link from "next/link";
import { DwumaPosSeoLinkSentence } from "@/components/marketing/DwumaPosSeoLinkSentence";
import { SaPageAmbient } from "@/components/startup-agency/SaPageAmbient";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import {
  DWUMAPOS_SIGNUP_URL,
  DWUMAPOS_STARTER_MONTHLY_GHS,
} from "@/lib/marketing/company-identity";
import { getPageHeroMotionVariants } from "@/lib/page-hero-motion";
import { fadeUpProps, revealViewport, staggerDelay } from "@/lib/scroll-reveal";

const products = [
  {
    href: "/domains",
    title: "Domains",
    price: "From GHS 120/yr",
    body: "Search availability and register in cedis with Paystack — see our domain prices in Ghana guide for list prices.",
    action: "Search a domain",
  },
  {
    href: "/ssl",
    title: "SSL certificates",
    price: "From GHS 45/yr",
    body: "PositiveSSL, Wildcard, and EV. Renews at the same list price.",
    action: "See certificates",
  },
  {
    href: "/hosting",
    title: "Web hosting",
    price: "From GHS 69/mo",
    body: "cPanel hosting. Pay in GHS.",
    action: "See hosting plans",
  },
] as const;

const dwumaPlans = [
  {
    name: "Starter",
    price: `GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month`,
    branches: "Shop website, POS, and delivery. 1 branch · 3 staff.",
  },
  {
    name: "Business",
    price: "GHS 249/month",
    branches: "Shop website, POS, and delivery. Up to 3 branches · 10 staff.",
  },
] as const;

export function ProductsHubPage() {
  const reduceMotion = useReducedMotion();
  const heroMotion = getPageHeroMotionVariants(reduceMotion);

  return (
    <main className="sa-shell relative min-h-screen overflow-hidden bg-sa-bg text-sa-muted">
      <SaPageAmbient />

      <section className="sa-page-hero">
        <div className="sa-page-hero-body">
          <motion.div initial="hidden" animate="visible" variants={heroMotion.container}>
            <motion.span
              variants={heroMotion.item}
              className="sa-eyebrow mb-6 inline-flex items-center gap-2"
            >
              <Boxes className="h-4 w-4" aria-hidden />
              Products
            </motion.span>
            <motion.h1 variants={heroMotion.item} className="sa-title-lg mx-auto max-w-4xl">
              Domains, hosting, and{" "}
              <span className="text-sa-primary">DwumaPOS</span>
            </motion.h1>
            <motion.div variants={heroMotion.item} className="mx-auto mt-3 max-w-2xl">
              <DwumaPosSeoLinkSentence className="sa-lead text-center" />
              <p className="mt-3 text-center text-sm text-sa-muted/85">
                Buy domains, SSL, and cPanel hosting in Ghana cedis on OceanCyber.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="sa-section relative z-10 border-t border-sa-border">
        <div className="sa-container">
          <motion.div {...fadeUpProps}>
            <SaSectionHeader
              eyebrow="Flagship product"
              title="DwumaPOS for Ghana shops"
            />
          </motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {dwumaPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={staggerDelay(index, 0.06)}
                className="sa-card p-6"
              >
                <p className="text-sm font-medium text-sa-primary">{plan.price}</p>
                <h2 className="mt-2 font-heading text-xl font-bold text-white">{plan.name}</h2>
                <p className="mt-2 text-sm text-sa-muted/80">{plan.branches}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href={DWUMAPOS_SIGNUP_URL}
              className="sa-btn-primary inline-flex min-h-11 items-center gap-2 px-6"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Store className="h-4 w-4" aria-hidden />
              Get started
            </Link>
          </div>
        </div>
      </section>

      <section className="sa-section relative z-10 border-t border-sa-border bg-sa-surface/20">
        <div className="sa-container">
          <motion.div {...fadeUpProps}>
            <SaSectionHeader
              eyebrow="Available now"
              title="What you can buy on OceanCyber"
              subtitle="Domain registration, SSL, and cPanel hosting. Pay in GHS with Paystack."
            />
          </motion.div>
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.article
                key={product.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={staggerDelay(index, 0.08)}
                className="sa-card sa-pressable group p-5 md:p-8"
              >
                <p className="text-sm font-medium text-sa-primary">{product.price}</p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-white">{product.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-sa-muted/80">{product.body}</p>
                <Link
                  href={product.href}
                  className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-sa-primary underline-offset-4 hover:underline"
                >
                  {product.action}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
