"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  Cpu,
  Layers,
  Eye,
  RefreshCw,
  Glasses,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ScanSearch,
  Building2,
  Sparkles,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type WorkflowTabKey = "live-sync" | "openusd" | "vr-review";

interface WorkflowTab {
  key: WorkflowTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  steps: string[];
  href: string;
  ctaLabel: string;
}

const WORKFLOW_TABS: WorkflowTab[] = [
  {
    key: "live-sync",
    label: "live field-to-twin sync",
    heading: "Stream site inspections & AI defect tags into your 3D twin",
    paragraphs: [
      "As field teams capture photos, 360° walkthroughs, and LiDAR scans on mobile devices, SpaceCapture's Edge AI grades defect severity and pins each finding to its spatial coordinates.",
      "Using our OpenUSD connector and webhook pipeline, defect markers, punch-list statuses, and progress updates synchronize directly into your NVIDIA Omniverse scene for live operational visibility.",
    ],
    badge: "REAL-TIME STREAMING",
    steps: [
      "Capture geo-tagged site media & LiDAR on iOS/Android",
      "Edge AI detects cracks, corrosion & safety gaps",
      "Sync JSON & spatial pins to OpenUSD viewport",
    ],
    href: "/lab/point-cloud",
    ctaLabel: "EXPLORE POINT CLOUD LAB",
  },
  {
    key: "openusd",
    label: "openusd & bim overlay",
    heading: "Compare as-built reality captures against design models in OpenUSD",
    paragraphs: [
      "Bridge photogrammetry meshes and point clouds with architectural and MEP BIM geometry inside a unified OpenUSD scene graph.",
      "Toggle variant sets for construction phases, inspect material finishes with ray-traced lighting, and spot as-built deviations before costly rework occurs.",
    ],
    badge: "OPENUSD WORKFLOW",
    steps: [
      "Align 360° reality capture with BIM coordinates",
      "Render ray-traced materials & structural overlays",
      "Flag deviations directly into SpaceCapture tasks",
    ],
    href: "/bim-construction-software",
    ctaLabel: "EXPLORE BIM INTEGRATION",
  },
  {
    key: "vr-review",
    label: "vr stakeholder review",
    heading: "Walk through remote jobsites in immersive Virtual Reality",
    paragraphs: [
      "Enable project owners, structural engineers, and safety directors to step inside a photorealistic 3D digital twin without traveling to the physical jobsite.",
      "Review AI-flagged anomalies in first-person VR, inspect VeritasGraph-cited SOP thresholds, and sign off on remediation tasks collaboratively.",
    ],
    badge: "IMMERSIVE WALKTHROUGHS",
    steps: [
      "Load synchronized site twin in Omniverse VR",
      "Inspect high-severity defects at 1:1 scale",
      "Approve corrective actions with full audit trail",
    ],
    href: "/lab/photogrammetry",
    ctaLabel: "EXPLORE PHOTOGRAMMETRY",
  },
];

const CAPABILITIES = [
  {
    icon: Sparkles,
    title: "Photorealistic Ray-Traced Visuals",
    description:
      "Elevate raw site meshes and BIM layouts with physically accurate lighting, shadows, reflections, and material fidelity inside NVIDIA Omniverse.",
  },
  {
    icon: RefreshCw,
    title: "Live Field-to-Twin Synchronization",
    description:
      "Continuously stream SpaceCapture defect detections, severity grades, and punch-list status changes into your 3D scene as crews inspect.",
  },
  {
    icon: Layers,
    title: "OpenUSD Scene & Variant Flexibility",
    description:
      "Structure multi-discipline assets, phased construction states, and inspection overlays using collaborative Universal Scene Description (OpenUSD).",
  },
  {
    icon: Glasses,
    title: "VR Stakeholder & Safety Walkthroughs",
    description:
      "Review complex jobsites, offshore platforms, and MEP rooms in first-person VR to validate layouts and resolve clashes remotely.",
  },
];

const USE_CASES = [
  {
    icon: Building2,
    tag: "COMMERCIAL CONSTRUCTION",
    title: "BIM vs. Reality Deviation Reviews",
    description:
      "Overlay mobile reality captures and AI defect pins onto design models to catch framing, MEP, and slab issues before concrete pours.",
    href: "/blog/bim-reality-comparison",
  },
  {
    icon: ScanSearch,
    tag: "INFRASTRUCTURE & BRIDGES",
    title: "3D Structural Crack & Spalling Twins",
    description:
      "Map high-resolution bridge and facade defect detections onto spatial 3D models for longitudinal structural health monitoring.",
    href: "/crack-detection-on-bridges",
  },
  {
    icon: Eye,
    tag: "INDUSTRIAL & ENERGY",
    title: "Remote Offshore & Plant Walkthroughs",
    description:
      "Combine offline Edge AI inspections with photorealistic 3D facility twins so HQ engineers can inspect hazardous zones safely.",
    href: "/industries/oil-and-gas",
  },
];

