"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Server,
  WifiOff,
  Wrench,
  GitBranch,
  Lock,
  Truck,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type DefenseTabKey = "mro" | "airgapped" | "logistics";

interface DefenseTab {
  key: DefenseTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  items: string[];
  href: string;
  ctaLabel: string;
}

const DEFENSE_TABS: DefenseTab[] = [
  {
    key: "mro",
    label: "mro & turnaround",
    heading: "Accelerate aircraft, vehicle, and depot MRO inspections",
    paragraphs: [
      "Replace paper inspection cards with guided mobile checklists built for multi-step turnaround workflows — from structural corrosion and fastener checks to pre-flight and depot overhaul sign-offs.",
      "Every finding is geo-tagged, severity-graded by Edge Computer Vision, and linked to your uploaded technical orders via VeritasGraph so maintenance leads resolve bottlenecks faster.",
    ],
    badge: "MRO READINESS",
    items: [
      "Surface crack, corrosion & fastener defect detection",
      "Technical order & SOP page-level citations",
      "Tamper-evident digital sign-offs & PDF audit logs",
    ],
    href: "/trust/hallucination-free",
    ctaLabel: "EXPLORE VERITASGRAPH",
  },
  {
    key: "airgapped",
    label: "air-gapped edge ops",
    heading: "Deploy inside sovereign, air-gapped, or private VPC environments",
    paragraphs: [
      "Defense and aerospace programs cannot send sensitive imagery or maintenance manuals to public AI endpoints. SpaceCapture deploys completely on-premise or in isolated single-tenant clouds.",
      "Field teams run quantized vision models directly on device NPUs with zero internet dependency, syncing encrypted records only when connected to authorized internal networks.",
    ],
    badge: "SOVEREIGN HOSTING",
    items: [
      "100% offline mobile inference (~18ms latency)",
      "Zero public model training on your documents",
      "Private VPC & on-premise server deployment",
    ],
    href: "/hosting",
    ctaLabel: "VIEW HOSTING ARCHITECTURE",
  },
  {
    key: "logistics",
    label: "base & logistics qa",
    heading: "Verify depot inventory, staging yards, and base infrastructure",
    paragraphs: [
      "Standardize condition audits across forward operating bases, ammunition/supply depots, runways, and tactical vehicle staging areas.",
      "Track spare-part arrival condition, facility structural integrity, and safety compliance with REST APIs and OpenUSD 3D digital twin integration.",
    ],
    badge: "DEPOT & BASE OPS",
    items: [
      "Supply depot, rack & container integrity checks",
      "Runway, hangar & utility infrastructure audits",
      "REST API & OpenUSD 3D digital twin sync",
    ],
    href: "/supply-chains",
    ctaLabel: "EXPLORE SUPPLY CHAINS",
  },
];

const CAPABILITIES = [
  {
    icon: Wrench,
    title: "Maintenance, Repair & Overhaul (MRO)",
    description:
      "Streamline multi-phase equipment, airframe, and fleet turnaround inspections with visual defect logs and automated task routing.",
  },
  {
    icon: WifiOff,
    title: "Disconnected & Contested Edge AI",
    description:
      "Execute quantized YOLOv8-Nano and MobileNetV3 vision models directly on ruggedized mobile hardware with zero cloud round-trips.",
  },
  {
    icon: Server,
    title: "Air-Gapped & On-Premise Hosting",
    description:
      "Run SpaceCapture inside sovereign, air-gapped, or private VPC infrastructure with single-tenant data isolation.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph Spec & Manual Citations",
    description:
      "Ground AI answers in your own technical manuals and engineering tolerances with page-level citations and a strict Silence Protocol.",
  },
  {
    icon: Truck,
    title: "Depot & Tactical Logistics QA",
    description:
      "Verify spare-part shipments, container seals, and warehouse rack safety across global defense supply chains.",
  },
  {
    icon: Lock,
    title: "Granular RBAC & Privacy Scrubbing",
    description:
      "Enforce role-based access control, audit trails, and on-device face/badge blurring across sensitive installations.",
  },
];

