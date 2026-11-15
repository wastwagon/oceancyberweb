#!/usr/bin/env node
/**
 * Validates local SEO artifacts in repo (no network).
 * Usage: npm run verify:local-seo
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

function readJson(rel) {
  const p = resolve(root, rel);
  if (!existsSync(p)) {
    failures.push(`Missing file: ${rel}`);
    return null;
  }
  return JSON.parse(readFileSync(p, "utf8"));
}

const help = readJson("public/data/help-center.json");
if (help) {
  const ids = new Set(help.map((a) => a.id));
  for (const id of ["google-maps-listing", "find-web-company-ghana", "pos-vs-ecommerce"]) {
    if (!ids.has(id)) failures.push(`help-center.json: missing article id "${id}"`);
  }
}

const chatReply = readFileSync(resolve(root, "lib/chat-reply.ts"), "utf8");
if (!chatReply.includes("flagship POS")) {
  failures.push("chat-reply.ts: DwumaPOS flagship routing missing");
}
if (/not OceanCyber-built|editorial guides on DwumaPOS/i.test(chatReply)) {
  failures.push("chat-reply.ts: remove disowning DwumaPOS copy");
}

const productsHub = readFileSync(resolve(root, "components/products/ProductsHubPage.tsx"), "utf8");
for (const banned of ["Not for sale here", "partner editorial", "not OceanCyber software"]) {
  if (productsHub.includes(banned)) {
    failures.push(`ProductsHubPage.tsx: remove "${banned}"`);
  }
}
if (!productsHub.includes("Flagship product")) {
  failures.push("ProductsHubPage.tsx: missing DwumaPOS flagship section");
}
if (!productsHub.includes("DwumaPosSeoLinkSentence")) {
  failures.push("ProductsHubPage.tsx: missing DwumaPosSeoLinkSentence");
}
const companyIdentity = readFileSync(resolve(root, "lib/marketing/company-identity.ts"), "utf8");
if (!companyIdentity.includes("built by OceanCyber.")) {
  failures.push("company-identity.ts: missing DWUMAPOS_SEO_LINK_SENTENCE_SUFFIX");
}
if (!companyIdentity.includes("DWUMAPOS_STARTER_MONTHLY_GHS = 79")) {
  failures.push("company-identity.ts: DWUMAPOS_STARTER_MONTHLY_GHS must be 79");
}

const flagshipSection = readFileSync(
  resolve(root, "components/startup-agency/sections/SaDwumaPosFlagshipSection.tsx"),
  "utf8",
);
if (!flagshipSection.includes("DwumaPosSeoLinkSentence")) {
  failures.push("SaDwumaPosFlagshipSection.tsx: missing DwumaPosSeoLinkSentence");
}

const googleBusiness = readFileSync(resolve(root, "lib/startup-agency/google-business.ts"), "utf8");
if (!googleBusiness.includes("LEGAL_COMPANY_NAME") || !googleBusiness.includes("name: LEGAL_COMPANY_NAME")) {
  failures.push("google-business.ts: GBP name must use LEGAL_COMPANY_NAME");
}

const companyBrandMjs = readFileSync(resolve(root, "scripts/lib/company-brand.mjs"), "utf8");
const legalNameMatch = companyIdentity.match(
  /export const LEGAL_COMPANY_NAME =[\s\S]*?"([^"]+)"/,
);
const legalName = legalNameMatch?.[1];
if (!legalName || !companyBrandMjs.includes(legalName)) {
  failures.push("scripts/lib/company-brand.mjs: LEGAL_COMPANY_NAME out of sync with company-identity.ts");
}

const orgJsonLd = readFileSync(resolve(root, "components/seo/OrganizationJsonLd.tsx"), "utf8");
if (!orgJsonLd.includes('name: "DwumaPOS"') || !orgJsonLd.includes("DWUMAPOS_SITE_URL")) {
  failures.push("OrganizationJsonLd.tsx: DwumaPOS brand block missing");
}
if (!orgJsonLd.includes("legalName: LEGAL_COMPANY_NAME")) {
  failures.push("OrganizationJsonLd.tsx: legalName must use LEGAL_COMPANY_NAME");
}

const nextConfig = readFileSync(resolve(root, "next.config.js"), "utf8");
if (!nextConfig.includes('source: "/products/pos"') || !nextConfig.includes("https://www.dwumapos.com")) {
  failures.push("next.config.js: /products/pos must redirect to https://www.dwumapos.com");
}

const insights = readJson("public/data/insights.json");
if (insights) {
  const slugs = new Set(insights.map((p) => p.slug));
  for (const slug of ["google-maps-web-design-ghana-2026", "pos-vs-ecommerce-ghana-2026"]) {
    if (!slugs.has(slug)) {
      failures.push(`insights.json: missing slug ${slug}`);
    }
  }
}

const menu = readFileSync(resolve(root, "lib/navigation/menu.ts"), "utf8");
if (!menu.includes("buildServicesDropdownItems")) {
  failures.push("menu.ts: must build services dropdown from services-geo-nav");
}
const servicesDropdownBlock = menu.match(/services:\s*\{[\s\S]*?buildServicesDropdownItems\(\)/);
if (servicesDropdownBlock && /Best web design company/i.test(servicesDropdownBlock[0])) {
  failures.push("menu.ts: services dropdown must not embed Best … keyword headings");
}
const footerNav = readFileSync(resolve(root, "lib/navigation/pages-footer-nav.ts"), "utf8");
const geoNav = readFileSync(resolve(root, "lib/navigation/services-geo-nav.ts"), "utf8");
if (!footerNav.includes("buildFooterServiceLinks")) {
  failures.push("pages-footer-nav.ts: footer services builder missing");
}
if (/Best web design company/i.test(footerNav)) {
  failures.push("pages-footer-nav.ts: footer must not use Best … keyword labels");
}
if (!geoNav.includes("Web development in Ghana")) {
  failures.push("services-geo-nav.ts: local guides must include Web development in Ghana");
}
if (!footerNav.includes("servicesLocalGuideMenuItems")) {
  failures.push("pages-footer-nav.ts: footer must reuse servicesLocalGuideMenuItems");
}
if (/Best web design company/i.test(menu)) {
  failures.push("menu.ts: navigation must not embed Best … keyword labels in menus");
}

const market = readFileSync(resolve(root, "lib/seo/ghana-local-market.ts"), "utf8");
if (!market.includes("buildGbpProfileDescription")) {
  failures.push("ghana-local-market.ts: GBP copy helpers missing");
}
const ownerBlock = geoNav.match(/GEO_SERVICE_OWNER_PATHS = \[([\s\S]*?)\] as const/)?.[1] ?? "";
const geoLinks = [...ownerBlock.matchAll(/"(\/services\/[^"]+)"/g)].map((m) => m[1]);
if (geoLinks.length < 10) {
  failures.push("services-geo-nav.ts: GEO_SERVICE_OWNER_PATHS must list geo owner URLs");
}
const hasDynamicGeoRoute = existsSync(resolve(root, "app/services/[slug]/page.tsx"));
for (const link of geoLinks) {
  const slug = link.replace(/^\/services\//, "");
  const staticPage = resolve(root, `app/services/${slug}/page.tsx`);
  if (!existsSync(staticPage) && !hasDynamicGeoRoute) {
    failures.push(`missing geo owner page ${link}`);
  }
}
const backendNav = readFileSync(
  resolve(root, "backend/src/navigation/navigation.service.ts"),
  "utf8",
);
for (const link of [
  "/services/web-design-in-accra",
  "/services/web-design-in-ghana",
  "/services/web-development-in-accra",
  "/services/web-development-in-ghana",
]) {
  if (!backendNav.includes(link)) {
    failures.push(`backend services dropdown missing local guide ${link}`);
  }
}
for (const key of [
  "services",
  "products",
  "industries",
  "infrastructure",
  "resources",
  "support",
  "company",
]) {
  if (!backendNav.includes(`"${key}"`)) {
    failures.push(`backend navigation.service.ts: code-owned dropdown "${key}" missing`);
  }
}
if (!backendNav.includes("startupPagesMenu: DEFAULT_CONFIG.startupPagesMenu")) {
  failures.push("backend: startup pages menu must be code-owned in getConfig");
}

const requiredFiles = [
  "components/marketing/GbpCopyKit.tsx",
  "lib/navigation/services-geo-nav.ts",
  "scripts/sync-help-center-defaults.ts",
  "scripts/sync-insights-defaults.ts",
  "scripts/verify-image-paths.mjs",
  "components/seo/WebDesignGeoPageView.tsx",
];
for (const rel of requiredFiles) {
  if (!existsSync(resolve(root, rel))) failures.push(`Missing file: ${rel}`);
}

const dwumaOceanGuides = readFileSync(resolve(root, "lib/seo/dwumapos-ocean-guides.ts"), "utf8");
for (const slug of [
  "dwumapos-for-ghana-shops",
  "dwumapos-restaurant-pos-ghana",
  "dwumapos-pharmacy-pos-ghana",
]) {
  if (!dwumaOceanGuides.includes(`slug: "${slug}"`)) {
    failures.push(`dwumapos-ocean-guides.ts: summary guide missing (${slug})`);
  }
}
if (!dwumaOceanGuides.includes("canonicalExternal:")) {
  failures.push("dwumapos-ocean-guides.ts: canonicalExternal missing on Dwuma guides");
}
if (!dwumaOceanGuides.includes("30-day free trial")) {
  failures.push("dwumapos-ocean-guides.ts: trial copy missing");
}
if (!dwumaOceanGuides.includes("DWUMAPOS_STARTER_MONTHLY_GHS")) {
  failures.push("dwumapos-ocean-guides.ts: must use DWUMAPOS_STARTER_MONTHLY_GHS for Starter price");
} else if (dwumaOceanGuides.includes("GHS 149/month") || dwumaOceanGuides.includes("from GHS 149")) {
  failures.push("dwumapos-ocean-guides.ts: stale Starter GHS 149");
}
const productJsonLd = readFileSync(resolve(root, "components/seo/DwumaPosProductJsonLd.tsx"), "utf8");
if (productJsonLd.includes('"149"') || productJsonLd.includes("GHS 149")) {
  failures.push("DwumaPosProductJsonLd.tsx: Starter offer must not use 149");
}
const stackGuides = readFileSync(resolve(root, "lib/seo/stack-and-payments-guides.ts"), "utf8");
if (!stackGuides.includes("nextjs-website-development-ghana")) {
  failures.push("stack-and-payments-guides.ts: Next.js guide missing");
}
if (!stackGuides.includes("paystack-integration-websites-ghana")) {
  failures.push("stack-and-payments-guides.ts: Paystack project guide missing");
}
if (!existsSync(resolve(root, "app/data-protection/page.tsx"))) {
  failures.push("app/data-protection/page.tsx: data protection page missing");
}
const intentPages = readFileSync(resolve(root, "lib/seo/intent-pages.ts"), "utf8");
if (!intentPages.includes("replaceDwumaPosOceanGuides")) {
  failures.push("intent-pages.ts: must replace long Dwuma guides with ocean summaries");
}
if (intentPages.includes("Up to 50 branches") || intentPages.includes("when you open the shop for sales")) {
  failures.push("intent-pages.ts: outdated DwumaPOS branch or trial copy in core pages");
}
if (!intentPages.includes('href: "/guides/dwumapos-for-ghana-shops"')) {
  failures.push("intent-pages.ts: internal Dwuma guide cross-links missing");
}

const projectsFallback = readFileSync(resolve(root, "lib/data/projects.ts"), "utf8");
for (const banned of [
  "Internal Prototype",
  "500%",
  "prototype demonstrates",
]) {
  if (projectsFallback.includes(banned)) {
    failures.push(`projects.ts: demo-style portfolio copy still present (${banned})`);
  }
}
const creativeHubIdx = projectsFallback.indexOf('title: "OceanCyber Creative Hub"');
if (creativeHubIdx === -1) {
  failures.push("projects.ts: missing creative-hub-template entry");
} else {
  const nextProjectIdx = projectsFallback.indexOf('title: "EGP Ghana"', creativeHubIdx);
  const blockEnd = nextProjectIdx === -1 ? creativeHubIdx + 1400 : nextProjectIdx;
  const block = projectsFallback.slice(creativeHubIdx, blockEnd);
  if (!block.includes('slug: "creative-hub-template"')) {
    failures.push("projects.ts: OceanCyber Creative Hub entry missing slug creative-hub-template");
  }
  if (!block.includes("in-house concept") && !block.includes("CONCEPT_PORTFOLIO")) {
    failures.push("projects.ts: creative-hub-template must label in-house concept");
  }
  if (block.includes("testimonial:") || block.includes("metrics:")) {
    failures.push("projects.ts: creative-hub-template must not include testimonial or metrics");
  }
}

const caseStudies = readFileSync(resolve(root, "lib/data/case-studies.ts"), "utf8");
if (caseStudies.includes('"creative-hub-template"') && caseStudies.includes("challenge:")) {
  failures.push("case-studies.ts: creative-hub must not use client challenge/solution/impact narrative");
}
const conceptNarrativePath = resolve(root, "lib/marketing/concept-portfolio-narrative.ts");
if (!existsSync(conceptNarrativePath)) {
  failures.push("Missing concept-portfolio-narrative.ts for in-house portfolio pages");
} else {
  const conceptNarr = readFileSync(conceptNarrativePath, "utf8");
  if (!conceptNarr.includes("creative-hub-template") || !conceptNarr.includes("labelling")) {
    failures.push("concept-portfolio-narrative.ts: must define creative-hub in-house labelling copy");
  }
}

if (!existsSync(resolve(root, "lib/portfolio/concept-fallback-overlay.ts"))) {
  failures.push("Missing concept-fallback-overlay.ts for DB stale concept copy");
}

if (!existsSync(resolve(root, "lib/marketing/agency-positioning.ts"))) {
  failures.push("Missing agency-positioning.ts canonical company identity");
} else {
  const agencyPos = readFileSync(resolve(root, "lib/marketing/agency-positioning.ts"), "utf8");
  if (!agencyPos.includes("Website and mobile application development agency")) {
    failures.push("agency-positioning.ts: must define website and mobile application development agency");
  }
  if (!agencyPos.includes("buildSiteMetaDescription")) {
    failures.push("agency-positioning.ts: must export buildSiteMetaDescription for root SEO");
  }
}

const rootLayout = readFileSync(resolve(root, "app/layout.tsx"), "utf8");
if (!rootLayout.includes("buildSiteMetaDescription")) {
  failures.push("app/layout.tsx: must use buildSiteMetaDescription from agency-positioning");
}
if (!rootLayout.includes('href="/llms.txt"')) {
  failures.push("app/layout.tsx: missing alternate link to /llms.txt for LLM discovery");
}

const sitemapTs = readFileSync(resolve(root, "app/sitemap.ts"), "utf8");
if (!sitemapTs.includes('"/llms.txt"')) {
  failures.push("app/sitemap.ts: must list /llms.txt for crawlers and agents");
}
if (sitemapTs.includes('"/products/pos"') || sitemapTs.includes("'/products/pos'")) {
  failures.push("app/sitemap.ts: must not list /products/pos (redirect only)");
}
const homePage = readFileSync(resolve(root, "app/page.tsx"), "utf8");
if (!homePage.includes("buildSiteMetaDescription")) {
  failures.push("app/page.tsx: must use buildSiteMetaDescription from agency-positioning");
}

const siteFacts = readFileSync(resolve(root, "lib/site-facts.ts"), "utf8");
if (!siteFacts.includes('label: "What we are"')) {
  failures.push("site-facts.ts: missing What we are fact for /facts and llms.txt");
}

const llmsRoute = resolve(root, "app/llms.txt/route.ts");
if (existsSync(llmsRoute)) {
  const llmsSrc = readFileSync(llmsRoute, "utf8");
  if (!llmsSrc.includes("Social proof (Google reviews)")) {
    failures.push("llms.txt route: missing Social proof (Google reviews) section");
  }
  if (!llmsSrc.includes("formatLlmsGoogleReviewExcerpts")) {
    failures.push("llms.txt route: must include Google review excerpts for AI agents");
  }
}

const portfolioSourceTs = readFileSync(resolve(root, "lib/types/portfolio-source.ts"), "utf8");
if (!portfolioSourceTs.includes('"concept"') || portfolioSourceTs.includes('studio: "Concept work"')) {
  failures.push("portfolio-source.ts: PortfolioSource must use concept (not studio key)");
}

const legacyAssignRe = /portfolioSource:\s*["']studio["']/g;
for (const rel of ["lib/portfolio", "lib/data", "prisma/seed.ts"]) {
  const abs = resolve(root, rel);
  if (!existsSync(abs)) continue;
  const files = abs.endsWith(".ts") ? [abs] : collectSourceFiles(abs);
  for (const full of files) {
    if (full.includes("portfolio-source.ts")) continue;
    const text = readFileSync(full, "utf8");
    if (legacyAssignRe.test(text)) {
      failures.push(
        `${full.replace(root + "/", "")}: use portfolioSource "concept" (legacy studio only via normalizePortfolioSource)`,
      );
    }
    legacyAssignRe.lastIndex = 0;
  }
}

/** User-facing copy must not position OceanCyber as a "studio company". */
const forbiddenPositioning = [
  "Accra studio",
  "one Accra studio",
  "Studio concept",
  "studio concept",
  "OceanCyber studio",
  "same studio that builds",
  "design studio in Accra",
  "we are a studio",
  "creative studio",
];
const positioningScanRoots = [
  "lib/startup-agency",
  "lib/seo",
  "lib/marketing",
  "lib/data/projects.ts",
  "lib/data/case-studies.ts",
  "lib/site-facts.ts",
  "components/startup-agency",
  "components/portfolio",
  "components/seo",
  "app/portfolio",
  "app/creative-hub",
  "app/llms.txt",
];
const ghanaSimpleJargon = [
  "handoff chain",
  "middleman agency",
  "multi-stakeholder",
  "synced automatically",
  "discoverable as a",
  "Built for results",
  "design studio",
  "creative studio",
  "not a design studio",
  "engineering handoff",
  "offshore handoff",
  "digital transformation",
];

