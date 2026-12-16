"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Hammer,
  ShieldCheck,
  Building2,
  Zap,
  Wifi,
  Wrench,
  Factory,
  Truck,
  Droplets,
  HardHat,
  ArrowRight,
  Cpu,
  GitBranch,
  WifiOff,
  Layers,
  CheckCircle2,
  Loader2,
  Globe,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type MarketGroup =
  | "All Markets"
  | "Construction & Real Estate"
  | "Energy, Utilities & Telecom"
  | "Industrial, Fleet & Facilities";

interface MarketCard {
  id: string;
  name: string;
  group: Exclude<MarketGroup, "All Markets">;
  tagline: string;
  description: string;
  image: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
}

const MARKETS: MarketCard[] = [
  {
    id: "construction",
    name: "Construction",
    group: "Construction & Real Estate",
    tagline: "QA/QC, Safety & Progress Capture",
    description:
      "Automate daily site logs, AI defect detection, punch-list routing, and BIM-vs-reality comparisons across commercial and civil jobsites.",
    image: "/images/construction.webp",
    href: "/industries/construction",
    icon: Hammer,
    highlights: ["AI Defect Detection", "Digital Punch Lists"],
  },
  {
    id: "real-estate",
    name: "Real Estate & Property",
    group: "Construction & Real Estate",
    tagline: "Condition Audits & Handover Reports",
    description:
      "Standardize pre-handover dilapidation reports, virtual site walkthroughs, and multi-property condition tracking for developers.",
    image: "/images/real.webp",
    href: "/industries/real-estate",
    icon: Building2,
    highlights: ["Property Condition PDFs", "360° Walkthroughs"],
  },
  {
    id: "insurance",
    name: "Insurance & Claims",
    group: "Construction & Real Estate",
    tagline: "Verifiable Claims & Fraud Prevention",
    description:
      "Accelerate remote adjusting with geo-tagged, timestamped photo evidence, AI damage grading, and VeritasGraph source traceability.",
    image: "/images/InspectionSoftware.webp",
    href: "/industries/insurance",
    icon: ShieldCheck,
    highlights: ["Tamper-Evident Capture", "Severity Scoring"],
  },
  {
    id: "oil-and-gas",
    name: "Oil & Gas",
    group: "Energy, Utilities & Telecom",
    tagline: "Offline Asset Integrity & Safety",
    description:
      "Inspect offshore rigs, refineries, and pipelines in zero-connectivity zones using quantized Edge AI for corrosion and safety compliance.",
    image: "/images/oilgas.webp",
    href: "/industries/oil-and-gas",
    icon: Droplets,
    highlights: ["100% Offline Edge AI", "Predictive Escalation"],
  },
  {
    id: "utilities",
    name: "Utilities & Energy",
    group: "Energy, Utilities & Telecom",
    tagline: "Grid, Solar & Substation Audits",
    description:
      "Streamline transmission line inspections, solar panel anomaly detection, and field crew compliance across distributed energy assets.",
    image: "/images/utilities.webp",
    href: "/industries/utilities",
    icon: Zap,
    highlights: ["Solar & Grid AI", "Field Compliance"],
  },
  {
    id: "telecom",
    name: "Telecommunications",
    group: "Energy, Utilities & Telecom",
    tagline: "Tower Audits & Network Rollouts",
    description:
      "Equip field engineers with mobile checklists, fastener & rust detection, and instant closeout packages for telecom tower sites.",
    image: "/images/tele.webp",
    href: "/industries/telecom",
    icon: Wifi,
    highlights: ["Tower Audit Workflows", "Instant PDF Closeout"],
  },
  {
    id: "facility-management",
    name: "Facility Management",
    group: "Industrial, Fleet & Facilities",
    tagline: "Preventive Upkeep & ISO 9001",
    description:
      "Replace paper checklists across campuses, hospitals, and commercial portfolios with scheduled inspections and automated work orders.",
    image: "/images/facility.webp",
    href: "/industries/facility-management",
    icon: HardHat,
    highlights: ["Preventive Checklists", "ISO 9001 Evidence"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    group: "Industrial, Fleet & Facilities",
    tagline: "Equipment & Plant QA/QC",
    description:
      "Digitize plant floor safety walks, machinery maintenance logs, and line quality inspections with visual proof and instant alerts.",
    image: "/images/manu.webp",
    href: "/industries/manufacturing",
    icon: Factory,
    highlights: ["Equipment Maintenance", "Plant Safety Logs"],
  },
  {
    id: "hvac",
    name: "HVAC & Plumbing",
    group: "Industrial, Fleet & Facilities",
    tagline: "Dispatch, Commissioning & Repairs",
    description:
      "Verify MEP installations, log commissioning photos, and capture customer digital signatures directly from mobile devices.",
    image: "/images/plumbing.webp",
    href: "/industries/hvac",
    icon: Wrench,
    highlights: ["MEP Commissioning", "Digital Sign-Offs"],
  },
  {
    id: "logistics",
    name: "Logistics & Fleet",
    group: "Industrial, Fleet & Facilities",
    tagline: "Warehouse & Fleet Inspections",
    description:
      "Track daily fleet safety checks, warehouse rack integrity, and dock compliance with offline-first mobile workflows.",
    image: "/images/fleet.webp",
    href: "/industries/logistics",
    icon: Truck,
    highlights: ["Fleet & Yard Audits", "Real-Time Sync"],
  },
];

const MARKET_GROUPS: MarketGroup[] = [
  "All Markets",
  "Construction & Real Estate",
  "Energy, Utilities & Telecom",
  "Industrial, Fleet & Facilities",
];

const PERSONAS = [
  { name: "General Contractors", href: "/who-we-serve/general-contractors" },
  { name: "Facility Managers", href: "/who-we-serve/facility-managers" },
  { name: "Subcontractors", href: "/who-we-serve/subcontractors" },
  { name: "Property Developers", href: "/who-we-serve/property-developers" },
  {
    name: "Architects & Engineers",
    href: "/who-we-serve/architects-engineers",
  },
];

const PLATFORM_PILLARS = [
  {
    icon: WifiOff,
    title: "Offline-First Edge AI",
    description:
      "Run quantized computer vision directly on mobile NPUs in basements, offshore platforms, and remote corridors.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph Grounding",
    description:
      "Every AI finding links back to its source capture or SOP manual page with zero hallucinated claims.",
  },
  {
    icon: Cpu,
    title: "Visual Form Builder & APIs",
    description:
      "Configure industry-specific checklists in minutes and push JSON detections into Procore, Autodesk, or ERPs.",
  },
  {
    icon: Layers,
    title: "3D Digital Twin Ready",
    description:
      "Connect field captures, LiDAR scans, and defect pins with OpenUSD and Omniverse 3D visualization.",
  },
];

export default function MarketsClient() {
  const [selectedGroup, setSelectedGroup] =
    useState<MarketGroup>("All Markets");

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    industry: "Construction",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const visibleMarkets = useMemo(() => {
    if (selectedGroup === "All Markets") return MARKETS;
    return MARKETS.filter((m) => m.group === selectedGroup);
  }, [selectedGroup]);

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
        projectDetails: `Markets Page Demo Inquiry | Industry: ${formState.industry}`,
        formType: "SpaceCaptureMarkets",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("markets_inquiry_form");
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

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-5">
            <Globe className="w-4 h-4" /> Markets &amp; Industries
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto mb-5">
            AI Field Inspection Software Built for Critical Markets
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mx-auto mb-9">
            From commercial construction and offshore energy to telecom towers,
            utilities, and facility portfolios, SpaceCapture adapts to the
            workflows, compliance standards, and offline realities of your
            industry.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#market-inquiry"
              onClick={() =>
                trackCtaClicked("Explore Industry Demo", "#market-inquiry")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Industry Walkthrough <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/features/artificial-intelligence"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore AI Platform
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE MARKETS GRID */}
      <section className="bg-slate-50 py-16 md:py-22 border-b border-slate-200">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-2">
                Industries We{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Power
                </span>
              </h2>
              <p className="text-slate-600 text-base">
                Select a market segment to explore tailored inspection
                workflows and AI capabilities.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {MARKET_GROUPS.map((group) => {
                const active = selectedGroup === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setSelectedGroup(group)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                        : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleMarkets.map((market) => {
              const Icon = market.icon;
              return (
                <Link
                  key={market.id}
                  href={market.href}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-indigo-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                      <Image
                        src={market.image}
                        alt={`${market.name} field inspection with SpaceCapture`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent" />
                      <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3 text-white">
                        <div className="w-9 h-9 rounded-lg bg-indigo-600/90 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                            {market.tagline}
                          </div>
                          <h3 className="text-lg font-bold leading-tight">
                            {market.name}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {market.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {market.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-indigo-600">
                    <span>Explore {market.name}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHO WE SERVE STRIP */}
      <section className="bg-white py-14 border-b border-slate-200">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">
            Built for Every Stakeholder in the Field
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            Explore role-specific workflows for project owners, contractors,
            and engineering teams.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {PERSONAS.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
              >
                {p.name} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY SPACECAPTURE ACROSS MARKETS */}
      <section className="bg-white py-16 md:py-22">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            One Platform Across Every Operational Environment
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-7"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. MARKET DEMO INQUIRY FORM */}
      <section
        id="market-inquiry"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                See SpaceCapture Configured for Your Industry
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Tell us your sector and inspection goals. Our industry
                specialists will walk you through real templates, Edge AI
                defect models, and ROI benchmarks for your market.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Industry-specific inspection templates & compliance checklists",
                  "Live demo of Edge AI defect detection & severity routing",
                  "Deployment options for cloud, private VPC, or on-premise",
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
                  Request a tailored industry demo:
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
                      Thank you, {formState.firstName}. Our{" "}
                      <span className="font-semibold text-slate-800">
                        {formState.industry}
                      </span>{" "}
                      team will contact you at {formState.email} shortly.
                    </p>
                    <Link
                      href="/industries"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Browse Industry Details <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Industry / Market
                      </label>
                      <select
                        value={formState.industry}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            industry: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        {MARKETS.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name}
                          </option>
                        ))}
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
