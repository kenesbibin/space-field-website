import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import MiningClient from "./MiningClient";

export const metadata: Metadata = {
  title: "Mining & Metals Field Inspection & Offline Edge AI | SpaceCapture",
  description:
    "Standardize open-pit haul fleet checks, underground ground-support inspections, conveyor & crusher maintenance, and tailings audits with offline Edge AI and VeritasGraph.",
  keywords: [
    "mining inspection software",
    "underground mine offline app",
    "haul truck pre-shift inspection",
    "conveyor and crusher maintenance",
    "tailings dam audit software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/mining",
  },
  openGraph: {
    type: "website",
    title: "Mining & Metals Field Inspection & Offline Edge AI | SpaceCapture",
    description:
      "Zero-connectivity Edge Computer Vision, equipment maintenance checklists, and verifiable audit trails for open-pit and underground mines.",
    url: "https://spacecapture.ai/mining",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const MINING_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/mining#webpage",
  url: "https://spacecapture.ai/mining",
  name: "Mining & Metals Field Inspection & Offline Edge AI | SpaceCapture",
  description:
    "Standardize open-pit haul fleet checks, underground ground-support inspections, conveyor & crusher maintenance, and tailings audits with offline Edge AI and VeritasGraph.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function MiningPage() {
  return (
    <>
      <StructuredData data={MINING_SCHEMA} />
      <MiningClient />
    </>
  );
}
