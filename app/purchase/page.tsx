import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import PurchaseClient from "./PurchaseClient";

export const metadata: Metadata = {
  title: "Purchase & Licensing Options | Starter, Enterprise & Academia | SpaceCapture",
  description:
    "Explore SpaceCapture licensing editions: free Starter tier, Enterprise commercial deployments, Academic research licenses, and private cloud or on-premise hosting.",
  keywords: [
    "purchase SpaceCapture",
    "SpaceCapture licensing",
    "construction inspection software pricing",
    "enterprise field inspection license",
    "academic inspection software license",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/purchase",
  },
  openGraph: {
    type: "website",
    title: "Purchase & Licensing Options | SpaceCapture",
    description:
      "Compare SpaceCapture Starter, Enterprise, and Academia editions with cloud, private cloud, and on-premise deployment options.",
    url: "https://spacecapture.ai/purchase",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const PURCHASE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/purchase#webpage",
  url: "https://spacecapture.ai/purchase",
  name: "Purchase & Licensing Options | SpaceCapture",
  description:
    "Explore SpaceCapture licensing editions: free Starter tier, Enterprise commercial deployments, Academic research licenses, and private cloud or on-premise hosting.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function PurchasePage() {
  return (
    <>
      <StructuredData data={PURCHASE_SCHEMA} />
      <PurchaseClient />
    </>
  );
}
