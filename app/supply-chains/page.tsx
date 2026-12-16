import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import SupplyChainsClient from "./SupplyChainsClient";

export const metadata: Metadata = {
  title: "Supply Chains & Field Logistics AI Verification | SpaceCapture",
  description:
    "Verify warehouse safety, incoming material quality, fleet readiness, and multi-site supply networks with offline Edge AI, VeritasGraph citations, and OpenUSD digital twins.",
  keywords: [
    "supply chain inspection software",
    "warehouse audit app",
    "material delivery verification",
    "fleet safety inspection software",
    "supply chain digital twin",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/supply-chains",
  },
  openGraph: {
    type: "website",
    title: "Supply Chains & Field Logistics AI Verification | SpaceCapture",
    description:
      "End-to-end visual verification, Edge AI defect detection, and digital twin sync for supply chain and logistics teams.",
    url: "https://spacecapture.ai/supply-chains",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const SUPPLY_CHAINS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/supply-chains#webpage",
  url: "https://spacecapture.ai/supply-chains",
  name: "Supply Chains & Field Logistics AI Verification | SpaceCapture",
  description:
    "Verify warehouse safety, incoming material quality, fleet readiness, and multi-site supply networks with offline Edge AI, VeritasGraph citations, and OpenUSD digital twins.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function SupplyChainsPage() {
  return (
    <>
      <StructuredData data={SUPPLY_CHAINS_SCHEMA} />
      <SupplyChainsClient />
    </>
  );
}
