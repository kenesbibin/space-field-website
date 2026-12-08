import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import AcademiaClient from "./AcademiaClient";

export const metadata: Metadata = {
  title: "SpaceCapture for Academia | Universities, Students & Researchers",
  description:
    "Free student access and special academic research licensing for SpaceCapture's AI field inspection, Edge Computer Vision, and VeritasGraph platform.",
  keywords: [
    "SpaceCapture for Academia",
    "construction inspection software for universities",
    "academic computer vision research",
    "civil engineering field inspection lab",
    "student construction QA/QC software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/resources/spacecapture-for-academia",
  },
  openGraph: {
    type: "website",
    title: "SpaceCapture for Academia | Universities, Students & Researchers",
    description:
      "Equip civil engineering, construction management, and computer vision programs with AI-powered field inspection tools and VeritasGraph.",
    url: "https://spacecapture.ai/resources/spacecapture-for-academia",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const ACADEMIA_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://spacecapture.ai/resources/spacecapture-for-academia#webpage",
      url: "https://spacecapture.ai/resources/spacecapture-for-academia",
      name: "SpaceCapture for Academia | Universities, Students & Researchers",
      description:
        "Free student access and special academic research licensing for SpaceCapture's AI field inspection, Edge Computer Vision, and VeritasGraph platform.",
      isPartOf: {
        "@type": "WebSite",
        name: "SpaceCapture",
        url: "https://spacecapture.ai/",
      },
    },
    {
      "@type": "EducationalOccupationalProgram",
      name: "SpaceCapture for Academia",
      description:
        "Academic licensing, educator toolkits, and computer vision research access for universities, faculty, and students.",
      provider: {
        "@type": "Organization",
        name: "SpaceCapture",
        url: "https://spacecapture.ai/",
      },
    },
  ],
};

export default function SpaceCaptureForAcademiaPage() {
  return (
    <>
      <StructuredData data={ACADEMIA_SCHEMA} />
      <AcademiaClient />
    </>
  );
}