export default function OmniverseClient() {
  const [activeTab, setActiveTab] = useState<WorkflowTabKey>("live-sync");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    useCase: "BIM & Construction Digital Twin",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    WORKFLOW_TABS.find((t) => t.key === activeTab) || WORKFLOW_TABS[0];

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
        projectDetails: `Omniverse / OpenUSD Integration Inquiry | Use Case: ${formState.useCase}`,
        formType: "SpaceCaptureOmniverse",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("omniverse_integration_form");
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

            <a
              href="#overview"
              className="flex items-center gap-4 px-6 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-b border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg bg-white text-indigo-600 flex items-center justify-center shrink-0 shadow-xs">
                <Box className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-semibold tracking-tight">
                Omniverse &amp; 3D Digital Twin
              </span>
            </a>

            <Link
              href="/technology/computer-vision"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b md:border-b-0 md:border-r border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Cpu className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                edge computer vision
              </span>
            </Link>

            <Link
              href="/bim-construction-software"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Layers className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                BIM &amp; reality capture
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. HERO BANNER */}
      <section
        id="overview"
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-22"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-6">
            <Box className="w-4 h-4" /> SpaceCapture × OpenUSD &amp; Omniverse
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            Photorealistic 3D Digital Twins Powered by Live Field Capture
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Connect SpaceCapture&apos;s mobile reality capture, LiDAR point
            clouds, and Edge AI defect detections with NVIDIA Omniverse and
            OpenUSD — turning live site inspections into immersive, ray-traced
            3D digital twins.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#omniverse-inquiry"
              onClick={() =>
                trackCtaClicked("Request Omniverse Demo", "#omniverse-inquiry")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Integration Walkthrough <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/lab/point-cloud"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore Point Cloud Lab
            </Link>
          </div>
        </div>
      </section>

      {/* 3. KEY CAPABILITIES (2x2 Grid) */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Why Combine SpaceCapture with{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Omniverse &amp; OpenUSD
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Bridge field-level inspection evidence with collaborative,
              physically accurate 3D visualization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {cap.title}
                    </h3>
                    <p className="text-[15px] text-slate-600 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE WORKFLOW ARCHITECTURE TABS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            How the 3D Digital Twin Pipeline Works
          </h2>

          <div
            role="tablist"
            aria-label="Omniverse integration workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {WORKFLOW_TABS.map((tab) => {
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
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {currentTab.badge}
                    </span>
                    <span className="text-[11px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                      OpenUSD
                    </span>
                  </div>
                  <div className="space-y-3">
                    {currentTab.steps.map((step, i) => (
                      <div
                        key={step}
                        className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-indigo-100"
                      >
                        <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-slate-700 font-medium">
                          {step}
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

      {/* 5. INDUSTRY USE CASES */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            Digital Twin Inspection Use Cases
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {USE_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {item.tag}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3 group-hover:text-indigo-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. INTEGRATION REQUEST FORM */}
      <section
        id="omniverse-inquiry"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Connect SpaceCapture to Your 3D Digital Twin Pipeline
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Schedule an architecture review with our computer vision and 3D
                integration engineers to explore OpenUSD exports, live webhook
                streaming, and VR inspection workflows.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "OpenUSD & point-cloud alignment architecture walkthrough",
                  "Live defect pin streaming via REST API & webhooks",
                  "Custom pilot scoped to your active BIM or facility model",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-md mx-auto lg:ml-auto lg:mr-0 bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-9">
                <h3 className="text-xl font-bold text-slate-900 text-center mb-7">
                  Request an Omniverse integration demo:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Request received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our engineering team
                      will follow up at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/integrations"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore All Integrations <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="First name *"
                      value={formState.firstName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, firstName: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Last name *"
                      value={formState.lastName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, lastName: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Business email *"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Company *"
                      value={formState.company}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, company: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Phone number *"
                      value={formState.phoneNumber}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          phoneNumber: e.target.value,
                        }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <select
                      aria-label="Primary 3D Digital Twin Use Case"
                      value={formState.useCase}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, useCase: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-700 outline-none bg-transparent"
                    >
                      <option value="BIM & Construction Digital Twin">
                        BIM &amp; Construction Digital Twin
                      </option>
                      <option value="Industrial / Plant Facility Twin">
                        Industrial / Plant Facility Twin
                      </option>
                      <option value="Infrastructure & Bridge Monitoring">
                        Infrastructure &amp; Bridge Monitoring
                      </option>
                      <option value="VR Stakeholder Walkthroughs">
                        VR Stakeholder Walkthroughs
                      </option>
                    </select>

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
                          "Request Walkthrough"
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
