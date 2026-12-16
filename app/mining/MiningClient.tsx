"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mountain,
  Truck,
  Wrench,
  WifiOff,
  ShieldAlert,
  GitBranch,
  Layers,
  ArrowRight,
  CheckCircle2,
  Loader2,
  TrendingUp,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type MiningTabKey = "open-pit" | "underground" | "processing";

interface MiningTab {
  key: MiningTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  items: string[];
  href: string;
  ctaLabel: string;
}

const MINING_TABS: MiningTab[] = [
  {
    key: "open-pit",
    label: "open-pit & haulage",
    heading: "Keep haul fleets, pit roads, and benches safe and productive",
    paragraphs: [
      "Standardize daily pre-shift inspections across haul trucks, excavators, and wheel loaders alongside bench-wall and haul-road safety audits.",
      "Capture geo-tagged photo evidence of tire wear, structural cracks, berm heights, and weigh-station bottlenecks — automatically routing high-severity findings to maintenance dispatch.",
    ],
    badge: "OPEN-PIT OPS",
    items: [
      "Haul truck, shovel & LHD pre-shift checklists",
      "Haul-road berm, drainage & slope-crack logs",
      "Automatic severity escalation to fleet maintenance",
    ],
    href: "/industries/logistics",
    ctaLabel: "EXPLORE FLEET WORKFLOWS",
  },
  {
    key: "underground",
    label: "underground operations",
    heading: "Run full AI defect detection deep underground with zero internet",
    paragraphs: [
      "Underground headings, declines, and stopes have zero cellular coverage. SpaceCapture executes quantized Edge Computer Vision locally on mobile NPUs at 30+ FPS.",
      "Inspectors log roof-bolting integrity, shotcrete cracks, ventilation ducting, and refuge-chamber readiness offline, syncing encrypted records automatically upon surfacing.",
    ],
    badge: "ZERO-CONNECTIVITY AI",
    items: [
      "100% offline Edge AI inference (~18ms latency)",
      "Roof-bolting, shotcrete & ground-support logs",
      "Hands-free Voice-to-Tag in low-light headings",
    ],
    href: "/lab/offline-sync",
    ctaLabel: "EXPLORE OFFLINE SYNC",
  },
  {
    key: "processing",
    label: "conveyors & processing",
    heading: "Prevent unplanned downtime across crushers, conveyors, and mills",
    paragraphs: [
      "Detect belt tears, idler wear, structural corrosion, and chute blockages early during routine plant walks using Visual Form Builder and Edge AI.",
      "Link every inspection finding to OEM maintenance manuals via VeritasGraph so reliability engineers receive cited, actionable repair tickets.",
    ],
    badge: "PLANT RELIABILITY",
    items: [
      "Conveyor, crusher & ROM-pad inspection forms",
      "Tailings dam & environmental compliance trails",
      "VeritasGraph OEM manual page-level citations",
    ],
    href: "/resources/case-study-reactive-to-predictive",
    ctaLabel: "READ PREDICTIVE CASE STUDY",
  },
];

const CAPABILITIES = [
  {
    icon: WifiOff,
    title: "True Offline Edge AI Underground",
    description:
      "Execute quantized computer vision models directly on ruggedized tablets in deep underground mines and remote pits with zero connectivity.",
  },
  {
    icon: Truck,
    title: "Haul Fleet & Heavy Equipment QA",
    description:
      "Digitize pre-shift checks for haul trucks, shovels, drills, and LHDs with photo evidence and instant defect escalation.",
  },
  {
    icon: Wrench,
    title: "Conveyor, Crusher & Mill Maintenance",
    description:
      "Catch belt damage, structural corrosion, and mechanical wear early to maximize plant uptime and equipment availability (OEE).",
  },
  {
    icon: ShieldAlert,
    title: "Ground Control & Slope Safety",
    description:
      "Document roof bolting, shotcrete cracking, pit-wall stability, and blast-zone readiness with timestamped, geo-tagged proof.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph Compliance Citations",
    description:
      "Ground tailings dam, environmental, and MSHA/ISO audit reports in primary site captures and engineering manuals.",
  },
  {
    icon: Layers,
    title: "3D Mine Twin & ERP Integration",
    description:
      "Stream structured JSON defect detections and inspection statuses into maintenance ERPs and OpenUSD 3D digital twins.",
  },
];