const RELATED_PAGES = [
  {
    icon: Server,
    tag: "DEPLOYMENT",
    title: "Flexible Cloud & On-Premise Hosting",
    description:
      "Review our sovereign, private-VPC, and on-premise deployment architectures for regulated operations.",
    href: "/hosting",
  },
  {
    icon: ShieldCheck,
    tag: "SECURITY & PRIVACY",
    title: "Security & Data Protection",
    description:
      "Explore SpaceCapture's encryption, single-tenant isolation, and compliance documentation.",
    href: "/security",
  },
  {
    icon: GitBranch,
    tag: "VERIFIABLE AI",
    title: "Hallucination-Free AI Citations",
    description:
      "See how VeritasGraph eliminates guesswork by citing exact manual pages and primary field captures.",
    href: "/trust/hallucination-free",
  },
];

export default function DefenseClient() {
  const [activeTab, setActiveTab] = useState<DefenseTabKey>("mro");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organization: "",
    phoneNumber: "",
    missionArea: "MRO & Fleet Readiness",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    DEFENSE_TABS.find((t) => t.key === activeTab) || DEFENSE_TABS[0];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (
      !formState.firstName.trim() ||
      !formState.lastName.trim() ||
      !formState.email.trim() ||
      !formState.organization.trim() ||
      !formState.phoneNumber.trim()
    ) {
      setFormError("Please complete all required fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formState.email)) {
      setFormError("Please enter a valid official or business email address.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitDemoRequest({
        firstName: formState.firstName.trim(),
        lastName: formState.lastName.trim(),
        email: formState.email.trim(),
        company: formState.organization.trim(),
        phoneNumber: formState.phoneNumber.trim(),
        projectDetails: `Defense & Aerospace Briefing Request | Mission Area: ${formState.missionArea}`,
        formType: "SpaceCaptureDefense",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("defense_briefing_form");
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
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-blue-900 text-white py-16 md:py-22">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-200 mb-6">
            <Shield className="w-4 h-4" /> Defense, Aerospace &amp; Critical Ops
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            Air-Gapped Edge AI &amp; Field Inspection Software for Defense
            Readiness
          </h1>

          <p className="text-base md:text-lg text-slate-200 leading-relaxed max-w-3xl mb-10">
            Accelerate MRO turnaround, depot &amp; base infrastructure audits,
            and contested-logistics verification with offline-first Edge
            Computer Vision, sovereign on-premise hosting, and VeritasGraph
            manual citations.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#defense-inquiry"
              onClick={() =>
                trackCtaClicked("Request Defense Briefing", "#defense-inquiry")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all"
            >
              Request Technical Briefing <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/hosting"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/40 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore On-Premise Hosting
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES GRID (2x3) */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Built for{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Mission-Critical Environments
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Secure, verifiable field intelligence engineered for disconnected
              sites, strict data sovereignty, and high-tempo MRO operations.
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

      {/* 3. INTERACTIVE MISSION TABS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Defense &amp; Aerospace Workflows
          </h2>

          <div
            role="tablist"
            aria-label="Defense and aerospace workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {DEFENSE_TABS.map((tab) => {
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
                    <Shield className="w-4 h-4 text-indigo-600" />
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

      {/* 4. RELATED SECURITY & ARCHITECTURE PAGES */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            Security, Hosting &amp; Verifiable AI Architecture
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
                    Explore Architecture <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DEFENSE BRIEFING FORM */}
      <section
        id="defense-inquiry"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Schedule a Defense &amp; Aerospace Architecture Briefing
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Speak with our engineering team about air-gapped Edge AI,
                on-premise deployment, MRO inspection templates, and
                VeritasGraph manual citations.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Sovereign & on-premise deployment walkthrough",
                  "Offline Edge Computer Vision benchmark review",
                  "Single-tenant VeritasGraph technical-order grounding",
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
                  Request a defense technical briefing:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Briefing request received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our team will follow up
                      at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/security"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Review Security Documentation{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Mission Area
                      </label>
                      <select
                        value={formState.missionArea}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            missionArea: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="MRO & Fleet Readiness">
                          MRO &amp; Fleet Readiness
                        </option>
                        <option value="Air-Gapped / On-Premise Deployment">
                          Air-Gapped / On-Premise Deployment
                        </option>
                        <option value="Depot & Base Infrastructure Audits">
                          Depot &amp; Base Infrastructure Audits
                        </option>
                        <option value="Civil Defense & Emergency Logistics">
                          Civil Defense &amp; Emergency Logistics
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
                      placeholder="Official / Business email *"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Organization / Command / Contractor *"
                      value={formState.organization}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          organization: e.target.value,
                        }))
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
                          "Request Briefing"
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
