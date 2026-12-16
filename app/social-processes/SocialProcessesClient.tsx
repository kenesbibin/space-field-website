"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  ShieldCheck,
  Lock,
  Building2,
  HardHat,
  Flame,
  ArrowRight,
  CheckCircle2,
  Loader2,
  GitBranch,
  Eye,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type SocialTabKey = "workforce" | "venues" | "privacy";

interface SocialTab {
  key: SocialTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  items: string[];
  href: string;
  ctaLabel: string;
}

const SOCIAL_TABS: SocialTab[] = [
  {
    key: "workforce",
    label: "workforce & ppe safety",
    heading: "Monitor crew compliance and site safety behavior in real time",
    paragraphs: [
      "Equip safety officers and site supervisors with Edge Computer Vision that detects missing PPE (helmets, high-vis vests, harnesses) and unsafe zone proximity from standard mobile or fixed cameras.",
      "Every flagged observation is logged with timestamp, zone metadata, and corrective task routing so teams prevent incidents proactively rather than reacting after an audit.",
    ],
    badge: "WORKFORCE SAFETY",
    items: [
      "Automated PPE & guardrail compliance checks",
      "Real-time subcontractor safety accountability",
      "Instant corrective task assignment via Engagement Flows",
    ],
    href: "/field-workforce-management",
    ctaLabel: "EXPLORE WORKFORCE TOOLS",
  },
  {
    key: "venues",
    label: "public venues & egress",
    heading: "Audit transit hubs, stadiums, and civic spaces before crowds arrive",
    paragraphs: [
      "Standardize pre-event and routine inspections across concourses, emergency exits, fire-suppression systems, and pedestrian walkways using Visual Form Builder checklists.",
      "Synchronize 360° reality captures and structural findings into shared dashboards so municipal planners and venue operators verify readiness before opening gates.",
    ],
    badge: "CROWD & VENUE OPS",
    items: [
      "Egress corridor, signage & barrier inspections",
      "Fire-safety & HVAC readiness checklists",
      "Audit-ready PDF sign-offs for public authorities",
    ],
    href: "/fire-safety-inspection-software",
    ctaLabel: "EXPLORE FIRE & SAFETY",
  },
  {
    key: "privacy",
    label: "privacy-first urban audits",
    heading: "Capture public infrastructure while protecting citizen privacy",
    paragraphs: [
      "Inspecting streets, bridges, campuses, and commercial plazas often captures bystanders and vehicles. SpaceCapture runs on-device Privacy Scrubbing to blur faces and license plates automatically.",
      "Combined with VeritasGraph source citations, public agencies maintain transparent, auditable inspection records without exposing personal identifiable information.",
    ],
    badge: "GDPR & PRIVACY",
    items: [
      "On-device face & license-plate anonymization",
      "Single-tenant data isolation & access control",
      "VeritasGraph citations for public accountability",
    ],
    href: "/lab/privacy",
    ctaLabel: "EXPLORE PRIVACY SCRUBBING",
  },
];

const CAPABILITIES = [
  {
    icon: Users,
    title: "Public Venue & Crowd Safety Audits",
    description:
      "Verify egress routes, crowd-control barriers, lighting, and emergency signage across transit stations, stadiums, and civic plazas.",
  },
  {
    icon: HardHat,
    title: "Workforce Safety & PPE Compliance",
    description:
      "Use Edge Computer Vision to spot missing PPE, unguarded edges, and safety violations across active multi-trade crews.",
  },
  {
    icon: Lock,
    title: "Automated Privacy Scrubbing",
    description:
      "Blur bystander faces and vehicle license plates on-device before syncing public-space imagery to shared cloud workspaces.",
  },
  {
    icon: Building2,
    title: "Municipal & Urban Infrastructure",
    description:
      "Document sidewalk hazards, bridge cracks, and civic facility maintenance needs with geo-tagged mobile capture and PDF reports.",
  },
  {
    icon: Flame,
    title: "Public Health & Fire-Safety Readiness",
    description:
      "Standardize HVAC, sanitation, and fire-safety compliance checklists across schools, hospitals, and municipal buildings.",
  },
  {
    icon: GitBranch,
    title: "VeritasGraph Policy Traceability",
    description:
      "Ground every compliance report and safety finding in primary photo captures and regulatory manuals with page-level citations.",
  },
];

