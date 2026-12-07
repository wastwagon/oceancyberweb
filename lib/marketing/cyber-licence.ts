/**
 * OceanCyber cybersecurity is consultation only — assessments, hardening, and
 * remediation. Not a licensed MSSP or 24/7 monitoring provider.
 */

export const cyberServiceMode = "consultation" as const;

/** @deprecated Use cyberServiceMode — kept for llms/facts labels */
export const cyberLicenceStatus = cyberServiceMode;

/** Hero and meta for /services/cybersecurity and geo cyber pages. */
export function cybersecurityPublicScopeLine(): string {
  return "Security consulting for Ghana sites and apps. We review them and fix the weak spots from our Accra team. We do not provide 24/7 monitoring.";
}

/** Short banner on cyber hub and geo pages. */
export function cybersecurityDisclosureShort(): string {
  return "Consultation only — a review, then a focused round of fixes. We are not a 24/7 monitoring provider.";
}
