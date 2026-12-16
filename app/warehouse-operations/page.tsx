import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import WarehouseClient from "./WarehouseClient";

export const metadata: Metadata = {
  title: "Warehouse Operations & Rack Inspection Software | SpaceCapture",
  description:
    "Standardize pallet-rack safety audits, conveyor & MHE maintenance, dock-door compliance, and inbound QA with offline Edge AI and 3D warehouse digital twins.",
  keywords: [
    "warehouse operations software",
    "pallet rack inspection app",
    "warehouse safety audit software",
    "conveyor and MHE maintenance",
    "warehouse digital twin",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/warehouse-operations",
  },
  openGraph: {
    type: "website",
    title: "Warehouse Operations & Rack Inspection Software | SpaceCapture",
    description:
      "AI-powered rack audits, conveyor & MHE checks, dock-door QA, and 3D warehouse digital twin sync.",
    url: "https://spacecapture.ai/warehouse-operations",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const WAREHOUSE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/warehouse-operations#webpage",
  url: "https://spacecapture.ai/warehouse-operations",
  name: "Warehouse Operations & Rack Inspection Software | SpaceCapture",
  description:
    "Standardize pallet-rack safety audits, conveyor & MHE maintenance, dock-door compliance, and inbound QA with offline Edge AI and 3D warehouse digital twins.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function WarehouseOperationsPage() {
  return (
    <>
      <StructuredData data={WAREHOUSE_SCHEMA} />
      <WarehouseClient />
    </>
  );
}
