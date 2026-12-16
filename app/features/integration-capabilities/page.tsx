import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import IntegrationCapabilitiesClient from "./IntegrationCapabilitiesClient";

export const metadata: Metadata = {
  title: "Integration Capabilities | ERP, REST API, GIS & OpenUSD | SpaceCapture",
  description:
    "Connect SpaceCapture with Procore, Autodesk, ERPs, SQL/BI warehouses, REST APIs, webhooks, GIS coordinates, and OpenUSD 3D digital twins.",
  keywords: [
    "SpaceCapture integration capabilities",
    "construction ERP integration",
    "AI detection REST API",
    "BIM and OpenUSD integration",
    "field inspection webhooks",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/features/integration-capabilities",
  },
  openGraph: {
    type: "website",
    title: "Integration Capabilities | SpaceCapture",
    description:
      "Enterprise ERP, REST API, webhook, GIS, and OpenUSD 3D digital twin integrations for SpaceCapture.",
    url: "https://spacecapture.ai/features/integration-capabilities",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const INTEGRATION_CAPABILITIES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/features/integration-capabilities#webpage",
  url: "https://spacecapture.ai/features/integration-capabilities",
  name: "Integration Capabilities | SpaceCapture",
  description:
    "Connect SpaceCapture with Procore, Autodesk, ERPs, SQL/BI warehouses, REST APIs, webhooks, GIS coordinates, and OpenUSD 3D digital twins.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function IntegrationCapabilitiesPage() {
  return (
    <>
      <StructuredData data={INTEGRATION_CAPABILITIES_SCHEMA} />
      <IntegrationCapabilitiesClient />
    </>
  );
}