/** Legacy URL/query keys only — not visitor copy. */
const studioWordAllowlist = new Set([
  "lib/types/portfolio-source.ts",
  "lib/portfolio/portfolio-source.ts",
  "lib/portfolio/portfolio-source.test.ts",
  "components/portfolio/PortfolioTabbedGallery.tsx",
  "lib/chat-reply.ts",
]);

const simpleCopyScanRoots = [
  ...positioningScanRoots,
  "components/services",
  "app/about",
  "app/contact",
  "app/reviews",
  "lib/chat-reply.ts",
  "lib/trust/review-trust.ts",
  "lib/trust/home-trust.ts",
];

for (const rel of simpleCopyScanRoots) {
  const abs = resolve(root, rel);
  if (!existsSync(abs)) continue;
  const files = abs.endsWith(".ts") || abs.endsWith(".tsx") ? [abs] : collectSourceFiles(abs);
  for (const full of files) {
    const relPath = full.replace(root + "/", "");
    if (/\.test\.(tsx?|jsx?)$/.test(relPath)) continue;
    const text = readFileSync(full, "utf8");
    for (const phrase of forbiddenPositioning) {
      if (text.includes(phrase)) {
        failures.push(
          `${relPath}: company positioning must not use "${phrase}" (use agency / in-house concept)`,
        );
      }
    }
    for (const phrase of ghanaSimpleJargon) {
      if (text.includes(phrase)) {
        failures.push(`${relPath}: simplify Ghana-facing copy — remove "${phrase}"`);
      }
    }
    if (!studioWordAllowlist.has(relPath) && /\bstudio\b/i.test(text)) {
      failures.push(`${relPath}: remove "studio" from visitor-facing copy (legacy keys are allowlisted)`);
    }
  }
}

