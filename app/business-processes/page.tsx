import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import BusinessProcessesClient from "./BusinessProcessesClient";

export const metadata: Metadata = {
  title: "Business Processes & Field Workflow Automation | SpaceCapture",
  description:
    "Eliminate manual handoffs and approval bottlenecks across inspections, field service dispatch, compliance sign-offs, and resource allocation with Engagement Flows.",
  keywords: [
    "business process automation field ops",
    "inspection workflow software",
    "engagement flows spacecapture",
    "field service dispatch automation",
    "operational intelligence software",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/business-processes",
  },
  openGraph: {
    type: "website",
    title: "Business Processes & Field Workflow Automation | SpaceCapture",
    description:
      "Connect mobile field capture, automated routing, and Deep Insights analytics into one closed-loop business process engine.",
    url: "https://spacecapture.ai/business-processes",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const BUSINESS_PROCESSES_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/business-processes#webpage",
  url: "https://spacecapture.ai/business-processes",
  name: "Business Processes & Field Workflow Automation | SpaceCapture",
  description:
    "Eliminate manual handoffs and approval bottlenecks across inspections, field service dispatch, compliance sign-offs, and resource allocation with Engagement Flows.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function BusinessProcessesPage() {
  return (
    <>
      <StructuredData data={BUSINESS_PROCESSES_SCHEMA} />
      <BusinessProcessesClient />
    </>
  );
}
