import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import SocialProcessesClient from "./SocialProcessesClient";

export const metadata: Metadata = {
  title: "Public Infrastructure, Crowd Safety & Workforce Compliance | SpaceCapture",
  description:
    "Monitor public venues, urban infrastructure, and field workforce safety compliance using privacy-preserving Edge Computer Vision and VeritasGraph audit trails.",
  keywords: [
    "public infrastructure inspection software",
    "crowd safety audit app",
    "workforce PPE compliance AI",
    "privacy-preserving computer vision",
    "municipal field inspection software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/social-processes",
  },
  openGraph: {
    type: "website",
    title: "Public Infrastructure, Crowd Safety & Workforce Compliance | SpaceCapture",
    description:
      "Privacy-safe Edge Computer Vision and mobile checklists for public spaces, workforce safety, and municipal audits.",
    url: "https://spacecapture.ai/social-processes",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const SOCIAL_PROCESSES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/social-processes#webpage",
  url: "https://spacecapture.ai/social-processes",
  name: "Public Infrastructure, Crowd Safety & Workforce Compliance | SpaceCapture",
  description:
    "Monitor public venues, urban infrastructure, and field workforce safety compliance using privacy-preserving Edge Computer Vision and VeritasGraph audit trails.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function SocialProcessesPage() {
  return (
    <>
      <StructuredData data={SOCIAL_PROCESSES_SCHEMA} />
      <SocialProcessesClient />
    </>
  );
}
