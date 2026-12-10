import type { Metadata } from "next";
import StructuredData from "@/components/seo/StructuredData";
import TrainingEventsClient from "./TrainingEventsClient";

export const metadata: Metadata = {
  title: "Training & Events | Field AI Courses, Webinars & Workshops | SpaceCapture",
  description:
    "Join SpaceCapture instructor-led courses, Edge Computer Vision workshops, live VeritasGraph webinars, and custom on-site team onboarding.",
  keywords: [
    "SpaceCapture training",
    "field inspection software webinars",
    "construction AI workshops",
    "VeritasGraph training",
    "SpaceCapture events",
  ],
  alternates: {
    canonical: "https://spacecapture.ai/resources/training-events",
  },
  openGraph: {
    type: "website",
    title: "Training & Events | SpaceCapture",
    description:
      "Accelerate field adoption with instructor-led courses, hands-on Edge AI workshops, live webinars, and custom corporate training.",
    url: "https://spacecapture.ai/resources/training-events",
    siteName: "SpaceCapture",
    images: ["/images/og-image.jpg"],
  },
};

const TRAINING_EVENTS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://spacecapture.ai/resources/training-events#webpage",
  url: "https://spacecapture.ai/resources/training-events",
  name: "Training & Events | SpaceCapture",
  description:
    "Join SpaceCapture instructor-led courses, Edge Computer Vision workshops, live VeritasGraph webinars, and custom on-site team onboarding.",
  isPartOf: {
    "@type": "WebSite",
    name: "SpaceCapture",
    url: "https://spacecapture.ai/",
  },
};

export default function TrainingEventsPage() {
  return (
    <>
      <StructuredData data={TRAINING_EVENTS_SCHEMA} />
      <TrainingEventsClient />
    </>
  );
}
