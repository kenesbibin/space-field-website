import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import TerminalsClient from "./TerminalsClient";

export const metadata: Metadata = {
  title:
    "Airports, Transit Stations & Shopping Malls Inspection Software | SpaceCapture",
  description:
    "Keep airport concourses, rail & metro stations, and shopping malls safe and audit-ready with offline mobile checklists, privacy-preserving Edge AI, and 3D digital twins.",
  keywords: [
    "airport facility inspection software",
    "railway station audit app",
    "shopping mall maintenance software",
    "terminal egress safety compliance",
    "privacy-preserving public inspection",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/airports-stations-shopping-malls",
  },
  openGraph: {
    type: "website",
    title:
      "Airports, Transit Stations & Shopping Malls Inspection Software | SpaceCapture",
    description:
      "AI facility inspections, fire-egress compliance, and privacy-safe capture for high-traffic terminals and retail centers.",
    url: "https://spacecapture.ai/airports-stations-shopping-malls",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const TERMINALS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/airports-stations-shopping-malls#webpage",
  url: "https://spacecapture.ai/airports-stations-shopping-malls",
  name: "Airports, Transit Stations & Shopping Malls Inspection Software | SpaceCapture",
  description:
    "Keep airport concourses, rail & metro stations, and shopping malls safe and audit-ready with offline mobile checklists, privacy-preserving Edge AI, and 3D digital twins.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function AirportsStationsMallsPage() {
  return (
    <>
      <StructuredData data={TERMINALS_SCHEMA} />
      <TerminalsClient />
    </>
  );
}
