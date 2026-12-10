import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import OmniverseClient from "./OmniverseClient";

export const metadata: Metadata = {
  title: "NVIDIA Omniverse & OpenUSD 3D Digital Twin Integration | SpaceCapture",
  description:
    "Connect SpaceCapture mobile reality capture, LiDAR point clouds, and Edge AI defect detections with NVIDIA Omniverse and OpenUSD for live 3D digital twins and VR reviews.",
  keywords: [
    "SpaceCapture Omniverse integration",
    "OpenUSD construction digital twin",
    "3D reality capture BIM overlay",
    "VR jobsite inspection walkthrough",
    "LiDAR point cloud digital twin",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/features/omniverse-integration",
  },
  openGraph: {
    type: "website",
    title: "NVIDIA Omniverse & OpenUSD 3D Digital Twin Integration | SpaceCapture",
    description:
      "Bridge field-level inspection evidence with photorealistic OpenUSD 3D visualization and live stakeholder VR walkthroughs.",
    url: "https://spacecapture.ai/features/omniverse-integration",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const OMNIVERSE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/features/omniverse-integration#webpage",
  url: "https://spacecapture.ai/features/omniverse-integration",
  name: "NVIDIA Omniverse & OpenUSD 3D Digital Twin Integration | SpaceCapture",
  description:
    "Connect SpaceCapture mobile reality capture, LiDAR point clouds, and Edge AI defect detections with NVIDIA Omniverse and OpenUSD for live 3D digital twins and VR reviews.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function OmniverseIntegrationPage() {
  return (
    <>
      <StructuredData data={OMNIVERSE_SCHEMA} />
      <OmniverseClient />
    </>
  );
}
