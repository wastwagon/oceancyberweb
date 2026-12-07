"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import {
  footerCompanyColumnLinks,
  footerServiceColumnLinks,
} from "@/lib/navigation/menu";
import {
  industryFooterLinks,
  industryFooterViewAllLink,
} from "@/lib/data/industries-catalog";
import { footerTagline } from "@/lib/marketing/agency-positioning";
import { DWUMAPOS_RELATIONSHIP_LINE } from "@/lib/marketing/company-identity";
import { SITE_CTA, getStartedHref } from "@/lib/marketing/site-cta";
import { googleBusinessProfile, socialProfiles } from "@/lib/startup-agency/google-business";

/**
 * Peer pattern (agency footers 2025–26):
 * 1) Closing CTA band
 * 2) Brand + lean sitemap columns (≈5–7 links each)
 * 3) Slim legal / social utility row
 * Dark surface, one accent, Accra contact always visible.
 */

const socialLinks = [
  { icon: Linkedin, href: socialProfiles.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: socialProfiles.twitter, label: "X" },
  { icon: Facebook, href: socialProfiles.facebook, label: "Facebook" },
  { icon: Instagram, href: socialProfiles.instagram, label: "Instagram" },
] as const;

export function StartupAgencyFooter() {
  return (
    <footer
      className="w-full bg-sa-bg pb-[var(--sa-mobile-footer-pad)] md:pb-0"
      data-app-print-hide-chrome
    >
      {/* 1. Closing CTA — peer pattern: last conversion before sitemap */}
      <div className="w-full border-t border-sa-border bg-sa-surface/40">
        <div className="flex w-full flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:px-10 md:py-8 lg:px-12">
          <div>
            <p className="font-heading text-2xl font-bold tracking-tight text-white md:text-3xl">
              Ready to build?
            </p>
            <p className="mt-1 text-sm text-white/60">
              Websites, apps, and security from Accra — priced in Ghana cedis.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={getStartedHref({ topic: "Project from footer CTA" })}
              className="sa-btn-primary !min-h-11 !px-6 !py-2 text-sm"
            >
              {SITE_CTA.getStarted.label}
            </Link>
            <Link
              href={SITE_CTA.talkToTeam.href}
              className="sa-btn-outline !min-h-11 !px-6 !py-2 text-sm"
            >
              {SITE_CTA.talkToTeam.label}
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Brand + sitemap */}
      <div className="w-full border-t border-sa-border">
        <div className="grid w-full gap-8 px-5 py-8 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)] md:gap-12 md:px-10 md:py-9 lg:px-12">
          <div>
            <Link href="/" className="inline-block">
              <Image
                loading="eager"
                src="/images/oceancyber-logo.webp"
                alt="OceanCyber"
                width={180}
                height={48}
                className="h-8 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              {footerTagline(
                googleBusinessProfile.teamSize,
                googleBusinessProfile.foundedYear,
              )}
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/40">
              {DWUMAPOS_RELATIONSHIP_LINE}
            </p>

            <div className="mt-5 space-y-1 text-sm">
              <a
                href="tel:+233242565695"
                className="block font-medium text-white transition hover:text-sa-primary"
              >
                +233 242 565 695
              </a>
              <a
                href="mailto:info@oceancyber.net"
                className="block text-white/75 transition hover:text-sa-primary"
              >
                info@oceancyber.net
              </a>
              <p className="text-white/50">
                {googleBusinessProfile.address.street}, Accra
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-sa-primary">
                Company
              </p>
              <ul className="space-y-2.5">
                {footerCompanyColumnLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-sa-primary">
                Services
              </p>
              <ul className="space-y-2.5">
                {footerServiceColumnLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-sa-primary">
                Industries
              </p>
              <ul className="space-y-2.5">
                {industryFooterLinks.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={industryFooterViewAllLink.href}
                    className="inline-flex items-center gap-1 text-sm text-sa-primary transition hover:text-white"
                  >
                    {industryFooterViewAllLink.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Utility bar — peer pattern: legal + social + copyright */}
      <div className="w-full border-t border-sa-border">
        <div className="flex w-full flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 md:px-10 lg:px-12">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} OceanCyber · Accra, Ghana
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="text-xs text-white/40 transition hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="text-xs text-white/40 transition hover:text-white">
              Terms
            </Link>
            <Link href="/cookies" className="text-xs text-white/40 transition hover:text-white">
              Cookies
            </Link>
          </div>

          <div className="flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="sa-pressable flex h-8 w-8 items-center justify-center rounded-full text-white/50 transition hover:text-sa-primary"
              >
                <social.icon className="h-3.5 w-3.5" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
