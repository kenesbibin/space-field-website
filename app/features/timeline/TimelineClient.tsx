"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Clock,
  Smartphone,
  WifiOff,
  Cpu,
  Code2,
  GitBranch,
  Box,
  Layers,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

type StageCategory =
  | "All Stages"
  | "Foundation & Mobile"
  | "Edge AI & Vision"
  | "VeritasGraph & Trust"
  | "Ecosystem & 3D Twins";

interface TimelineMilestone {
  step: string;
  phase: string;
  category: Exclude<StageCategory, "All Stages">;
  title: string;
  summary: string;
  highlights: string[];
  links: { label: string; href: string }[];
  icon: React.ComponentType<{ className?: string }>;
}

const MILESTONES: TimelineMilestone[] = [
  {
    step: "01",
    phase: "Stage 01 · Foundation",
    category: "Foundation & Mobile",
    title: "Mobile-First Field Capture & Visual Form Builder",
    summary:
      "SpaceCapture began by replacing paper inspection binders and scattered photo folders with a unified Web and Android/iOS mobile command center.",
    highlights: [
      "No-code Visual Form Builder with conditional inspection logic",
      "Instant digital signatures & automated PDF report exports",
      "Engagement Flows turning failed checks into assigned tasks",
    ],
    links: [
      { label: "Core Platform", href: "/core-functions" },
      { label: "Visual Form Builder", href: "/visual-form-builder" },
    ],
    icon: Smartphone,
  },
  {
    step: "02",
    phase: "Stage 02 · Resilience",
    category: "Foundation & Mobile",
    title: "Offline-First Sync & Role-Based Access Control",
    summary:
      "Real jobsites—basements, tunnels, offshore rigs, and underground mines—lack reliable connectivity. SpaceCapture introduced local-first capture queuing and granular RBAC.",
    highlights: [
      "Capture unlimited photos, forms & annotations offline",
      "Automatic background sync & conflict resolution",
      "Role-based permissions for GCs, subs & external auditors",
    ],
    links: [
      { label: "Offline Field App", href: "/offline-field-inspection-app" },
      { label: "Access Control", href: "/access-control" },
    ],
    icon: WifiOff,
  },
  {
    step: "03",
    phase: "Stage 03 · Edge Intelligence",
    category: "Edge AI & Vision",
    title: "Inside the Eye: Quantized Edge Computer Vision",
    summary:
      "Rather than waiting on cloud round-trips, SpaceCapture deployed quantized YOLOv8-Nano and MobileNetV3 models directly onto device NPUs for real-time defect detection.",
    highlights: [
      "30+ FPS on-device inference at ~18ms latency",
      "Automated crack, corrosion, PPE & fastener detection",
      "AI Tuning Station & hands-free Voice-to-Tag dictation",
    ],
    links: [
      { label: "Computer Vision Deep Dive", href: "/technology/computer-vision" },
      { label: "AI Tuning Station", href: "/lab/ai-tuning" },
    ],
    icon: Cpu,
  },
  {
    step: "04",
    phase: "Stage 04 · Developer Platform",
    category: "Edge AI & Vision",
    title: "AI Detection REST API & Flexible Hosting",
    summary:
      "Opened SpaceCapture's construction-trained vision models to engineering and IT teams via standard REST endpoints, webhooks, and private deployment options.",
    highlights: [
      "Structured JSON payloads with bounding boxes & severity",
      "Integrations with Procore, Autodesk & enterprise ERPs",
      "Cloud, single-tenant VPC, and on-premise hosting",
    ],
    links: [
      { label: "AI Detection API", href: "/ai-detection-api" },
      { label: "Flexible Hosting", href: "/hosting" },
    ],
    icon: Code2,
  },
  {
    step: "05",
    phase: "Stage 05 · Verifiable AI",
    category: "VeritasGraph & Trust",
    title: "VeritasGraph Grounding & Hallucination-Free Citations",
    summary:
      "Integrated open-source VeritasGraph GraphRAG so every AI answer connects site captures and uploaded SOP manuals into a verifiable knowledge graph with page-level citations.",
    highlights: [
      "Capture → Knowledge Graph → Attributed Answer pipeline",
      "Silence Protocol: flags missing references instead of guessing",
      "On-device GDPR Privacy Scrubbing for faces & plates",
    ],
    links: [
      { label: "How SpaceCapture Works", href: "/how-it-works" },
      { label: "Hallucination-Free AI", href: "/trust/hallucination-free" },
    ],
    icon: GitBranch,
  },
  {
    step: "06",
    phase: "Stage 06 · Digital Twins & Ecosystem",
    category: "Ecosystem & 3D Twins",
    title: "OpenUSD 3D Digital Twins, Global Markets & Academia",
    summary:
      "Expanded SpaceCapture into photorealistic 3D digital twin workflows with OpenUSD/Omniverse connectivity, dedicated industry hubs, and university research programs.",
    highlights: [
      "OpenUSD & NVIDIA Omniverse 3D twin synchronization",
      "Industry hubs across Construction, Mining, Defense & Logistics",
      "SpaceCapture for Academia & Help Documentation Portal",
    ],
    links: [
      { label: "Omniverse Integration", href: "/features/omniverse-integration" },
      { label: "Explore All Markets", href: "/markets" },
    ],
    icon: Box,
  },
];

