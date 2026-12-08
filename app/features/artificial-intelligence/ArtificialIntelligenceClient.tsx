"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BrainCircuit,
  ShieldCheck,
  Code2,
  Cpu,
  WifiOff,
  GitBranch,
  Layers,
  SlidersHorizontal,
  Building2,
  ChevronLeft,
  ChevronRight,
  Play,
  Check,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ScanSearch,
  Mic,
  Database,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type IntegrationTabKey = "detection-api" | "veritasgraph" | "tuning-voice";

interface IntegrationTab {
  key: IntegrationTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  href: string;
  ctaLabel: string;
}

const INTEGRATION_TABS: IntegrationTab[] = [
  {
    key: "detection-api",
    label: "detection api",
    heading: "Access vision models using the AI Detection API",
    paragraphs: [
      "The SpaceCapture AI Detection API enables direct programmatic access to construction-trained computer vision models from your own web apps, ERP tools, and automated QA pipelines.",
      "Send site photos or video frames via standard REST endpoints and receive structured JSON responses containing defect classes, severity scores, bounding boxes, and GPS metadata — without training or maintaining ML infrastructure from scratch.",
    ],
    href: "/ai-detection-api",
    ctaLabel: "LEARN MORE",
  },
  {
    key: "veritasgraph",
    label: "veritasgraph rag",
    heading: "Verify every inspection answer with VeritasGraph RAG",
    paragraphs: [
      "VeritasGraph is SpaceCapture's open-source GraphRAG grounding layer that links site captures, 360° scans, and your uploaded SOP manuals or ISO standards into a structured, queryable knowledge graph.",
      "Every AI answer includes page-level citations and a traceable reasoning path back to the original photo or document — plus our Silence Protocol that flags missing references instead of guessing.",
    ],
    href: "/trust/hallucination-free",
    ctaLabel: "LEARN MORE",
  },
  {
    key: "tuning-voice",
    label: "ai tuning & voice",
    heading: "Customize detections with AI Tuning Station & Voice-to-Tag",
    paragraphs: [
      "Adapt SpaceCapture's vision pipeline to project-specific assets and defect taxonomies using AI Tuning Station — adjust bounding boxes, refine class labels, and save corrections directly in the browser without writing ML code.",
      "Pair visual capture with hands-free Voice-to-Tag dictation in noisy field environments so inspectors log defects, severity, and trade assignments in seconds.",
    ],
    href: "/lab/ai-tuning",
    ctaLabel: "LEARN MORE",
  },
];

interface CaseStudy {
  id: string;
  sector: string;
  client: string;
  title: string;
  summary: string;
  metric: string;
  image: string;
  imageAlt: string;
  href: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "vertex-builders",
    sector: "COMMERCIAL CONSTRUCTION",
    client: "Vertex Builders",
    title: "AI and Computer Vision for Zero-Rework Site Inspections",
    summary:
      "Vertex Builders deployed SpaceCapture across active commercial jobsites to automate daily photo inspections, identify structural and safety defects early, and cut rework by 40% while saving 12 hours per week per project manager.",
    metric: "40% less site rework · 12 hrs/wk saved per PM",
    image: "/images/construction.webp",
    imageAlt: "Construction site monitored with SpaceCapture AI defect detection",
    href: "/blog/reduce-rework-ai-case-study",
  },
  {
    id: "offshore-energy",
    sector: "OFFSHORE ENERGY",
    client: "Offshore Asset Ops",
    title: "From Reactive Logs to Predictive Alerts with Offline Edge AI",
    summary:
      "Operating in zero-connectivity offshore environments, field technicians used SpaceCapture's on-device Edge AI to analyze equipment anomalies in real time — turning silent mechanical warnings into immediate HQ alerts.",
    metric: "100% offline inference · Instant anomaly escalation",
    image: "/images/oilgas.webp",
    imageAlt: "Offshore industrial facility inspected with SpaceCapture Offline Edge AI",
    href: "/resources/case-study-reactive-to-predictive",
  },
  {
    id: "bridge-audits",
    sector: "CIVIL INFRASTRUCTURE",
    client: "Structural Engineering",
    title: "Automated Crack Detection and Audit Reporting on Bridges",
    summary:
      "Inspection engineers replaced manual photo sorting with SpaceCapture's high-resolution visual capture and human-reviewed AI findings to map structural cracks, spalling, and corrosion into standardized PDF deliverables.",
    metric: "Sub-20ms edge tagging · Audit-ready PDF heatmaps",
    image: "/images/utilities.webp",
    imageAlt: "Bridge and utility infrastructure audited with SpaceCapture computer vision",
    href: "/crack-detection-on-bridges",
  },
];

