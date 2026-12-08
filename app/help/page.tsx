import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import HelpClient from "./HelpClient";

export const metadata: Metadata = {
  title: "Help & Documentation Center | SpaceCapture",
  description:
    "Official SpaceCapture documentation: setup guides, Visual Form Builder, Edge Computer Vision, VeritasGraph citations, AI Detection API reference, and tutorials.",
  keywords: [
    "SpaceCapture help",
    "SpaceCapture documentation",
    "field inspection software guide",
    "AI Detection API docs",
    "VeritasGraph documentation",
    "offline inspection setup",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/help",
  },
  openGraph: {
    type: "website",
    title: "Help & Documentation Center | SpaceCapture",
    description:
      "Search SpaceCapture setup guides, Edge AI references, VeritasGraph grounding docs, REST API endpoints, and step-by-step tutorials.",
    url: "https://spacecapture.ai/help",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const HELP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/help#webpage",
  url: "https://spacecapture.ai/help",
  name: "Help & Documentation Center | SpaceCapture",
  description:
    "Official SpaceCapture documentation: setup guides, Visual Form Builder, Edge Computer Vision, VeritasGraph citations, AI Detection API reference, and tutorials.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function HelpPage() {
  return (
    <>
      <StructuredData data={HELP_SCHEMA} />
      <HelpClient />
    </>
  );
}
