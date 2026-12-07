import { describe, expect, it } from "vitest";
import { buildSiteMetaDescription, footerTagline } from "@/lib/marketing/agency-positioning";

describe("agency-positioning", () => {
  it("buildSiteMetaDescription leads with agency identity and leaves Best hire phrases to geo pages", () => {
    const d = buildSiteMetaDescription({
      reviewsOnly: "Rated 4.9 from 56 Google reviews",
      teamSize: 25,
      street: "47 Nii Kwashiefio Avenue",
    });
    expect(d.toLowerCase()).toContain("website and mobile app development agency");
    expect(d).not.toMatch(/best web design company/i);
    expect(d).not.toMatch(/\bstudio\b/i);
  });

  it("footerTagline is visitor-first and avoids studio positioning", () => {
    const t = footerTagline(25, 2008);
    expect(t.toLowerCase()).toContain("from accra since 2008");
    expect(t.toLowerCase()).not.toContain("team of");
    expect(t).not.toMatch(/\bstudio\b/i);
    expect(t).not.toMatch(/best web design/i);
  });
});