const RELATED_PAGES = [
  {
    icon: TrendingUp,
    tag: "CASE STUDY",
    title: "From Reactive Logs to Predictive Alerts",
    description:
      "See how offline Edge AI catches mechanical anomalies in zero-connectivity industrial environments before failure.",
    href: "/resources/case-study-reactive-to-predictive",
  },
  {
    icon: WifiOff,
    tag: "OFFLINE LAB",
    title: "Offline-First Field Sync Architecture",
    description:
      "Explore how SpaceCapture queues high-resolution captures and AI detections locally until connectivity returns.",
    href: "/lab/offline-sync",
  },
  {
    icon: Layers,
    tag: "3D DIGITAL TWINS",
    title: "Omniverse & OpenUSD Integration",
    description:
      "Connect site captures, LiDAR point clouds, and defect pins with photorealistic 3D operational twins.",
    href: "/features/omniverse-integration",
  },
];

export default function MiningClient() {
  const [activeTab, setActiveTab] = useState<MiningTabKey>("open-pit");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    operationType: "Open-Pit Mining & Haulage",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    MINING_TABS.find((t) => t.key === activeTab) || MINING_TABS[0];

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
        projectDetails: `Mining Operations Demo Inquiry | Operation Type: ${formState.operationType}`,
        formType: "SpaceCaptureMining",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("mining_demo_form");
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
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-22">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-6">
            <Mountain className="w-4 h-4" /> Mining, Metals &amp; Quarries
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            Offline Edge AI &amp; Field Inspection Software for Mining
            Operations
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Standardize open-pit haul fleet checks, underground ground-support
            inspections, conveyor &amp; crusher maintenance, and tailings audits
            with zero-connectivity Edge Computer Vision and VeritasGraph.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#mining-demo"
              onClick={() =>
                trackCtaClicked("Request Mining Demo", "#mining-demo")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Mining Demo <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/lab/offline-sync"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore Offline AI Sync
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES GRID (2x3) */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Engineered for{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Surface &amp; Underground Mines
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Keep haul fleets moving, processing plants reliable, and safety
              audits verifiable in the harshest field environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-11">
            {CAPABILITIES.map((item) => {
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

      {/* 3. INTERACTIVE MINING WORKFLOWS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Mining Inspection Workflows
          </h2>

          <div
            role="tablist"
            aria-label="Mining inspection workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {MINING_TABS.map((tab) => {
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
                    <Mountain className="w-4 h-4 text-indigo-600" />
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

      {/* 4. RELATED SOLUTIONS */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            Related Heavy Industry &amp; Offline AI Resources
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RELATED_PAGES.map((item) => {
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
                    Explore Resource <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MINING DEMO INQUIRY FORM */}
      <section
        id="mining-demo"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Deploy Offline Field AI Across Your Mining Sites
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Schedule a walkthrough with our industrial engineering team to
                see how SpaceCapture improves fleet uptime, underground safety
                compliance, and processing plant reliability.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Zero-connectivity mobile capture & Edge AI inference",
                  "Custom haul-fleet, conveyor & ground-support checklists",
                  "Private VPC or on-premise hosting for mining enterprises",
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
                  Request a mining operations demo:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Demo request received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our industrial team will
                      contact you at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/lab/offline-sync"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore Offline Sync Lab <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Operation Type
                      </label>
                      <select
                        value={formState.operationType}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            operationType: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="Open-Pit Mining & Haulage">
                          Open-Pit Mining &amp; Haulage
                        </option>
                        <option value="Underground Mining Operations">
                          Underground Mining Operations
                        </option>
                        <option value="Conveyors & Processing Plants">
                          Conveyors &amp; Processing Plants
                        </option>
                        <option value="Tailings & Environmental Compliance">
                          Tailings &amp; Environmental Compliance
                        </option>
                      </select>
                    </div>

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
                      placeholder="Mining Company / Contractor *"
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
                          "Request Demo"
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