const VALUE_PROPS = [
  {
    icon: Code2,
    title: "Open API and developer workflows",
    description:
      "SpaceCapture pairs no-code mobile capture with an open RESTful AI Detection API, returning clean JSON bounding boxes, severity scores, and timestamps for Procore, Autodesk, or custom internal systems.",
  },
  {
    icon: WifiOff,
    title: "Edge-first offline inference",
    description:
      "Quantized YOLOv8-Nano and MobileNetV3 models run directly on iOS and Android NPUs at 30+ FPS — delivering sub-20ms defect detection in basements, tunnels, and offshore sites with zero internet.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph grounded reasoning",
    description:
      "Powered by open-source GraphRAG, every AI insight links back to the exact captured image or SOP manual page with confidence scoring and a strict Silence Protocol when evidence is absent.",
  },
  {
    icon: Layers,
    title: "Multi-modal field intelligence",
    description:
      "Unify smartphone photos, 360° reality captures, LiDAR scans, and Voice-to-Tag field notes inside one structured inspection timeline — turning raw site media into queryable operational entities.",
  },
  {
    icon: SlidersHorizontal,
    title: "Ease of use and visual tuning",
    description:
      "Build conditional workflows in Visual Form Builder, export branded PDF inspection reports with defect heatmaps, and fine-tune custom classes in AI Tuning Station with zero ML boilerplate.",
  },
  {
    icon: Building2,
    title: "Proven across critical industries",
    description:
      "Field-tested across commercial construction, oil & gas, telecom towers, HVAC, solar arrays, bridges, and facility management teams managing thousands of daily inspections worldwide.",
  },
];

const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "United Arab Emirates",
  "Saudi Arabia",
  "Kuwait",
  "Singapore",
  "Malaysia",
  "Australia",
  "Germany",
  "India",
  "Other",
];

