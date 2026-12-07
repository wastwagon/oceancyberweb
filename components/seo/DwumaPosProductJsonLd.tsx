import {
  DWUMAPOS_OFF_SITE_DESCRIPTOR,
  DWUMAPOS_ONE_LINE_PITCH,
  DWUMAPOS_SITE_URL,
  DWUMAPOS_STARTER_MONTHLY_GHS,
  DWUMAPOS_TRIAL_SENTENCES,
  LEGAL_COMPANY_NAME,
} from "@/lib/marketing/company-identity";

const site =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://oceancyber.net";

/** Product graph for DwumaPOS — publisher is OceanCyber; no review markup. */
export function DwumaPosProductJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${DWUMAPOS_SITE_URL}/#software`,
    name: "DwumaPOS",
    alternateName: DWUMAPOS_OFF_SITE_DESCRIPTOR,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Windows, macOS, Android, iOS",
    url: DWUMAPOS_SITE_URL,
    description: DWUMAPOS_ONE_LINE_PITCH,
    offers: {
      "@type": "Offer",
      priceCurrency: "GHS",
      price: String(DWUMAPOS_STARTER_MONTHLY_GHS),
      description: `Starter GHS ${DWUMAPOS_STARTER_MONTHLY_GHS}/month. Business GHS 249/month. ${DWUMAPOS_TRIAL_SENTENCES}`,
      url: `${DWUMAPOS_SITE_URL}/pricing`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${site}/#organization`,
      name: "OceanCyber",
      legalName: LEGAL_COMPANY_NAME,
      url: site,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
