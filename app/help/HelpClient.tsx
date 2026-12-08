"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Rocket,
  Layers,
  Cpu,
  Code2,
  Server,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Terminal,
  ShieldCheck,
  FileText,
} from "lucide-react";

type DocSectionId =
  | "getting-started"
  | "field-capture"
  | "ai-vision"
  | "api-reference"
  | "cloud-reports"
  | "tutorials";

interface DocTopic {
  title: string;
  summary: string;
  steps?: string[];
  codeSnippet?: string;
  href: string;
  linkLabel: string;
}

interface DocSection {
  id: DocSectionId;
  title: string;
  shortTitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  topics: DocTopic[];
}

const DOC_SECTIONS: DocSection[] = [
  {
    id: "getting-started",
    title: "1. Introduction & Setup",
    shortTitle: "Introduction & Setup",
    description:
      "Install SpaceCapture on iOS, Android, or Web, configure team permissions, and prepare your workspace for offline-first field capture.",
    icon: Rocket,
    topics: [
      {
        title: "Workspace Activation & Mobile App Setup",
        summary:
          "Download the SpaceCapture mobile client on Android or iOS, sign in with your workspace invite, and sync active project templates.",
        steps: [
          "Sign in via Web or mobile app using your SpaceCapture workspace credentials.",
          "Select your active project site and download offline inspection templates before entering low-connectivity zones.",
          "Enable camera, GPS, and microphone permissions for geo-tagged photos and Voice-to-Tag dictation.",
        ],
        href: "/app-download",
        linkLabel: "Download Mobile App",
      },
      {
        title: "Role-Based Access Control (RBAC)",
        summary:
          "Configure granular permissions for project managers, site inspectors, subcontractors, and external auditors.",
        steps: [
          "Assign roles (Admin, Field Inspector, Subcontractor, Read-Only Auditor) from Access Control.",
          "Restrict sensitive site zones and approve sign-off authority per trade.",
        ],
        href: "/access-control",
        linkLabel: "Access Control Guide",
      },
      {
        title: "Offline Sync & Conflict Resolution",
        summary:
          "Capture unlimited photos, forms, and AI detections without internet. SpaceCapture queues and syncs changes automatically when connectivity returns.",
        href: "/lab/offline-sync",
        linkLabel: "Explore Offline Sync Lab",
      },
    ],
  },
  {
    id: "field-capture",
    title: "2. Field Capture & Form Modeling",
    shortTitle: "Field Capture & Forms",
    description:
      "Design dynamic inspection checklists, automate follow-up engagement flows, and digitize legacy paper forms.",
    icon: Layers,
    topics: [
      {
        title: "Visual Form Builder",
        summary:
          "Build custom inspection templates with conditional logic, mandatory photo evidence fields, severity dropdowns, and digital signatures.",
        href: "/visual-form-builder",
        linkLabel: "Open Visual Form Builder",
      },
      {
        title: "Engagement Flows & Task Routing",
        summary:
          "Automatically convert failed checklist items or high-severity defects into assigned punch-list tasks with due dates and notifications.",
        href: "/engagement-flows",
        linkLabel: "View Engagement Flows",
      },
      {
        title: "Digitizing Paper Checklists",
        summary:
          "Convert existing PDF or paper inspection sheets into structured mobile workflows with automated validation.",
        href: "/digitize-paper-forms",
        linkLabel: "Digitize Paper Forms",
      },
      {
        title: "Hands-Free Voice-to-Tag Documentation",
        summary:
          "Dictate inspection findings on-site; SpaceCapture transcribes, extracts defect severity, and tags the corresponding trade automatically.",
        href: "/lab/voice-tag",
        linkLabel: "Try Voice-to-Tag Lab",
      },
    ],
  },
  {
    id: "ai-vision",
    title: "3. Edge AI, Computer Vision & VeritasGraph",
    shortTitle: "AI & Computer Vision",
    description:
      "Understand how SpaceCapture runs on-device defect detection, grounds answers in VeritasGraph, and prevents AI hallucinations.",
    icon: Cpu,
    topics: [
      {
        title: "Edge-First Computer Vision Architecture",
        summary:
          "Quantized YOLOv8-Nano and MobileNetV3 models execute directly on mobile NPUs at 30+ FPS with ~18ms latency and zero cloud dependency.",
        href: "/technology/computer-vision",
        linkLabel: "Computer Vision Deep Dive",
      },
      {
        title: "AI Defect Detection & Severity Grading",
        summary:
          "Automatically detect structural cracks, surface corrosion, water intrusion, missing fasteners, and PPE compliance gaps from site photos.",
        href: "/ai-defect-detection",
        linkLabel: "AI Defect Detection Docs",
      },
      {
        title: "VeritasGraph Grounding & Source Citations",
        summary:
          "Every AI answer links back to the exact field capture or uploaded SOP manual page, enforcing a strict Silence Protocol when evidence is missing.",
        href: "/trust/hallucination-free",
        linkLabel: "Hallucination-Free AI Docs",
      },
      {
        title: "AI Tuning Station",
        summary:
          "Fine-tune bounding boxes and custom defect labels directly in the browser to adapt detection models to specialized site assets.",
        href: "/lab/ai-tuning",
        linkLabel: "Open AI Tuning Station",
      },
    ],
  },
  {
    id: "api-reference",
    title: "4. Developer & API Reference",
    shortTitle: "API & Integrations",
    description:
      "Integrate SpaceCapture's vision endpoints, JSON detection payloads, and webhooks into Procore, Autodesk, or custom enterprise apps.",
    icon: Code2,
    topics: [
      {
        title: "AI Detection REST API",
        summary:
          "POST site images or video frames to receive structured JSON with defect classes, confidence scores, severity, and bounding boxes.",
        codeSnippet: `POST /v1/vision/detect
Authorization: Bearer <API_KEY>

{
  "status": "success",
  "detections": [
    {
      "type": "structural_crack",
      "severity": "high",
      "confidence": 0.985,
      "box": [120, 50, 200, 150]
    }
  ]
}`,
        href: "/ai-detection-api",
        linkLabel: "Full API Reference",
      },
      {
        title: "Enterprise Integrations",
        summary:
          "Sync observations, daily reports, and punch-list items with your existing project management, ERP, and cloud storage tools.",
        href: "/integrations",
        linkLabel: "Explore Integrations",
      },
      {
        title: "Automated Privacy Scrubbing",
        summary:
          "GDPR-compliant on-device face and license-plate blurring before site imagery is synced to shared dashboards.",
        href: "/lab/privacy",
        linkLabel: "Privacy Scrubbing Lab",
      },
    ],
  },
  {
    id: "cloud-reports",
    title: "5. Cloud, Hosting, Security & Reports",
    shortTitle: "Cloud & Reporting",
    description:
      "Deploy on cloud or on-premise infrastructure, generate branded PDF audit reports, and review ISO 9001 compliance controls.",
    icon: Server,
    topics: [
      {
        title: "Flexible Cloud & On-Premise Hosting",
        summary:
          "Choose single-tenant cloud hosting or deploy SpaceCapture inside your own private VPC or on-premise infrastructure.",
        href: "/hosting",
        linkLabel: "Hosting Options",
      },
      {
        title: "Deep Insights & Automated PDF Reports",
        summary:
          "Turn field captures into executive dashboards and client-ready PDF reports complete with defect heatmaps and timestamps.",
        href: "/reports",
        linkLabel: "Deep Insights & Reports",
      },
      {
        title: "Security, Data Protection & ISO 9001",
        summary:
          "Review encryption standards, single-tenant data isolation, and self-documenting ISO 9001 audit workflows.",
        href: "/security",
        linkLabel: "Security Documentation",
      },
    ],
  },
  {
    id: "tutorials",
    title: "6. Step-by-Step Tutorials",
    shortTitle: "Tutorials",
    description:
      "Guided walkthroughs for common field workflows, from first site capture to automated rework reduction and bridge audits.",
    icon: GraduationCap,
    topics: [
      {
        title: "Tutorial: From Site Photo to Punch-List Task in Seconds",
        summary:
          "Watch how an inspector captures a photo, triggers AI severity grading, and dispatches an actionable repair task.",
        href: "/videos",
        linkLabel: "Watch Video Tutorial",
      },
      {
        title: "Tutorial: Capture → Knowledge Graph → Cited Answer",
        summary:
          "Follow the 3-step VeritasGraph pipeline from raw mobile capture to an auditable, source-attributed answer.",
        href: "/how-it-works",
        linkLabel: "Read Pipeline Guide",
      },
      {
        title: "Tutorial: Bridge Crack Detection & Audit Reporting",
        summary:
          "Learn how civil inspection teams map structural cracks and generate standardized engineering audit PDFs.",
        href: "/crack-detection-on-bridges",
        linkLabel: "View Bridge Audit Guide",
      },
      {
        title: "SpaceCapture for Academia & Classroom Labs",
        summary:
          "Access free student accounts, educator toolkits, and university research licensing.",
        href: "/resources/spacecapture-for-academia",
        linkLabel: "Go to Academia Portal",
      },
    ],
  },
];

