import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import EducationalVideosClient from "./EducationalVideosClient";

export const metadata: Metadata = {
  title: "Educational Videos, Demos & Interactive Labs | SpaceCapture",
  description:
    "Watch SpaceCapture AI defect detection demos, mobile field capture walkthroughs, and hands-on computer vision & VeritasGraph training labs.",
  keywords: [
    "SpaceCapture educational videos",
    "AI defect detection demo",
    "field inspection video tutorials",
    "construction computer vision training",
    "VeritasGraph walkthrough",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/resources/educational-videos",
  },
  openGraph: {
    type: "website",
    title: "Educational Videos, Demos & Interactive Labs | SpaceCapture",
    description:
      "Learn mobile field capture, Edge AI defect detection, and VeritasGraph source citations with video demos and guided labs.",
    url: "https://spacecapture.ai/resources/educational-videos",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const EDUCATIONAL_VIDEOS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://spacecapture.ai/resources/educational-videos#webpage",
  url: "https://spacecapture.ai/resources/educational-videos",
  name: "Educational Videos, Demos & Interactive Labs | SpaceCapture",
  description:
    "Watch SpaceCapture AI defect detection demos, mobile field capture walkthroughs, and hands-on computer vision & VeritasGraph training labs.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function EducationalVideosPage() {
  return (
    <>
      <StructuredData data={EDUCATIONAL_VIDEOS_SCHEMA} />
      <EducationalVideosClient />
    </>
  );
}
