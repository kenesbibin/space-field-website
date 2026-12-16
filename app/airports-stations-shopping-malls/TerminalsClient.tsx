"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Plane,
  Train,
  ShoppingBag,
  Flame,
  Lock,
  WifiOff,
  Layers,
  Wrench,
  ArrowRight,
  CheckCircle2,
  Loader2,
  HardHat,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type TerminalTabKey = "airports" | "stations" | "malls";

interface TerminalTab {
  key: TerminalTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  items: string[];
  href: string;
  ctaLabel: string;
}

const TERMINAL_TABS: TerminalTab[] = [
  {
    key: "airports",
    label: "airports & terminals",
    heading: "Standardize concourse, security-lane, and airside facility audits",
    paragraphs: [
      "Equip airport operations and facility teams with mobile checklists for baggage-claim belts, boarding bridges, security checkpoints, HVAC plants, and terminal egress corridors.",
      "Edge Computer Vision flags floor hazards, ceiling leaks, and lighting outages in real time while on-device Privacy Scrubbing blurs passenger faces automatically.",
    ],
    badge: "AIRPORT OPS",
    items: [
      "Concourse, gate & baggage-handling inspections",
      "Automated passenger-face privacy blurring",
      "Audit-ready PDF reports for aviation regulators",
    ],
    href: "/industries/facility-management",
    ctaLabel: "EXPLORE FACILITY OPS",
  },
  {
    key: "stations",
    label: "rail & metro stations",
    heading: "Run offline inspections across underground platforms and tunnels",
    paragraphs: [
      "Subterranean metro stations and rail concourses often lack reliable cellular coverage. SpaceCapture runs quantized Edge AI locally on mobile devices for zero-latency defect capture.",
      "Inspect escalators, elevators, platform screen doors, tactile paving, and tunnel drainage — syncing encrypted punch lists automatically once back online.",
    ],
    badge: "TRANSIT STATIONS",
    items: [
      "100% offline Edge AI in underground platforms",
      "Escalator, elevator & platform safety logs",
      "Structural crack & water-intrusion detection",
    ],
    href: "/lab/offline-sync",
    ctaLabel: "EXPLORE OFFLINE SYNC",
  },
  {
    key: "malls",
    label: "shopping malls & retail",
    heading: "Streamline tenant fit-outs, HVAC upkeep, and mall safety walks",
    paragraphs: [
      "Manage multi-floor retail portfolios with standardized tenant handover inspections, fire-egress compliance audits, and preventive HVAC/MEP maintenance checklists.",
      "Convert field findings into assigned contractor tasks in seconds and track resolution status across every wing and anchor store.",
    ],
    badge: "RETAIL & MALLS",
    items: [
      "Tenant fit-out & handover condition reports",
      "Fire-exit, sprinkler & atrium safety checklists",
      "Contractor accountability & digital sign-offs",
    ],
    href: "/fire-safety-inspection-software",
    ctaLabel: "EXPLORE FIRE & SAFETY",
  },
];

const CAPABILITIES = [
  {
    icon: Plane,
    title: "Terminal & Concourse Readiness",
    description:
      "Standardize daily inspections across check-in halls, boarding gates, baggage systems, and passenger lounges.",
  },
  {
    icon: Flame,
    title: "Evacuation & Fire-Safety Compliance",
    description:
      "Verify emergency exit signage, fire doors, extinguishers, and unobstructed egress paths with timestamped proof.",
  },
  {
    icon: Wrench,
    title: "Escalators, Elevators & HVAC Upkeep",
    description:
      "Log preventive MEP maintenance and route mechanical anomalies to technicians before peak-hour breakdowns.",
  },
  {
    icon: Lock,
    title: "GDPR Privacy Scrubbing in Crowds",
    description:
      "Automatically blur bystander faces and sensitive badges on-device when inspecting busy public concourses.",
  },
  {
    icon: WifiOff,
    title: "Offline-First in Subterranean Stations",
    description:
      "Capture photos, voice tags, and Edge AI defect grades in underground rail platforms with zero connectivity.",
  },
  {
    icon: Layers,
    title: "3D Facility Digital Twin Sync",
    description:
      "Connect spatial inspection pins and point-cloud scans with OpenUSD & Omniverse 3D terminal layouts.",
  },
];

