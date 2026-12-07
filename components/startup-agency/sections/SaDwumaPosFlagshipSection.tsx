"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Store } from "lucide-react";
import Link from "next/link";
import { SaSectionHeader } from "@/components/startup-agency/SaSectionHeader";
import { DwumaPosSeoLinkSentence } from "@/components/marketing/DwumaPosSeoLinkSentence";
import {
  DWUMAPOS_SIGNUP_URL,
  DWUMAPOS_STARTER_MONTHLY_GHS,
} from "@/lib/marketing/company-identity";
import { fadeUpProps, revealViewport, staggerDelay } from "@/lib/scroll-reveal";

const plans = [
  {
    name: "Starter",
    price: `GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month`,
    detail: "Shop website, POS, and delivery. 1 branch · 3 staff.",
  },
  {
    name: "Business",
    price: "GHS 249/month",
    detail: "Shop website, POS, and delivery. Up to 3 branches · 10 staff.",
  },
] as const;

export function SaDwumaPosFlagshipSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="dwumapos"
      className="relative z-10 border-t border-sa-border bg-sa-surface/30 py-8 md:py-10"
    >
      <div className="sa-container max-w-3xl">
        <motion.div {...fadeUpProps}>
          <SaSectionHeader
            eyebrow="Flagship product"
            title="DwumaPOS for Ghana shops"
            className="gap-1.5"
            titleClassName="text-2xl md:text-3xl"
          />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={revealViewport}
        >
          <DwumaPosSeoLinkSentence className="mx-auto mt-3 max-w-xl text-center text-sm leading-snug text-sa-muted/90" />
        </motion.div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={staggerDelay(index, 0.05)}
              className="rounded-xl border border-sa-border/80 bg-sa-surface/60 px-4 py-3.5 text-center"
            >
              <p className="text-xs font-medium text-sa-primary">{plan.price}</p>
              <h3 className="mt-1 font-heading text-lg font-bold text-white">{plan.name}</h3>
              <p className="mt-1 text-xs leading-snug text-sa-muted/80">{plan.detail}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={revealViewport}
          className="mt-5 flex justify-center"
        >
          <Link
            href={DWUMAPOS_SIGNUP_URL}
            className="sa-btn-primary inline-flex min-h-10 items-center gap-2 px-5 text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Store className="h-4 w-4" aria-hidden />
            Try DwumaPOS
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
