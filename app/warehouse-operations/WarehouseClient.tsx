"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Warehouse,
  PackageCheck,
  Wrench,
  ShieldAlert,
  WifiOff,
  Layers,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Truck,
  Box,
  Cpu,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type WarehouseTabKey = "racks" | "conveyors" | "docks";

interface WarehouseTab {
  key: WarehouseTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  checks: string[];
  href: string;
  ctaLabel: string;
}

const WAREHOUSE_TABS: WarehouseTab[] = [
  {
    key: "racks",
    label: "racks & storage audits",
    heading: "Automate pallet-rack safety & AS/RS structural inspections",
    paragraphs: [
      "Replace paper rack-inspection clipboards with mobile workflows that guide inspectors aisle by aisle. Capture upright damage, missing anchor bolts, beam deflection, and load-placard compliance in seconds.",
      "SpaceCapture's Edge AI grades defect severity on-device and routes critical structural findings straight to maintenance teams with VeritasGraph-grounded SOP references.",
    ],
    badge: "RACK INTEGRITY",
    checks: [
      "Upright impact & baseplate anchor verification",
      "Beam deflection & locking-pin checks",
      "Instant severity-graded PDF audit reports",
    ],
    href: "/ai-defect-detection",
    ctaLabel: "EXPLORE AI DEFECT DETECTION",
  },
  {
    key: "conveyors",
    label: "conveyors & mhe",
    heading: "Keep conveyors, forklifts, AGVs, and sorters running safely",
    paragraphs: [
      "Standardize daily pre-shift equipment checks and preventive maintenance logs across belt conveyors, transfer stations, forklifts, and autonomous mobile robots.",
      "Attach photo or Voice-to-Tag observations to specific asset IDs and trigger Engagement Flows whenever wear, guards, or safety sensors fail inspection.",
    ],
    badge: "MHE MAINTENANCE",
    checks: [
      "Conveyor belt, guard & photo-eye inspection forms",
      "Forklift & AGV daily pre-shift safety sign-offs",
      "Automated work-order routing on failed items",
    ],
    href: "/engagement-flows",
    ctaLabel: "EXPLORE WORKFLOW AUTOMATION",
  },
  {
    key: "docks",
    label: "dock & staging qa",
    heading: "Verify inbound dock doors, staging lanes, and outbound loads",
    paragraphs: [
      "Eliminate blind spots at loading bays by capturing timestamped, geo-tagged photo proof of incoming shipments, trailer seals, dock levelers, and pallet condition.",
      "Synchronize dock-door readiness and staged inventory exceptions directly with your WMS/ERP or 3D warehouse digital twin via REST APIs.",
    ],
    badge: "DOCK & DISPATCH",
    checks: [
      "Inbound damage & packaging photo evidence",
      "Dock leveler, lock & wheel-chock safety checks",
      "JSON webhook sync to WMS & 3D twins",
    ],
    href: "/supply-chains",
    ctaLabel: "EXPLORE SUPPLY CHAINS",
  },
];

const CAPABILITIES = [
  {
    icon: Warehouse,
    title: "Rack & Storage Integrity Audits",
    description:
      "Spot bent uprights, damaged bracing, and missing safety clips across high-bay racking with guided mobile checklists and Edge AI.",
  },
  {
    icon: Wrench,
    title: "Conveyor, AGV & MHE Maintenance",
    description:
      "Digitize daily forklift, crane, and conveyor inspections with photo evidence, severity grading, and instant repair escalation.",
  },
  {
    icon: PackageCheck,
    title: "Inbound Dock & Order-Picking QA",
    description:
      "Capture timestamped arrival condition, slotting verification, and outbound load sign-offs directly at the bay door.",
  },
  {
    icon: ShieldAlert,
    title: "Aisle, PPE & Fire-Exit Safety",
    description:
      "Flag blocked egress lanes, pedestrian-forklift zone risks, and PPE compliance gaps before safety incidents occur.",
  },
  {
    icon: WifiOff,
    title: "Offline-First in Steel Facilities",
    description:
      "Run quantized computer vision locally on iOS and Android devices inside RF-shielded high-bay warehouses without Wi-Fi drops.",
  },
  {
    icon: Layers,
    title: "3D Warehouse Digital Twin Sync",
    description:
      "Stream spatial defect pins, audit statuses, and point-cloud captures into OpenUSD & Omniverse 3D warehouse layouts.",
  },
];

