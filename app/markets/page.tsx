import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import MarketsClient from "./MarketsClient";

export const metadata: Metadata = {
  title: "Markets & Industries | AI Field Inspection Software | SpaceCapture",
  description:
    "Explore SpaceCapture across 10+ industries: Construction, Oil & Gas, Utilities, Telecom, Real Estate, Insurance, Facility Management, Manufacturing, HVAC, and Logistics.",
  keywords: [
    "SpaceCapture markets",
    "field inspection software by industry",
    "construction inspection software",
    "oil and gas inspection app",
    "facility management inspection AI",
    "telecom tower audit software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/markets",
  },
  openGraph: {
    type: "website",
    title: "Markets & Industries | SpaceCapture",
    description:
      "AI-powered mobile field capture, Edge Computer Vision, and VeritasGraph citations tailored to critical industrial and construction markets.",
    url: "https://spacecapture.ai/markets",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const MARKETS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://spacecapture.ai/markets#webpage",
  url: "https://spacecapture.ai/markets",
  name: "Markets & Industries | SpaceCapture",
  description:
    "Explore SpaceCapture across 10+ industries: Construction, Oil & Gas, Utilities, Telecom, Real Estate, Insurance, Facility Management, Manufacturing, HVAC, and Logistics.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function MarketsPage() {
  return (
    <>
      <StructuredData data={MARKETS_SCHEMA} />
      <MarketsClient />
    </>
  );
}
