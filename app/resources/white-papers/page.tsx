import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import WhitePapersClient from "./WhitePapersClient";

export const metadata: Metadata = {
  title: "White Papers & Technical Briefs | SpaceCapture",
  description:
    "Download SpaceCapture white papers on offline Edge Computer Vision, VeritasGraph hallucination-free audits, OpenUSD 3D digital twins, and ISO 9001 quality automation.",
  keywords: [
    "SpaceCapture white papers",
    "construction AI white paper",
    "edge computer vision brief",
    "VeritasGraph architecture paper",
    "ISO 9001 digital audit playbook",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/resources/white-papers",
  },
  openGraph: {
    type: "website",
    title: "White Papers & Technical Briefs | SpaceCapture",
    description:
      "Architectural deep dives, Edge AI benchmarks, VeritasGraph citations, and ISO 9001 playbooks from SpaceCapture.",
    url: "https://spacecapture.ai/resources/white-papers",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const WHITE_PAPERS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://spacecapture.ai/resources/white-papers#webpage",
  url: "https://spacecapture.ai/resources/white-papers",
  name: "White Papers & Technical Briefs | SpaceCapture",
  description:
    "Download SpaceCapture white papers on offline Edge Computer Vision, VeritasGraph hallucination-free audits, OpenUSD 3D digital twins, and ISO 9001 quality automation.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function WhitePapersPage() {
  return (
    <>
      <StructuredData data={WHITE_PAPERS_SCHEMA} />
      <WhitePapersClient />
    </>
  );
}