const RELATED_PAGES = [
  {
    icon: Truck,
    tag: "SUPPLY NETWORKS",
    title: "Supply Chains & Field Logistics",
    description:
      "Connect warehouse audits with fleet readiness, material verification, and multi-site supply chain control towers.",
    href: "/supply-chains",
  },
  {
    icon: Box,
    tag: "3D VISUALIZATION",
    title: "Omniverse & 3D Digital Twin Integration",
    description:
      "Visualize warehouse inspections and LiDAR point clouds inside photorealistic OpenUSD 3D environments.",
    href: "/features/omniverse-integration",
  },
  {
    icon: Cpu,
    tag: "COMPUTER VISION",
    title: "Inside the Eye: Offline Edge AI",
    description:
      "See how SpaceCapture executes quantized defect detection at 30+ FPS directly on mobile hardware.",
    href: "/technology/computer-vision",
  },
];

export default function WarehouseClient() {
  const [activeTab, setActiveTab] = useState<WarehouseTabKey>("racks");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    facilityCount: "1-5 Warehouses",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    WAREHOUSE_TABS.find((t) => t.key === activeTab) || WAREHOUSE_TABS[0];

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
        projectDetails: `Warehouse Operations Demo Inquiry | Facilities: ${formState.facilityCount}`,
        formType: "SpaceCaptureWarehouse",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("warehouse_operations_demo_form");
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
            <Warehouse className="w-4 h-4" /> Warehouse Operations
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            AI Warehouse Inspections, Rack Audits &amp; Intralogistics QA
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Keep distribution centers, fulfillment hubs, and material-handling
            fleets safe and audit-ready with offline Edge AI defect detection,
            automated rack &amp; conveyor checklists, and 3D digital twin sync.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#warehouse-demo"
              onClick={() =>
                trackCtaClicked("Request Warehouse Demo", "#warehouse-demo")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Warehouse Demo <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/supply-chains"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore Supply Chains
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
                High-Throughput Warehouses
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Standardize inspections across racking, conveyors, AGVs, and
              loading bays without slowing down fulfillment.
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

      {/* 3. INTERACTIVE WAREHOUSE WORKFLOWS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Warehouse Inspection Modules
          </h2>

          <div
            role="tablist"
            aria-label="Warehouse inspection modules"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {WAREHOUSE_TABS.map((tab) => {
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
                      Checklist
                    </span>
                  </div>
                  <div className="space-y-3">
                    {currentTab.checks.map((chk) => (
                      <div
                        key={chk}
                        className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-indigo-100"
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                        <span className="text-xs sm:text-sm font-medium text-slate-700">
                          {chk}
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
            Connected Logistics &amp; Digital Twin Solutions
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
                    Explore Solution <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WAREHOUSE DEMO FORM */}
      <section
        id="warehouse-demo"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Modernize Your Warehouse Inspections with SpaceCapture
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                See how SpaceCapture helps warehouse operations teams catch
                rack damage early, keep MHE compliant, and eliminate paper
                binders across every fulfillment center.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Ready-to-use pallet rack, conveyor & dock checklists",
                  "Offline mobile app built for steel-clad facilities",
                  "Automated PDF audit reports & WMS/ERP webhooks",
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
                  Request a warehouse operations demo:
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
                      Thank you, {formState.firstName}. Our operations team will
                      reach out to{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/supply-chains"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore Supply Chains <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Facility Footprint
                      </label>
                      <select
                        value={formState.facilityCount}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            facilityCount: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="1-5 Warehouses">1 – 5 Warehouses</option>
                        <option value="6-20 Warehouses">6 – 20 Warehouses</option>
                        <option value="20+ Distribution Centers">
                          20+ Distribution Centers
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