const longTermTrustRoots = [
  "lib/marketing/client-proof-outcomes.ts",
  "lib/data/case-studies.ts",
  "lib/data/projects.ts",
  "lib/data/industry-extras.ts",
  "lib/marketing/how-we-work-content.ts",
];
/** Marketing % lifts — not Tailwind widths like w-[100%]. */
const unverifiablePercent =
  /(?:increased|decreased|reduced|rose|grew|by|metric:\s*["'])\s*\d{1,3}%|["']\d{2,3}%["']/;
for (const rel of longTermTrustRoots) {
  const abs = resolve(root, rel);
  if (!existsSync(abs)) continue;
  const files = abs.endsWith(".ts") || abs.endsWith(".tsx") ? [abs] : collectSourceFiles(abs);
  for (const full of files) {
    const relPath = full.replace(root + "/", "");
    if (/\.test\.(tsx?|jsx?)$/.test(relPath)) continue;
    const text = readFileSync(full, "utf8");
    if (unverifiablePercent.test(text)) {
      failures.push(
        `${relPath}: long-term trust — remove unverifiable % claims; use live URLs and shipped features`,
      );
    }
  }
}

if (!existsSync(resolve(root, "lib/marketing/long-term-trust-policy.ts"))) {
  failures.push("Missing long-term-trust-policy.ts");
}
if (!existsSync(resolve(root, "scripts/sync-portfolio-fallbacks.ts"))) {
  failures.push("Missing scripts/sync-portfolio-fallbacks.ts for post-deploy DB alignment");
}
if (!existsSync(resolve(root, "prisma/seed-portfolio-fallbacks.ts"))) {
  failures.push("Missing prisma/seed-portfolio-fallbacks.ts");
}

const servicesPage = resolve(root, "app/services/page.tsx");
if (existsSync(servicesPage)) {
  const text = readFileSync(servicesPage, "utf8");
  for (const phrase of ghanaSimpleJargon) {
    if (text.includes(phrase)) {
      failures.push(`app/services/page.tsx: simplify Ghana-facing copy — remove "${phrase}"`);
    }
  }
}

function collectSourceFiles(dir) {
  const out = [];
  const stack = [dir];
  while (stack.length) {
    const d = stack.pop();
    for (const ent of readdirSync(d, { withFileTypes: true })) {
      const full = resolve(d, ent.name);
      if (ent.isDirectory()) stack.push(full);
      else if (/\.(tsx?|jsx?)$/.test(ent.name)) out.push(full);
    }
  }
  return out;
}

const heroSectionPath = resolve(root, "components/startup-agency/sections/SaHeroSection.tsx");
const heroSection = readFileSync(heroSectionPath, "utf8");
if (!heroSection.includes("HOME_HERO_H1")) {
  failures.push("SaHeroSection.tsx: homepage H1 must use HOME_HERO_H1 (visitor-first)");
}
if (
  heroSection.includes("Best web design & website development company") ||
  heroSection.includes("mapsSeoHomeHeadline")
) {
  failures.push("SaHeroSection.tsx: Maps keyword headline must not appear in visible hero");
}

for (const full of collectSourceFiles(resolve(root, "components/startup-agency"))) {
  const text = readFileSync(full, "utf8");
  if (text.includes("Hire in Accra")) {
    failures.push(`${full.replace(root + "/", "")}: use neutral link labels (not "Hire in Accra")`);
  }
}

const marketingSourceRoots = [
  "app",
  "lib/data",
  "lib/startup-agency",
  "lib/seo",
  "lib/marketing",
  "components/portfolio",
  "components/products",
  "components/marketing",
  "components/seo",
  "components/startup-agency",
  "public/data",
];
const spacedImagePathRe = /\/images\/[^"'`\n]*\s[^"'`\n]*/g;
const bannedProductNamesRe = /OceanCyber POS|\/products\/pos|I\.T Solutions Provider|ICT Solutions Provider/;
for (const relRoot of marketingSourceRoots) {
  const absRoot = resolve(root, relRoot);
  if (!existsSync(absRoot)) continue;
  const stack = [absRoot];
  while (stack.length) {
    const dir = stack.pop();
    for (const ent of readdirSync(dir, { withFileTypes: true })) {
      const full = resolve(dir, ent.name);
      if (ent.isDirectory()) stack.push(full);
      else if (/\.(tsx?|jsx?|mjs)$/.test(ent.name)) {
        const text = readFileSync(full, "utf8");
        const hit = text.match(spacedImagePathRe);
        if (hit) {
          failures.push(`${full.replace(root + "/", "")}: legacy image path with spaces (${hit[0]})`);
        }
        if (bannedProductNamesRe.test(text)) {
          failures.push(`${full.replace(root + "/", "")}: retire OceanCyber POS or /products/pos URL`);
        }
      }
    }
  }
}

if (failures.length) {
  console.error("Local SEO content verification failed:\n");
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}

console.log("Local SEO content verification passed.");
