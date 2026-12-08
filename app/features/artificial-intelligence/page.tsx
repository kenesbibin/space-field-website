import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import ArtificialIntelligenceClient from "./ArtificialIntelligenceClient";

export const metadata: Metadata = {
  title: "Artificial Intelligence & Edge Computer Vision | SpaceCapture",
  description:
    "Explore SpaceCapture's field-ready AI ecosystem: offline edge defect detection, VeritasGraph hallucination-free citations, AI Detection API, and custom model tuning.",
  keywords: [
    "SpaceCapture AI",
    "artificial intelligence field inspection",
    "edge computer vision construction",
    "VeritasGraph GraphRAG",
    "AI defect detection API",
    "offline AI inspection software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/features/artificial-intelligence",
  },
  openGraph: {
    type: "website",
    title: "Artificial Intelligence & Edge Computer Vision | SpaceCapture",
    description:
      "Field-ready computer vision, VeritasGraph citation-grounded reasoning, and RESTful AI detection pipelines built for real-world inspection teams.",
    url: "https://spacecapture.ai/features/artificial-intelligence",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const AI_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://spacecapture.ai/features/artificial-intelligence#webpage",
      url: "https://spacecapture.ai/features/artificial-intelligence",
      name: "Artificial Intelligence & Edge Computer Vision | SpaceCapture",
      description:
        "Field-ready computer vision, VeritasGraph citation-grounded reasoning, and RESTful AI detection pipelines built for real-world inspection teams.",
      isPartOf: {
        "@type": "WebSite",
        name: "SpaceCapture",
        url: "https://spacecapture.ai/",
      },
    },
    {
      "@type": "SoftwareApplication",
      name: "SpaceCapture AI",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, iOS, Web",
      url: "https://spacecapture.ai/features/artificial-intelligence",
      description:
        "Edge computer vision, hallucination-free VeritasGraph RAG, and developer APIs for automated construction and industrial field inspections.",
      featureList: [
        "Offline Edge Defect Detection",
        "VeritasGraph Grounded Source Citations",
        "RESTful AI Detection API",
        "AI Tuning Station & Voice-to-Tag",
      ],
    },
  ],
};

export default function ArtificialIntelligencePage() {
  return (
    <>
      <StructuredData data={AI_PAGE_SCHEMA} />
      <ArtificialIntelligenceClient />
    </>
  );
}
