"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Truck,
  PackageCheck,
  Warehouse,
  ShieldAlert,
  GitBranch,
  Layers,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Code2,
  ScanSearch,
  Globe,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type SupplyTabKey = "warehouse" | "materials" | "digital-twin";

interface SupplyTab {
  key: SupplyTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  metrics: { label: string; value: string }[];
  href: string;
  ctaLabel: string;
}

const SUPPLY_TABS: SupplyTab[] = [
  {
    key: "warehouse",
    label: "warehouse & yard audits",
    heading: "Standardize warehouse, dock, and yard safety inspections",
    paragraphs: [
      "Equip warehouse supervisors and yard inspectors with offline-first mobile checklists for pallet rack integrity, forklift lanes, fire exits, and loading dock compliance.",
      "High-severity hazards flagged by Edge Computer Vision automatically trigger Engagement Flows, assigning corrective work orders with geo-tagged photo proof.",
    ],
    badge: "WAREHOUSE QA/QC",
    metrics: [
      { label: "Offline Edge Inference", value: "30+ FPS" },
      { label: "Audit Trail", value: "Timestamped + GPS" },
      { label: "Report Export", value: "Instant PDF" },
    ],
    href: "/industries/logistics",
    ctaLabel: "EXPLORE LOGISTICS",
  },
  {
    key: "materials",
    label: "material & fleet qa",
    heading: "Verify incoming materials, shipments, and fleet condition",
    paragraphs: [
      "Eliminate vendor disputes and jobsite delays by capturing timestamped visual proof of material deliveries, packaging damage, and pre-trip fleet safety checks.",
      "Every delivery inspection links to your purchase order and SOP standards via VeritasGraph, giving procurement teams an auditable record of supplier quality.",
    ],
    badge: "DELIVERY & FLEET",
    metrics: [
      { label: "Dispute Resolution", value: "Cited Photo Proof" },
      { label: "Sync Mode", value: "Offline → Cloud" },
      { label: "Sign-Off", value: "Digital Signature" },
    ],
    href: "/blog/optimizing-material-usage",
    ctaLabel: "READ MATERIAL GUIDE",
  },
  {
    key: "digital-twin",
    label: "supply chain twins",
    heading: "Connect field verification data to 3D twins & ERP control towers",
    paragraphs: [
      "Stream structured JSON defect detections, shipment condition statuses, and site readiness alerts via our RESTful API into WMS, ERP, or OpenUSD 3D facility twins.",
      "Move beyond static spreadsheets to live operational visibility across distribution centers, regional hubs, and active construction supply lines.",
    ],
    badge: "CONTROL TOWER SYNC",
    metrics: [
      { label: "API Latency", value: "~18ms Edge" },
      { label: "3D Visualization", value: "OpenUSD Ready" },
      { label: "Integrations", value: "REST & Webhooks" },
    ],
    href: "/features/omniverse-integration",
    ctaLabel: "EXPLORE 3D TWINS",
  },
];

const CAPABILITIES = [
  {
    icon: Warehouse,
    title: "Warehouse & Distribution Audits",
    description:
      "Run scheduled rack safety, dock condition, and ISO 9001 facility inspections across regional warehouses using custom Visual Form Builder templates.",
  },
  {
    icon: PackageCheck,
    title: "Material & Delivery Verification",
    description:
      "Capture geo-tagged arrival photos, AI damage grading, and digital sign-offs for high-value equipment and construction materials.",
  },
  {
    icon: Truck,
    title: "Fleet & Yard Readiness",
    description:
      "Standardize daily pre-trip vehicle checks and yard safety walks on iOS and Android — even inside dead zones with zero cellular coverage.",
  },
  {
    icon: ShieldAlert,
    title: "Early Risk & Defect Escalation",
    description:
      "Detect damaged packaging, corrosion, missing safety gear, and structural wear automatically before bottlenecks cascade downstream.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph Vendor Traceability",
    description:
      "Ground supplier quality claims and audit answers in primary field captures and SOP manuals with page-level citations.",
  },
  {
    icon: Layers,
    title: "ERP, API & 3D Digital Twin Sync",
    description:
      "Push structured JSON inspection payloads into ERP/WMS dashboards or synchronize spatial pins with OpenUSD 3D facility twins.",
  },
];

