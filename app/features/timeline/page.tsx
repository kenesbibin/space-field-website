import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import TimelineClient from "./TimelineClient";

export const metadata: Metadata = {
  title: "SpaceCapture Platform Timeline | Architecture & Feature Evolution",
  description:
    "Trace how SpaceCapture evolved from mobile-first field inspection forms into offline Edge Computer Vision, VeritasGraph citations, and OpenUSD 3D digital twins.",
  keywords: [
    "SpaceCapture timeline",
    "SpaceCapture platform evolution",
    "edge computer vision roadmap",
    "VeritasGraph architecture history",
    "OpenUSD digital twin field software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/features/timeline",
  },
  openGraph: {
    type: "website",
    title: "SpaceCapture Platform Timeline | Architecture & Feature Evolution",
    description:
      "Explore the six architectural stages of SpaceCapture — from mobile forms and offline sync to Edge AI, VeritasGraph, and 3D digital twins.",
    url: "https://spacecapture.ai/features/timeline",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const TIMELINE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/features/timeline#webpage",
  url: "https://spacecapture.ai/features/timeline",
  name: "SpaceCapture Platform Timeline | Architecture & Feature Evolution",
  description:
    "Trace how SpaceCapture evolved from mobile-first field inspection forms into offline Edge Computer Vision, VeritasGraph citations, and OpenUSD 3D digital twins.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function TimelinePage() {
  return (
    <>
      <StructuredData data={TIMELINE_SCHEMA} />
      <TimelineClient />
    </>
  );
}