const RELATED_PAGES = [
  {
    icon: Lock,
    tag: "PRIVACY LAB",
    title: "GDPR-Compliant Privacy Scrubbing",
    description:
      "See how SpaceCapture anonymizes faces and sensitive details directly at the point of field capture.",
    href: "/lab/privacy",
  },
  {
    icon: Users,
    tag: "WORKFORCE OPS",
    title: "Field Workforce Management",
    description:
      "Coordinate distributed field crews, daily safety logs, and subcontractor accountability in real time.",
    href: "/field-workforce-management",
  },
  {
    icon: ShieldCheck,
    tag: "SAFETY COMPLIANCE",
    title: "Fire & Life-Safety Inspection Software",
    description:
      "Automate recurring egress, extinguisher, and life-safety audits for public and commercial buildings.",
    href: "/fire-safety-inspection-software",
  },
];

export default function SocialProcessesClient() {
  const [activeTab, setActiveTab] = useState<SocialTabKey>("workforce");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    sector: "Municipal & Urban Infrastructure",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    SOCIAL_TABS.find((t) => t.key === activeTab) || SOCIAL_TABS[0];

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
        projectDetails: `Social Processes & Public Safety Inquiry | Sector: ${formState.sector}`,
        formType: "SpaceCaptureSocialProcesses",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("social_processes_demo_form");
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
            <Users className="w-4 h-4" /> Public Spaces, Workforce &amp; Safety
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            AI Field Intelligence for Public Infrastructure, Crowd Safety &amp;
            Workforce Compliance
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Monitor urban infrastructure, public-venue readiness, and field
            crew safety compliance using privacy-preserving Edge Computer Vision
            and verifiable VeritasGraph audit trails.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#social-demo"
              onClick={() =>
                trackCtaClicked("Request Public Safety Demo", "#social-demo")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Walkthrough <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/lab/privacy"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore Privacy Scrubbing
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES GRID (2x3) */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Safer{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Public &amp; Workforce Environments
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Combine human-centric field checklists with automated vision and
              on-device privacy controls.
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

      {/* 3. INTERACTIVE FOCUS TABS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Human-Centric Field Workflows
          </h2>

          <div
            role="tablist"
            aria-label="Social and public-safety workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {SOCIAL_TABS.map((tab) => {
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
                    <Eye className="w-4 h-4 text-indigo-600" />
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
            Related Safety, Workforce &amp; Privacy Tools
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
        id="social-demo"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Deploy Privacy-Safe Field AI for Public &amp; Workforce Teams
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Schedule a walkthrough with our team to explore public-venue
                safety checklists, automated PPE checks, and on-device GDPR
                privacy scrubbing.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "On-device face & license-plate blurring for public spaces",
                  "Custom safety & fire-egress templates for venues & cities",
                  "Single-tenant or on-premise hosting for public agencies",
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
                  Request a walkthrough:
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
                      Thank you, {formState.firstName}. Our team will follow up
                      at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/lab/privacy"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Try Privacy Scrubbing Lab{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Focus Area
                      </label>
                      <select
                        value={formState.sector}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            sector: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="Municipal & Urban Infrastructure">
                          Municipal &amp; Urban Infrastructure
                        </option>
                        <option value="Public Venues & Crowd Safety">
                          Public Venues &amp; Crowd Safety
                        </option>
                        <option value="Workforce & PPE Compliance">
                          Workforce &amp; PPE Compliance
                        </option>
                        <option value="Healthcare & Campus Facilities">
                          Healthcare &amp; Campus Facilities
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
                      placeholder="Work email *"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-transparent"
                      required
                    />
                    <input
                      type="text"
                      placeholder="Organization / Agency *"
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
