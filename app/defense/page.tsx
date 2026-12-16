import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import DefenseClient from "./DefenseClient";

export const metadata: Metadata = {
  title: "Defense & Aerospace Field Inspection & Edge AI | SpaceCapture",
  description:
    "Air-gapped Edge AI, on-premise hosting, MRO turnaround checklists, and VeritasGraph technical-order citations for defense and aerospace operations.",
  keywords: [
    "defense inspection software",
    "aerospace MRO inspection app",
    "air-gapped computer vision",
    "on-premise field inspection AI",
    "military depot logistics QA",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/defense",
  },
  openGraph: {
    type: "website",
    title: "Defense & Aerospace Field Inspection & Edge AI | SpaceCapture",
    description:
      "Air-gapped Edge Computer Vision, sovereign on-premise hosting, and VeritasGraph source citations for defense readiness.",
    url: "https://spacecapture.ai/defense",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const DEFENSE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/defense#webpage",
  url: "https://spacecapture.ai/defense",
  name: "Defense & Aerospace Field Inspection & Edge AI | SpaceCapture",
  description:
    "Air-gapped Edge AI, on-premise hosting, MRO turnaround checklists, and VeritasGraph technical-order citations for defense and aerospace operations.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function DefensePage() {
  return (
    <>
      <StructuredData data={DEFENSE_SCHEMA} />
      <DefenseClient />
    </>
  );
}
