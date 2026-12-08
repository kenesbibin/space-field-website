import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import ArticlesClient from "./ArticlesClient";

export const metadata: Metadata = {
  title: "Technical Articles, Research Papers & Case Studies | SpaceCapture",
  description:
    "Explore SpaceCapture technical papers, Edge Computer Vision benchmarks, VeritasGraph GraphRAG guides, and field inspection case studies across industries.",
  keywords: [
    "SpaceCapture articles",
    "construction AI research papers",
    "edge computer vision benchmarks",
    "VeritasGraph GraphRAG articles",
    "field inspection case studies",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/resources/articles",
  },
  openGraph: {
    type: "website",
    title: "Technical Articles, Research Papers & Case Studies | SpaceCapture",
    description:
      "Browse architecture guides, computer vision papers, and field inspection case studies across construction, energy, and infrastructure.",
    url: "https://spacecapture.ai/resources/articles",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const ARTICLES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://spacecapture.ai/resources/articles#webpage",
  url: "https://spacecapture.ai/resources/articles",
  name: "Technical Articles, Research Papers & Case Studies | SpaceCapture",
  description:
    "Explore SpaceCapture technical papers, Edge Computer Vision benchmarks, VeritasGraph GraphRAG guides, and field inspection case studies across industries.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function ResourcesArticlesPage() {
  return (
    <>
      <StructuredData data={ARTICLES_SCHEMA} />
      <ArticlesClient />
    </>
  );
}
