"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Database,
  Building2,
  MapPin,
  Box,
  Code2,
  GitBranch,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

type CapabilityTabKey = "enterprise" | "data-api" | "spatial-3d";

interface CapabilityTab {
  key: CapabilityTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  items: string[];
  href: string;
  ctaLabel: string;
}

const CAPABILITY_TABS: CapabilityTab[] = [
  {
    key: "enterprise",
    label: "enterprise & erp",
    heading: "Embed field intelligence directly into ERP, PM, and BI systems",
    paragraphs: [
      "Connect SpaceCapture observations, daily reports, and punch-list items directly to Procore, Autodesk, enterprise ERPs, and BI dashboards without manual CSV re-entry.",
      "Every synced record preserves geo-tags, timestamps, severity grades, and VeritasGraph source citations so office and executive teams act on verified field evidence.",
    ],
    badge: "ENTERPRISE ECOSYSTEM",
    items: [
      "Procore & Autodesk observation/punch-list sync",
      "ERP, CRM & maintenance work-order webhooks",
      "Structured exports (JSON, PDF heatmaps, CSV)",
    ],
    href: "/business-processes",
    ctaLabel: "EXPLORE BUSINESS PROCESSES",
  },
  {
    key: "data-api",
    label: "rest api & databases",
    heading: "Programmatic access via RESTful APIs, webhooks, and SQL/Graph stores",
    paragraphs: [
      "Use the SpaceCapture AI Detection REST API to send site photos or video frames and receive structured JSON bounding boxes, defect classes, and confidence scores.",
      "Ingest historical inspection logs into internal data warehouses or query your site knowledge graph with GraphQL and VeritasGraph endpoints.",
    ],
    badge: "DEVELOPER & DATA API",
    items: [
      "RESTful AI Detection API with JSON responses",
      "Event-driven webhooks on form or defect triggers",
      "Single-tenant & on-premise database isolation",
    ],
    href: "/ai-detection-api",
    ctaLabel: "VIEW AI DETECTION API",
  },
  {
    key: "spatial-3d",
    label: "gis, bim & openusd",
    heading: "Bridge GPS coordinates, BIM models, and OpenUSD 3D digital twins",
    paragraphs: [
      "Every mobile capture automatically records GPS latitude/longitude and spatial metadata, enabling fleet, utility, and infrastructure teams to map defects across real-world geographies.",
      "Align 360° reality captures and LiDAR point clouds with architectural BIM models and stream defect pins into NVIDIA Omniverse OpenUSD viewports.",
    ],
    badge: "SPATIAL & 3D TWINS",
    items: [
      "Automatic GPS & site-zone coordinate tagging",
      "BIM vs. reality deviation & CAD viewer tools",
      "OpenUSD & NVIDIA Omniverse 3D twin sync",
    ],
    href: "/features/omniverse-integration",
    ctaLabel: "EXPLORE 3D DIGITAL TWINS",
  },
];

const INTEGRATION_PILLARS = [
  {
    icon: Building2,
    title: "Enterprise Systems (ERP, CRM & PM)",
    description:
      "Push inspection findings, approvals, and daily reports into Procore, Autodesk, and internal enterprise workflows automatically.",
  },
  {
    icon: Database,
    title: "Structured Databases & File Exports",
    description:
      "Export clean JSON payloads, CSV/Excel summaries, and branded PDF reports with defect heatmaps for downstream BI analytics.",
  },
  {
    icon: Code2,
    title: "RESTful APIs & Event Webhooks",
    description:
      "Integrate SpaceCapture's vision models and form triggers into custom web apps using standard REST endpoints and webhooks.",
  },
  {
    icon: MapPin,
    title: "GIS & Real-World Coordinate Tagging",
    description:
      "Capture exact GPS coordinates on every site photo for corridor, utility, telecom tower, and fleet inspections.",
  },
  {
    icon: Box,
    title: "CAD, BIM & OpenUSD 3D Visualization",
    description:
      "Connect field captures and LiDAR point clouds with CAD viewers, BIM comparisons, and NVIDIA Omniverse 3D digital twins.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph & AI Agent Pipelines",
    description:
      "Ground autonomous AI agents in your own SOPs and inspection records with page-level citations and zero hallucinations.",
  },
];

export default function IntegrationCapabilitiesSection() {
  const [activeTab, setActiveTab] = useState<CapabilityTabKey>("enterprise");
  const currentTab =
    CAPABILITY_TABS.find((t) => t.key === activeTab) || CAPABILITY_TABS[0];

  return (
    <>
      {/* 6-Pillar Integration Capabilities Grid */}
      <section className="bg-white py-16 md:py-24 border-t border-slate-200">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Enterprise{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Integration Capabilities
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Connect SpaceCapture across your databases, enterprise software,
              GIS coordinates, and 3D digital twin stack.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-11">
            {INTEGRATION_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
                    <Icon className="w-6 h-6" />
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

      {/* Interactive Integration Architecture Tabs */}
      <section className="bg-white pt-4 pb-16">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Connect Your Data, Systems &amp; 3D Environments
          </h2>

          <div
            role="tablist"
            aria-label="Integration architecture layers"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {CAPABILITY_TABS.map((tab) => {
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

        <div className="bg-gradient-to-br from-blue-50/80 via-indigo-50/70 to-purple-50/80 border-t border-b border-indigo-100">
          <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 py-12 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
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
                  className="inline-flex items-center justify-center px-8 py-2.5 rounded-full border-2 border-indigo-600 text-indigo-600 text-xs font-bold tracking-wider uppercase hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  {currentTab.ctaLabel}
                </Link>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-indigo-200/80 bg-white/90 p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {currentTab.badge}
                    </span>
                    <ArrowRight className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div className="space-y-3">
                    {currentTab.items.map((itm) => (
                      <div
                        key={itm}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-indigo-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-slate-700">
                          {itm}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
