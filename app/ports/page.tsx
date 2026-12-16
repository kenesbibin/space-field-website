import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import PortsClient from "./PortsClient";

export const metadata: Metadata = {
  title: "Marine Ports & Container Terminals Inspection Software | SpaceCapture",
  description:
    "Standardize quay-crane & RTG maintenance, container damage & seal verification, berth infrastructure audits, and gate QA with offline Edge AI and 3D port twins.",
  keywords: [
    "port inspection software",
    "container terminal maintenance app",
    "quay crane inspection checklist",
    "marine berth corrosion detection",
    "container damage verification AI",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/ports",
  },
  openGraph: {
    type: "website",
    title: "Marine Ports & Container Terminals Inspection Software | SpaceCapture",
    description:
      "Offline Edge AI, crane & berth maintenance checklists, and OpenUSD 3D digital twin sync for marine ports and container terminals.",
    url: "https://spacecapture.ai/ports",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const PORTS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/ports#webpage",
  url: "https://spacecapture.ai/ports",
  name: "Marine Ports & Container Terminals Inspection Software | SpaceCapture",
  description:
    "Standardize quay-crane & RTG maintenance, container damage & seal verification, berth infrastructure audits, and gate QA with offline Edge AI and 3D port twins.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function PortsPage() {
  return (
    <>
      <StructuredData data={PORTS_SCHEMA} />
      <PortsClient />
    </>
  );
}
