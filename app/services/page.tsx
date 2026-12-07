import type { Metadata } from "next";
import { ServicesHubPage } from "@/components/services/ServicesHubPage";
import { withCanonical } from "@/lib/seo/canonical";

export const metadata: Metadata = withCanonical(
  {
    title: "Web, mobile, and cybersecurity services",
    description:
      "Web, mobile, e-commerce, UI/UX, security consulting, and hosting. Design, build, and security in one team. Accra and Ghana guides are linked on this page.",
  },
  "/services",
);

export default function ServicesPage() {
  return <ServicesHubPage />;
}