const CATEGORIES: StageCategory[] = [
  "All Stages",
  "Foundation & Mobile",
  "Edge AI & Vision",
  "VeritasGraph & Trust",
  "Ecosystem & 3D Twins",
];

export default function TimelineClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<StageCategory>("All Stages");

  const visibleMilestones = useMemo(() => {
    if (selectedCategory === "All Stages") return MILESTONES;
    return MILESTONES.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="w-full bg-white text-slate-800 overflow-x-hidden pt-[var(--navbar-height)]">
      {/* 1. 2x2 FEATURE SUB-NAVIGATION GRID */}
      <section
        aria-label="Feature Navigation"
        className="bg-white border-b border-slate-200"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <Link
              href="/features/artificial-intelligence"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b border-slate-200 md:border-r transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center font-extrabold text-sm shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                Ai
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                SpaceCapture and AI
              </span>
            </Link>

            <Link
              href="/features/omniverse-integration"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Box className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                Omniverse &amp; 3D Digital Twin
              </span>
            </Link>

            <a
              href="#timeline"
              className="flex items-center gap-4 px-6 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-b md:border-b-0 md:border-r border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg bg-white text-indigo-600 flex items-center justify-center shrink-0 shadow-xs">
                <Clock className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-semibold tracking-tight">
                Platform Timeline
              </span>
            </a>

            <Link
              href="/how-it-works"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Layers className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                How SpaceCapture Works
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-22">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-5">
            <Sparkles className="w-4 h-4" /> Platform Evolution
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto mb-5">
            The SpaceCapture Platform Timeline
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mx-auto mb-9">
            Explore how SpaceCapture evolved from mobile-first inspection forms
            into an offline Edge Computer Vision, VeritasGraph GraphRAG, and
            OpenUSD 3D digital twin ecosystem.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-white text-indigo-700 shadow-md"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TIMELINE */}
      <section id="timeline" className="bg-slate-50 py-16 md:py-24">
        <div className="container mx-auto max-w-[1000px] px-4 sm:px-6">
          <div className="relative">
            {/* Vertical Line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-500 to-purple-600"
            />

            <div className="space-y-10">
              {visibleMilestones.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.step}
                    className="relative md:pl-24"
                  >
                    {/* Timeline Node */}
                    <div className="hidden md:flex absolute left-0 top-6 w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white items-center justify-center shadow-lg shadow-indigo-500/25 border-4 border-slate-50">
                      <Icon className="w-7 h-7" />
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-9 shadow-xs hover:border-indigo-300 hover:shadow-xl transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                          {item.phase}
                        </span>
                        <span className="text-xs font-semibold text-purple-600">
                          {item.category}
                        </span>
                      </div>

                      <h2 className="text-2xl font-extrabold text-slate-900 mb-3">
                        {item.title}
                      </h2>

                      <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                        {item.summary}
                      </p>

                      <ul className="space-y-2.5 mb-6 bg-slate-50 rounded-xl p-5 border border-slate-100">
                        {item.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-3">
                        {item.links.map((lnk) => (
                          <Link
                            key={lnk.href}
                            href={lnk.href}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-indigo-200 bg-indigo-50/50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                          >
                            {lnk.label} <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <section className="bg-white py-14 md:py-20 border-t border-slate-200">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                Experience the latest generation of SpaceCapture
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Explore our full AI ecosystem or schedule a live walkthrough with
                our engineering team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all"
              >
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/features/artificial-intelligence"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-600 hover:border-indigo-400 text-white text-sm font-semibold transition-colors"
              >
                Explore SpaceCapture AI
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