const RELATED_PAGES = [
  {
    icon: HardHat,
    tag: "FACILITY MANAGEMENT",
    title: "Facility Management Software",
    description:
      "Manage recurring upkeep, preventive maintenance, and ISO 9001 compliance across large commercial portfolios.",
    href: "/industries/facility-management",
  },
  {
    icon: Flame,
    tag: "LIFE SAFETY",
    title: "Fire Safety Inspection Software",
    description:
      "Ensure every exit corridor, alarm panel, and suppression asset passes regulatory inspections.",
    href: "/fire-safety-inspection-software",
  },
  {
    icon: Lock,
    tag: "PRIVACY LAB",
    title: "On-Device Privacy Scrubbing",
    description:
      "See how SpaceCapture anonymizes passenger and shopper faces at the point of capture.",
    href: "/lab/privacy",
  },
];

export default function TerminalsClient() {
  const [activeTab, setActiveTab] = useState<TerminalTabKey>("airports");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    facilityType: "Airport / Passenger Terminal",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    TERMINAL_TABS.find((t) => t.key === activeTab) || TERMINAL_TABS[0];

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
        projectDetails: `Airports, Stations & Shopping Malls Demo | Facility: ${formState.facilityType}`,
        formType: "SpaceCaptureTerminals",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("terminals_malls_demo_form");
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
            <Train className="w-4 h-4" /> Airports, Stations &amp; Shopping Malls
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            AI Facility Inspections &amp; Safety Compliance for High-Traffic
            Terminals &amp; Retail
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Keep airport concourses, rail &amp; metro stations, and shopping
            malls safe, compliant, and running smoothly with offline mobile
            checklists, privacy-preserving Edge AI, and 3D digital twin sync.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#terminals-demo"
              onClick={() =>
                trackCtaClicked("Request Terminal Demo", "#terminals-demo")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Terminal Demo <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/industries/facility-management"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore Facility Management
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
                Complex Public Venues
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Standardize safety, MEP upkeep, and tenant QA across high-footfall
              transit hubs and retail destinations.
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

      {/* 3. INTERACTIVE ENVIRONMENT TABS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Tailored Workflows by Venue Type
          </h2>

          <div
            role="tablist"
            aria-label="Terminal and mall inspection workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {TERMINAL_TABS.map((tab) => {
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
                    <ShoppingBag className="w-4 h-4 text-indigo-600" />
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
            Related Facility, Safety &amp; Privacy Tools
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
                    Explore Tool <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DEMO INQUIRY FORM */}
      <section
        id="terminals-demo"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Modernize Terminal, Station &amp; Mall Inspections
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Schedule a walkthrough with our team to see how SpaceCapture
                keeps high-traffic public facilities compliant, safe, and
                audit-ready with zero paper trails.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Privacy-preserving capture with automatic face blurring",
                  "Offline-capable checklists for underground rail & tunnels",
                  "Automated PDF audit reports & contractor task routing",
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
                  Request a facility walkthrough:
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
                      href="/industries/facility-management"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore Facility Management{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Facility Type
                      </label>
                      <select
                        value={formState.facilityType}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            facilityType: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="Airport / Passenger Terminal">
                          Airport / Passenger Terminal
                        </option>
                        <option value="Rail / Metro Transit Station">
                          Rail / Metro Transit Station
                        </option>
                        <option value="Shopping Mall / Retail Center">
                          Shopping Mall / Retail Center
                        </option>
                        <option value="Stadium / Convention Center">
                          Stadium / Convention Center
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
                      placeholder="Authority / Operator / Company *"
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