const RELATED_RESOURCES = [
  {
    icon: Truck,
    tag: "INDUSTRY SOLUTION",
    title: "Logistics & Fleet Management Software",
    description:
      "Explore real-time fleet tracking, digital proof of delivery (POD), and mobile inspection workflows.",
    href: "/industries/logistics",
  },
  {
    icon: ScanSearch,
    tag: "MATERIAL OPTIMIZATION",
    title: "Optimizing Material Usage & Reducing Site Waste",
    description:
      "Learn how visual tracking and automated QA checks prevent material loss and rework across supply lines.",
    href: "/blog/optimizing-material-usage",
  },
  {
    icon: Code2,
    tag: "DEVELOPER & API",
    title: "AI Detection REST API for Operations",
    description:
      "Integrate SpaceCapture's vision endpoints into your warehouse management or logistics control tower.",
    href: "/ai-detection-api",
  },
];

export default function SupplyChainsClient() {
  const [activeTab, setActiveTab] = useState<SupplyTabKey>("warehouse");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    focusArea: "Warehouse & Distribution Audits",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    SUPPLY_TABS.find((t) => t.key === activeTab) || SUPPLY_TABS[0];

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
        projectDetails: `Supply Chains Demo Inquiry | Focus: ${formState.focusArea}`,
        formType: "SpaceCaptureSupplyChains",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("supply_chains_demo_form");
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
            <Globe className="w-4 h-4" /> Supply Chains &amp; Field Logistics
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            End-to-End Visual Verification &amp; AI Intelligence for Supply
            Chains
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Verify warehouse safety, incoming material quality, fleet
            readiness, and multi-site operations in real time — powered by
            offline Edge Computer Vision, VeritasGraph citations, and OpenUSD
            digital twins.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#supply-chain-demo"
              onClick={() =>
                trackCtaClicked("Request Supply Chain Demo", "#supply-chain-demo")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Supply Chain Demo <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/markets"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore All Markets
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
                Resilient Supply Networks
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Replace blind spots between suppliers, warehouses, and jobsites
              with structured, AI-verified field evidence.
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

      {/* 3. INTERACTIVE SUPPLY CHAIN WORKFLOWS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Supply Chain Workflows in Action
          </h2>

          <div
            role="tablist"
            aria-label="Supply chain workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {SUPPLY_TABS.map((tab) => {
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
                    <span className="text-[11px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                      SpaceCapture
                    </span>
                  </div>
                  <div className="space-y-3">
                    {currentTab.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-indigo-100"
                      >
                        <span className="text-xs font-medium text-slate-500">
                          {m.label}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {m.value}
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

      {/* 4. RELATED RESOURCES */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            Related Supply Chain &amp; Logistics Guides
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RELATED_RESOURCES.map((res) => {
              const Icon = res.icon;
              return (
                <Link
                  key={res.title}
                  href={res.href}
                  className="group bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {res.tag}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3 group-hover:text-indigo-600 transition-colors">
                      {res.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {res.description}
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

      {/* 5. DEMO INQUIRY FORM */}
      <section
        id="supply-chain-demo"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Deploy Field AI Across Your Supply Chain Operations
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Schedule a tailored walkthrough with our solutions team to see
                how SpaceCapture standardizes warehouse audits, fleet checks, and
                material verification across distributed sites.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Custom warehouse & delivery inspection templates",
                  "Offline mobile capture for yards, docks, and transit",
                  "REST API & webhook integration with your ERP/WMS",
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
                  Request a supply chain demo:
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
                      Thank you, {formState.firstName}. Our team will contact
                      you at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/industries/logistics"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore Logistics Features{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Primary Focus
                      </label>
                      <select
                        value={formState.focusArea}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            focusArea: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="Warehouse & Distribution Audits">
                          Warehouse &amp; Distribution Audits
                        </option>
                        <option value="Material & Shipment Verification">
                          Material &amp; Shipment Verification
                        </option>
                        <option value="Fleet & Yard Safety Checks">
                          Fleet &amp; Yard Safety Checks
                        </option>
                        <option value="ERP / 3D Digital Twin Integration">
                          ERP / 3D Digital Twin Integration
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
