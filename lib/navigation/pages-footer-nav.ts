/**
 * Footer + startup “Pages” menu — human labels; geo SEO titles stay on owner URLs only.
 */
import {
  servicesCapabilityMenuItems,
  servicesLocalGuideMenuItems,
} from "@/lib/navigation/services-geo-nav";

export type NavLabelLink = { readonly label: string; readonly href: string };

export function buildFooterServiceLinks(): NavLabelLink[] {
  return [
    { label: "All services", href: "/services" },
    ...servicesCapabilityMenuItems.map((item) => ({
      label: item.heading,
      href: item.link,
    })),
    ...servicesLocalGuideMenuItems.map((item) => ({
      label: item.heading,
      href: item.link,
    })),
    { label: "Local guides on services hub", href: "/services#local-guides" },
    { label: "Hosting", href: "/hosting" },
  ];
}

/** Lean footer column (~7 links) — capabilities buyers search for; geo pages live on the hub. */
export function buildFooterServiceColumnLinks(): NavLabelLink[] {
  const byHeading = (heading: string) => {
    const item = servicesCapabilityMenuItems.find((i) => i.heading === heading);
    if (!item) throw new Error(`Missing capability nav item: ${heading}`);
    return { label: item.heading, href: item.link };
  };

  return [
    { label: "All services", href: "/services" },
    byHeading("Web design"),
    byHeading("Web development"),
    byHeading("Mobile apps"),
    byHeading("E-commerce"),
    byHeading("Security consulting"),
    { label: "Hosting", href: "/hosting" },
    { label: "Accra & Ghana guides", href: "/services#local-guides" },
  ];
}

/** Lean footer column — conversion paths; full list stays in footerCompanyLinks / header menus. */
export function buildFooterCompanyColumnLinks(): NavLabelLink[] {
  return [
    { label: "About", href: "/about" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "How we work", href: "/how-we-work" },
    { label: "Reviews", href: "/reviews" },
    { label: "Guides", href: "/guides" },
    { label: "Contact", href: "/contact" },
  ];
}

export function buildStartupPagesMenu(): NavLabelLink[] {
  return [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
    { label: "Pricing", href: "/pricing" },
    { label: "Project cost calculator", href: "/tools/project-cost" },
    { label: "Contact", href: "/contact" },
    { label: "Services", href: "/services" },
    ...servicesLocalGuideMenuItems.map((item) => ({
      label: item.heading,
      href: item.link,
    })),
    { label: "Local guides on services hub", href: "/services#local-guides" },
    { label: "Company facts", href: "/facts" },
    { label: "Products", href: "/products" },
    { label: "Insights", href: "/insights" },
    { label: "Reviews", href: "/reviews" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Domains", href: "/domains" },
    { label: "SSL certificates", href: "/ssl" },
    { label: "Hosting", href: "/hosting" },
    { label: "Checkout", href: "/checkout/cart" },
  ];
}