export default function HelpClient() {
  const [activeSectionId, setActiveSectionId] =
    useState<DocSectionId>("getting-started");
  const [query, setQuery] = useState("");

  const trimmedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    const matches: { sectionTitle: string; sectionId: DocSectionId; topic: DocTopic }[] =
      [];
    for (const section of DOC_SECTIONS) {
      for (const topic of section.topics) {
        const haystack =
          `${section.title} ${topic.title} ${topic.summary}`.toLowerCase();
        if (haystack.includes(trimmedQuery)) {
          matches.push({
            sectionTitle: section.shortTitle,
            sectionId: section.id,
            topic,
          });
        }
      }
    }
    return matches;
  }, [trimmedQuery]);

  const activeSection =
    DOC_SECTIONS.find((s) => s.id === activeSectionId) || DOC_SECTIONS[0];

  return (
    <main className="w-full bg-white text-slate-800 overflow-x-hidden pt-[var(--navbar-height)]">
      {/* 1. HERO SEARCH BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-14 md:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-5">
            <BookOpen className="w-4 h-4" /> SpaceCapture Help &amp; Documentation
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-4">
            How can we help you build and inspect?
          </h1>

          <p className="text-base md:text-lg text-blue-50/90 max-w-2xl mx-auto mb-8">
            Search setup guides, Edge AI references, VeritasGraph grounding
            docs, REST API endpoints, and step-by-step tutorials.
          </p>

          <div className="max-w-2xl mx-auto">
            <label className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-xl text-slate-800 focus-within:ring-4 focus-within:ring-indigo-300/50">
              <Search className="w-5 h-5 text-indigo-600 shrink-0" />
              <span className="sr-only">Search documentation</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search docs (e.g., offline sync, API, VeritasGraph, YOLOv8, ISO 9001)..."
                className="w-full bg-transparent text-sm sm:text-base outline-none placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </label>
          </div>
        </div>
      </section>

      {/* 2. DOCUMENTATION PORTAL LAYOUT (Sidebar + Content) */}
      <section className="bg-slate-50 py-12 md:py-16 border-b border-slate-200">
        <div className="container mx-auto max-w-[1200px] px-4 sm:px-6">
          {trimmedQuery ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">
                  Search results for &ldquo;{query}&rdquo; ({searchResults.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-sm font-semibold text-indigo-600 hover:underline cursor-pointer"
                >
                  Back to all topics
                </button>
              </div>

              {searchResults.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                  <p className="text-base font-semibold text-slate-800 mb-2">
                    No matching documentation topics found
                  </p>
                  <p className="text-sm text-slate-500">
                    Try searching for &ldquo;API&rdquo;, &ldquo;offline&rdquo;,
                    &ldquo;VeritasGraph&rdquo;, or &ldquo;forms&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {searchResults.map(({ sectionTitle, topic }) => (
                    <div
                      key={topic.title}
                      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-3">
                          {sectionTitle}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">
                          {topic.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-5">
                          {topic.summary}
                        </p>
                      </div>
                      <Link
                        href={topic.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-purple-600"
                      >
                        {topic.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sidebar Navigation */}
              <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                  <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Documentation Chapters
                  </div>
                  <nav aria-label="Documentation chapters" className="space-y-1">
                    {DOC_SECTIONS.map((section) => {
                      const Icon = section.icon;
                      const isActive = section.id === activeSectionId;
                      return (
                        <button
                          key={section.id}
                          type="button"
                          onClick={() => setActiveSectionId(section.id)}
                          className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-left text-sm font-semibold transition-all cursor-pointer ${
                            isActive
                              ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                              : "text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? "text-white" : "text-indigo-600"
                            }`}
                          />
                          <span className="truncate">{section.title}</span>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Quick Links Card */}
                <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-3">
                    Quick References
                  </div>
                  <div className="space-y-2 text-sm">
                    <Link
                      href="/faq"
                      className="flex items-center gap-2 text-slate-700 hover:text-indigo-700 font-medium"
                    >
                      <HelpCircle className="w-4 h-4 text-indigo-600" />
                      Frequently Asked Questions
                    </Link>
                    <Link
                      href="/sample-inspection-reports"
                      className="flex items-center gap-2 text-slate-700 hover:text-indigo-700 font-medium"
                    >
                      <FileText className="w-4 h-4 text-indigo-600" />
                      Sample Inspection Reports
                    </Link>
                    <Link
                      href="/security"
                      className="flex items-center gap-2 text-slate-700 hover:text-indigo-700 font-medium"
                    >
                      <ShieldCheck className="w-4 h-4 text-indigo-600" />
                      Security &amp; Compliance
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Right Main Documentation Content */}
              <div className="lg:col-span-8 space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 shadow-xs">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <activeSection.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Reference Chapter
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                    {activeSection.title}
                  </h2>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {activeSection.description}
                  </p>
                </div>

                <div className="space-y-5">
                  {activeSection.topics.map((topic) => (
                    <article
                      key={topic.title}
                      className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs hover:border-indigo-200 transition-colors"
                    >
                      <h3 className="text-xl font-bold text-slate-900 mb-2.5">
                        {topic.title}
                      </h3>
                      <p className="text-[15px] text-slate-600 leading-relaxed mb-5">
                        {topic.summary}
                      </p>

                      {topic.steps && (
                        <ul className="space-y-2.5 mb-5 bg-slate-50 rounded-xl p-4 border border-slate-100">
                          {topic.steps.map((step, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {topic.codeSnippet && (
                        <div className="mb-5 rounded-xl bg-slate-900 text-slate-100 p-4 font-mono text-xs overflow-x-auto border border-slate-800">
                          <div className="flex items-center gap-2 text-indigo-300 mb-2 text-[11px] uppercase tracking-wider">
                            <Terminal className="w-3.5 h-3.5" /> Example Request
                            &amp; Response
                          </div>
                          <pre className="leading-relaxed">{topic.codeSnippet}</pre>
                        </div>
                      )}

                      <Link
                        href={topic.href}
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-purple-600 transition-colors"
                      >
                        {topic.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. BOTTOM SUPPORT CTA */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                Need help configuring SpaceCapture for your team?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Browse our FAQ for quick answers or schedule a technical
                onboarding session with our field engineering specialists.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all"
              >
                Talk to Engineering <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-600 hover:border-indigo-400 text-white text-sm font-semibold transition-colors"
              >
                View FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