export default function ArtificialIntelligenceClient() {
  const [activeTab, setActiveTab] = useState<IntegrationTabKey>("detection-api");
  const [caseIndex, setCaseIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Lead-capture brief form state
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    country: "",
    optInBriefs: true,
    optInUpdates: true,
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    INTEGRATION_TABS.find((t) => t.key === activeTab) || INTEGRATION_TABS[0];
  const currentStudy = CASE_STUDIES[caseIndex];

  const handlePrevStudy = () => {
    setCaseIndex((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  };

  const handleNextStudy = () => {
    setCaseIndex((prev) => (prev + 1) % CASE_STUDIES.length);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (
      !formState.firstName.trim() ||
      !formState.lastName.trim() ||
      !formState.email.trim() ||
      !formState.company.trim() ||
      !formState.phoneNumber.trim()
    ) {
      setFormError("Please complete all required fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formState.email)) {
      setFormError("Please enter a valid business email address.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitDemoRequest({
        firstName: formState.firstName.trim(),
        lastName: formState.lastName.trim(),
        email: formState.email.trim(),
        company: formState.company.trim(),
        phoneNumber: formState.phoneNumber.trim(),
        projectDetails: [
          "AI Architecture Brief & Materials Request",
          formState.country ? `Country: ${formState.country}` : null,
          formState.optInBriefs ? "Opt-in: AI Briefs" : null,
          formState.optInUpdates ? "Opt-in: Product Updates" : null,
        ]
          .filter(Boolean)
          .join(" | "),
        formType: "SpaceCaptureAI",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("ai_feature_materials_form");
      } else {
        setFormError(
          result.error || "Unable to submit right now. Please try again."
        );
      }
    } catch {
      setFormError("Unable to submit right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="w-full bg-white text-slate-800 overflow-x-hidden pt-[var(--navbar-height)]">
      {/* 1. AI FEATURE SUB-NAVIGATION GRID (2x2) */}
      <section
        aria-label="AI Feature Navigation"
        className="bg-white border-b border-slate-200"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            {/* Tile 1: Active */}
            <a
              href="#ecosystem"
              className="flex items-center gap-4 px-6 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-b border-slate-200 md:border-r transition-colors"
            >
              <span className="w-10 h-10 rounded-lg bg-white text-indigo-600 flex items-center justify-center font-extrabold text-lg tracking-tight shrink-0 shadow-xs">
                Ai
              </span>
              <span className="text-[17px] font-semibold tracking-tight">
                SpaceCapture and AI
              </span>
            </a>

            {/* Tile 2 */}
            <Link
              href="/technology/computer-vision"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-colors">
                <Cpu className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                edge computer vision
              </span>
            </Link>

            {/* Tile 3 */}
            <Link
              href="/trust/hallucination-free"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b md:border-b-0 md:border-r border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-colors">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                hallucination-free GraphRAG
              </span>
            </Link>

            {/* Tile 4 */}
            <Link
              href="/ai-detection-api"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-colors">
                <Code2 className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                AI detection API
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FULL-WIDTH BRAND GRADIENT HERO / ECOSYSTEM OVERVIEW BANNER */}
      <section
        id="ecosystem"
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-20"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold leading-tight tracking-tight mb-5 max-w-4xl">
            Field-ready computer vision &amp; verifiable AI ecosystem
          </h1>

          <p className="text-base md:text-[17px] text-blue-50 leading-relaxed max-w-4xl mb-12">
            SpaceCapture combines on-device Edge Vision, structured site capture,
            and VeritasGraph grounding for practical field intelligence. As a
            result, inspection teams and engineering leaders can apply AI across
            real-world operations, including:
          </p>

          {/* 3-Column Numbered Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            <div>
              <div className="text-4xl md:text-5xl font-extralight tracking-tight text-blue-100 mb-4">
                01
              </div>
              <div className="w-14 h-[1px] bg-white/60 mb-5" />
              <h2 className="text-xl font-semibold leading-snug mb-3">
                <Link
                  href="/ai-defect-detection"
                  className="hover:underline underline-offset-4"
                >
                  detect field defects at the edge
                </Link>
              </h2>
              <p className="text-sm md:text-[15px] text-blue-50/90 leading-relaxed">
                run quantized vision models offline on mobile devices to flag
                structural cracks, corrosion, and PPE hazards instantly.
              </p>
            </div>

            <div>
              <div className="text-4xl md:text-5xl font-extralight tracking-tight text-blue-100 mb-4">
                02
              </div>
              <div className="w-14 h-[1px] bg-white/60 mb-5" />
              <h2 className="text-xl font-semibold leading-snug mb-3">
                <Link
                  href="/how-it-works"
                  className="hover:underline underline-offset-4"
                >
                  ground AI answers in VeritasGraph
                </Link>
              </h2>
              <p className="text-sm md:text-[15px] text-blue-50/90 leading-relaxed">
                connect site photos, 360° scans, and SOP manuals into a
                knowledge graph with page-level source citations.
              </p>
            </div>

            <div>
              <div className="text-4xl md:text-5xl font-extralight tracking-tight text-blue-100 mb-4">
                03
              </div>
              <div className="w-14 h-[1px] bg-white/60 mb-5" />
              <h2 className="text-xl font-semibold leading-snug mb-3">
                <Link
                  href="/ai-detection-api"
                  className="hover:underline underline-offset-4"
                >
                  embed models via API &amp; tuning
                </Link>
              </h2>
              <p className="text-sm md:text-[15px] text-blue-50/90 leading-relaxed">
                tune custom defect labels in AI Tuning Station and push
                structured JSON detections into enterprise workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION ICON GRID — "Why use SpaceCapture with AI?" */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-14 tracking-tight">
            Why use{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SpaceCapture
            </span>{" "}
            with AI?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-11">
            {VALUE_PROPS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    <strong className="font-semibold text-slate-900">
                      {item.title}
                    </strong>{" "}
                    — {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. TABBED SHOWCASE — "AI Field Integrations & Engines" */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            AI Field Integrations &amp; Engines
          </h2>

          {/* Tab Selector Row */}
          <div
            role="tablist"
            aria-label="SpaceCapture AI integrations"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {INTEGRATION_TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-6 py-3 rounded-t-xl text-sm sm:text-base transition-colors cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-xs"
                      : "bg-transparent text-indigo-600 font-medium hover:bg-indigo-50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Soft Brand Gradient Tab Panel */}
        <div className="bg-gradient-to-br from-blue-50/80 via-indigo-50/70 to-purple-50/80 border-t border-b border-indigo-100">
          <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 py-12 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-7">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-5">
                  {currentTab.heading}
                </h3>
                <div className="space-y-4 text-[15px] leading-relaxed text-slate-600 mb-8">
                  {currentTab.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <Link
                  href={currentTab.href}
                  onClick={() =>
                    trackCtaClicked(currentTab.ctaLabel, currentTab.href)
                  }
                  className="inline-flex items-center justify-center px-8 py-2.5 rounded-full border-2 border-indigo-600 text-indigo-600 text-xs font-bold tracking-wider uppercase hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  {currentTab.ctaLabel}
                </Link>
              </div>

              {/* Right Subtle Schematic Illustration */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <TabSchematicIllustration tabKey={currentTab.key} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CASE STUDIES CAROUSEL — "Field AI Case Studies" */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            Field AI Case Studies
          </h2>

          <div className="relative bg-slate-50 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            {/* Left Image Column */}
            <div className="md:col-span-5 relative min-h-[260px] md:min-h-[340px] bg-slate-900">
              <Image
                src={currentStudy.image}
                alt={currentStudy.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-indigo-950/40 to-slate-900/40" />

              {/* Client / Sector Badge */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center text-white">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-indigo-300 mb-2">
                  {currentStudy.sector}
                </span>
                <div className="text-2xl md:text-3xl font-bold tracking-tight">
                  {currentStudy.client}
                </div>
              </div>

              {/* Prev Arrow */}
              <button
                type="button"
                onClick={handlePrevStudy}
                aria-label="Previous case study"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/35 hover:bg-indigo-600 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* Right Text Column */}
            <div className="md:col-span-7 relative p-8 sm:p-10 md:p-12 md:pr-14 flex flex-col justify-center">
              <Link href={currentStudy.href} className="group">
                <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug mb-4">
                  {currentStudy.title}
                </h3>
              </Link>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-4">
                {currentStudy.summary}
              </p>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600/80 mb-6">
                {currentStudy.metric}
              </p>
              <div>
                <Link
                  href={currentStudy.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-purple-600 transition-colors"
                >
                  READ MORE <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Next Arrow */}
              <button
                type="button"
                onClick={handleNextStudy}
                aria-label="Next case study"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full hover:bg-indigo-50 text-indigo-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-5">
            {CASE_STUDIES.map((study, idx) => (
              <button
                key={study.id}
                type="button"
                aria-label={`View case study ${idx + 1}: ${study.client}`}
                onClick={() => setCaseIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === caseIndex
                    ? "w-6 bg-indigo-600"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. ASYMMETRIC SPLIT VIDEO SPOTLIGHT — "Video: SpaceCapture AI in Action" */}
      <section className="relative py-12 md:py-16 bg-white">
        <div className="relative">
          {/* Left Gradient Block (extends to left edge on desktop) */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[56%] bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900" />

          <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
              {/* Left Copy */}
              <div className="lg:col-span-5 rounded-2xl lg:rounded-none bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 lg:bg-none text-white p-8 sm:p-10 lg:py-16 lg:pl-0 lg:pr-8">
                <h2 className="text-3xl md:text-[38px] font-bold leading-tight mb-5">
                  Video: SpaceCapture AI in Action
                </h2>
                <p className="text-[15px] md:text-base text-slate-200 leading-relaxed mb-6">
                  See how SpaceCapture turns raw jobsite photos into structured
                  defect findings, severity grades, and assignable punch-list
                  tasks in seconds — with real-time Edge Vision and VeritasGraph
                  traceability.
                </p>
                <Link
                  href="/videos"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 hover:text-white underline underline-offset-4"
                >
                  Explore full video gallery <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Right Overlapping Video Card */}
              <div className="lg:col-span-7 py-2 lg:py-8">
                <div className="relative aspect-video w-full rounded-2xl bg-slate-900 shadow-2xl overflow-hidden border border-slate-200/60">
                  {isVideoPlaying ? (
                    <iframe
                      src="https://www.youtube.com/embed/zrLV-rVlh5w?autoplay=1"
                      title="AI-Powered Defect Detection: From Site Photo to Task in Seconds | SpaceCapture"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  ) : (
                    <>
                      <Image
                        src="/images/detection-poster.webp"
                        alt="SpaceCapture AI Defect Detection demo video preview"
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-slate-950/35 flex flex-col items-center justify-center p-6 text-center">
                        <button
                          type="button"
                          onClick={() => setIsVideoPlaying(true)}
                          aria-label="Play SpaceCapture AI demo video"
                          className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white bg-slate-900/50 hover:bg-indigo-600 hover:border-indigo-500 text-white flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
                        >
                          <Play className="w-7 h-7 md:w-8 md:h-8 fill-white ml-1" />
                        </button>
                        <span className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/95">
                          From Site Photo to Task in Seconds
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 2-COLUMN CONTENT + GATED LEAD-CAPTURE FORM */}
      <section
        id="ai-brief"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Copy & Deliverables List */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                AI &amp; Field Inspection Architecture Brief and Materials
              </h2>

              <div className="space-y-4 text-[15px] text-slate-600 leading-relaxed mb-8">
                <p>
                  Practical AI in construction and industrial inspections
                  requires more than generic chat prompts. Teams need edge-fast
                  computer vision that works offline, paired with grounded
                  reasoning that links every finding back to verified captures
                  and engineering standards.
                </p>
                <p>
                  Download our technical resource kit to explore how
                  SpaceCapture integrates Edge Vision, VeritasGraph citations,
                  and REST APIs into real-world field operations.
                </p>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-4">
                Fill out the form and receive:
              </h3>

              <ul className="space-y-3 text-[15px] text-slate-600">
                {[
                  "SpaceCapture Edge AI & VeritasGraph Technical White Paper",
                  "Walkthrough recording: From Site Photo to Task in Seconds",
                  "Construction & Offshore Energy ROI Case Study Pack",
                  "Hallucination-Free Inspection Compliance Checklist (ISO 9001)",
                  "AI Detection API Quickstart & Sample JSON Schemas",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Gated Form */}
            <div className="lg:col-span-6">
              <div className="max-w-md mx-auto lg:ml-auto lg:mr-0 bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-9">
                <h3 className="text-xl font-bold text-slate-900 text-center mb-7">
                  Fill out the form to receive the AI brief and materials:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Your AI materials are ready
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our team has logged your
                      request and you can explore the technical resources
                      directly below:
                    </p>
                    <div className="space-y-2.5 text-left">
                      <Link
                        href="/technology/computer-vision"
                        className="flex items-center justify-between px-4 py-2.5 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
                      >
                        <span>Edge Computer Vision Architecture</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/how-it-works"
                        className="flex items-center justify-between px-4 py-2.5 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
                      >
                        <span>VeritasGraph Grounding Pipeline</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/resources/iso-9001-guide"
                        className="flex items-center justify-between px-4 py-2.5 bg-white rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:border-indigo-500 hover:text-indigo-600 transition-colors"
                      >
                        <span>ISO 9001 Compliance Guide</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First name *"
                        value={formState.firstName}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            firstName: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                        required
                      />
                    </div>

                    <div>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last name *"
                        value={formState.lastName}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            lastName: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                        required
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        name="email"
                        placeholder="Business email *"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                        required
                      />
                    </div>

                    <div>
                      <input
                        type="text"
                        name="company"
                        placeholder="Company *"
                        value={formState.company}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            company: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                        required
                      />
                    </div>

                    <div>
                      <input
                        type="tel"
                        name="phoneNumber"
                        placeholder="Phone number *"
                        value={formState.phoneNumber}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            phoneNumber: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                        required
                      />
                    </div>

                    <div>
                      <select
                        name="country"
                        aria-label="Country"
                        value={formState.country}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            country: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-700 outline-none transition-colors bg-transparent"
                      >
                        <option value="">Country</option>
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-3 pt-2">
                      <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600">
                        <input
                          type="checkbox"
                          checked={formState.optInBriefs}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              optInBriefs: e.target.checked,
                            }))
                          }
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                            formState.optInBriefs
                              ? "bg-indigo-600 border-indigo-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {formState.optInBriefs && (
                            <Check className="w-3 h-3 stroke-[3]" />
                          )}
                        </span>
                        <span>
                          Insightful technical briefs about Field AI &amp;
                          Computer Vision
                        </span>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600">
                        <input
                          type="checkbox"
                          checked={formState.optInUpdates}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              optInUpdates: e.target.checked,
                            }))
                          }
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                            formState.optInUpdates
                              ? "bg-indigo-600 border-indigo-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {formState.optInUpdates && (
                            <Check className="w-3 h-3 stroke-[3]" />
                          )}
                        </span>
                        <span>
                          Upcoming online demos and SpaceCapture product updates
                        </span>
                      </label>
                    </div>

                    {formError && (
                      <p className="text-xs text-red-600 font-medium text-center">
                        {formError}
                      </p>
                    )}

                    <div className="pt-3 text-center">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-10 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          "Download"
                        )}
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-400 text-center">
                      By continuing, you agree to our{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-indigo-600 hover:underline"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function TabSchematicIllustration({ tabKey }: { tabKey: IntegrationTabKey }) {
  if (tabKey === "detection-api") {
    return (
      <div
        aria-hidden="true"
        className="w-full max-w-[380px] select-none rounded-2xl border border-indigo-200/80 bg-white/85 p-6 text-indigo-600 shadow-sm"
      >
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600">
            <Code2 className="w-4 h-4" /> REST / JSON Pipeline
          </span>
          <span className="text-[11px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
            200 OK · 18ms
          </span>
        </div>
        <div className="space-y-2.5 font-mono text-xs text-slate-700 bg-slate-50 border border-indigo-100 rounded-xl p-4">
          <div className="text-indigo-600 font-semibold">
            POST /v1/vision/detect
          </div>
          <div className="text-slate-400">{`{`}</div>
          <div className="pl-4">{`"defect": "structural_crack",`}</div>
          <div className="pl-4">{`"severity": "high",`}</div>
          <div className="pl-4">{`"confidence": 0.985,`}</div>
          <div className="pl-4">{`"box": [120, 50, 200, 150]`}</div>
          <div className="text-slate-400">{`}`}</div>
        </div>
      </div>
    );
  }

  if (tabKey === "veritasgraph") {
    return (
      <div
        aria-hidden="true"
        className="w-full max-w-[380px] select-none rounded-2xl border border-indigo-200/80 bg-white/85 p-6 text-indigo-600 shadow-sm"
      >
        <div className="flex items-center justify-between mb-5">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600">
            <Database className="w-4 h-4" /> VeritasGraph Grounding
          </span>
          <span className="text-[11px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
            Cited · 0 Hallucinations
          </span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-indigo-100">
            <ScanSearch className="w-5 h-5 text-indigo-600 shrink-0" />
            <div className="text-xs text-slate-700">
              <div className="font-semibold">Site Capture #IMG-409</div>
              <div className="text-slate-500">Linked to Zone B · Deck Beam</div>
            </div>
          </div>
          <div className="h-4 border-l-2 border-dashed border-indigo-300 ml-5" />
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-indigo-100">
            <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0" />
            <div className="text-xs text-slate-700">
              <div className="font-semibold">SOP Manual · Page 42</div>
              <div className="text-slate-500">
                Verified tolerance threshold &amp; citation
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-[380px] select-none rounded-2xl border border-indigo-200/80 bg-white/85 p-6 text-indigo-600 shadow-sm"
    >
      <div className="flex items-center justify-between mb-5">
        <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-600">
          <BrainCircuit className="w-4 h-4" /> Tuning &amp; Voice-to-Tag
        </span>
        <span className="text-[11px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
          Custom Taxonomy
        </span>
      </div>
      <div className="space-y-3">
        <div className="relative h-24 rounded-xl bg-slate-50 border border-indigo-100 p-3 flex items-center justify-center">
          <div className="border-2 border-indigo-600 bg-indigo-600/10 px-3 py-1.5 rounded text-xs font-mono text-indigo-700">
            [0.92] Custom_Weld_Seam
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-indigo-100">
          <Mic className="w-5 h-5 text-indigo-600 shrink-0" />
          <div className="text-xs text-slate-700">
            &ldquo;Flag hairline spalling on Pier 3, assign to Structural.&rdquo;
          </div>
        </div>
      </div>
    </div>
  );
}
