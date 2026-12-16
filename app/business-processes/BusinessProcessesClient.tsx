"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GitBranch,
  Palette,
  BarChart3,
  Users,
  Plug,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Zap,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type ProcessTabKey = "inspection-action" | "service-ops" | "control-tower";

interface ProcessTab {
  key: ProcessTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  badge: string;
  items: string[];
  href: string;
  ctaLabel: string;
}

const PROCESS_TABS: ProcessTab[] = [
  {
    key: "inspection-action",
    label: "inspection-to-action",
    heading: "Automate handoffs from field capture to corrective resolution",
    paragraphs: [
      "Traditional paper or static PDF forms stall operational workflows: findings sit in inboxes while rework compounds. SpaceCapture Engagement Flows route failed checks and AI-detected defects automatically.",
      "Assign the right trade or supervisor with severity-based SLAs, photo evidence, and digital sign-offs — cutting manual coordination across every project.",
    ],
    badge: "WORKFLOW AUTOMATION",
    items: [
      "Conditional rules in Visual Form Builder",
      "Automatic punch-list & work-order creation",
      "Role-based approvals & digital signatures",
    ],
    href: "/engagement-flows",
    ctaLabel: "EXPLORE ENGAGEMENT FLOWS",
  },
  {
    key: "service-ops",
    label: "service & dispatch ops",
    heading: "Standardize field service execution, SLAs, and resource allocation",
    paragraphs: [
      "Give distributed service teams mobile checklists that enforce required photos, equipment serial verification, and customer sign-offs before closing a job.",
      "Operations managers see real-time completion rates and technician capacity across regions, preventing missed SLAs and repeat truck rolls.",
    ],
    badge: "SERVICE OPERATIONS",
    items: [
      "Offline-first mobile execution for field technicians",
      "Timestamped & geo-tagged SLA proof",
      "Instant client-ready PDF service reports",
    ],
    href: "/field-service-management-software",
    ctaLabel: "EXPLORE FIELD SERVICE",
  },
  {
    key: "control-tower",
    label: "executive control tower",
    heading: "Turn operational captures into live Deep Insights & ERP sync",
    paragraphs: [
      "Aggregate inspection velocity, defect trends, and vendor performance across all sites inside SpaceCapture Deep Insights — or stream structured JSON into your ERP and BI tools.",
      "Every operational query is grounded by VeritasGraph with source attribution, ensuring leadership decisions rely on verified field evidence.",
    ],
    badge: "DEEP INSIGHTS",
    items: [
      "Cross-site bottleneck & rework trend analytics",
      "VeritasGraph citation-grounded QA answers",
      "REST API & webhook sync to ERPs and Procore",
    ],
    href: "/reports",
    ctaLabel: "EXPLORE DEEP INSIGHTS",
  },
];

const CAPABILITIES = [
  {
    icon: GitBranch,
    title: "Automated Engagement Flows",
    description:
      "Trigger instant task assignments, escalations, and notifications whenever a checklist item fails or Edge AI spots a defect.",
  },
  {
    icon: Palette,
    title: "No-Code Visual Form Builder",
    description:
      "Digitize legacy approvals, safety sign-offs, and QA workflows with conditional branching and mandatory photo proof.",
  },
  {
    icon: Users,
    title: "Resource & Workforce Allocation",
    description:
      "Balance inspection workloads across field crews, subcontractors, and regional supervisors with live status visibility.",
  },
  {
    icon: BarChart3,
    title: "Deep Insights & Bottleneck Analytics",
    description:
      "Pinpoint where approvals stall, which trades drive rework, and how cycle times improve across portfolios.",
  },
  {
    icon: ShieldCheck,
    title: "VeritasGraph SOP & Policy Grounding",
    description:
      "Keep operational decisions aligned with ISO 9001 and company SOPs using page-level citations and audit logs.",
  },
  {
    icon: Plug,
    title: "ERP, CRM & PM System Integrations",
    description:
      "Connect SpaceCapture seamlessly with Procore, Autodesk, and internal enterprise systems via REST APIs.",
  },
];

const RELATED_PAGES = [
  {
    icon: GitBranch,
    tag: "AUTOMATION",
    title: "Engagement Flows",
    description:
      "Design automated approval chains, severity routing, and real-time notifications without writing code.",
    href: "/engagement-flows",
  },
  {
    icon: Palette,
    tag: "FORM DESIGN",
    title: "Visual Form Builder",
    description:
      "Convert paper forms and static spreadsheets into dynamic mobile workflows with conditional logic.",
    href: "/visual-form-builder",
  },
  {
    icon: BarChart3,
    tag: "ANALYTICS",
    title: "Deep Insights & Reporting",
    description:
      "Track operational KPIs, export branded PDF reports, and identify recurring bottlenecks early.",
    href: "/reports",
  },
];

export default function BusinessProcessesClient() {
  const [activeTab, setActiveTab] =
    useState<ProcessTabKey>("inspection-action");
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    processArea: "QA/QC & Inspection Workflows",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    PROCESS_TABS.find((t) => t.key === activeTab) || PROCESS_TABS[0];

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
        projectDetails: `Business Processes Demo Inquiry | Area: ${formState.processArea}`,
        formType: "SpaceCaptureBusinessProcesses",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("business_processes_demo_form");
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
            <Zap className="w-4 h-4" /> Business Processes &amp; Operations
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            AI Workflow Automation &amp; Process Intelligence for Field
            Operations
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Eliminate manual handoffs, paper bottlenecks, and delayed approvals
            across inspections, service dispatch, compliance sign-offs, and
            resource allocation with Engagement Flows and VeritasGraph.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#business-demo"
              onClick={() =>
                trackCtaClicked("Request Workflow Demo", "#business-demo")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Workflow Demo <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/engagement-flows"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore Engagement Flows
            </Link>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES GRID (2x3) */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Streamline{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Every Operational Process
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Connect mobile capture, automated routing, and executive
              analytics into one closed-loop business process engine.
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

      {/* 3. INTERACTIVE PROCESS TABS */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            From Field Capture to Enterprise Execution
          </h2>

          <div
            role="tablist"
            aria-label="Business process workflows"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {PROCESS_TABS.map((tab) => {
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
                    <GitBranch className="w-4 h-4 text-indigo-600" />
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

      {/* 4. RELATED WORKFLOW TOOLS */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 text-center mb-12 tracking-tight">
            Core Workflow &amp; Analytics Modules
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
                    Explore Module <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. DEMO INQUIRY FORM */}
      <section
        id="business-demo"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Automate Your Field-to-Office Business Processes
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Schedule a walkthrough with our team to see how SpaceCapture
                replaces manual spreadsheets, accelerates approvals, and gives
                operations leaders real-time visibility.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Custom approval & escalation workflows in Engagement Flows",
                  "Digitize existing paper/PDF forms in minutes",
                  "REST API & webhook integration with your ERP or CRM",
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
                  Request a workflow automation demo:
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
                      Thank you, {formState.firstName}. Our solutions team will
                      contact you at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/engagement-flows"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore Engagement Flows <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Process Focus
                      </label>
                      <select
                        value={formState.processArea}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            processArea: e.target.value,
                          }))
                        }
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="QA/QC & Inspection Workflows">
                          QA/QC &amp; Inspection Workflows
                        </option>
                        <option value="Field Service & Dispatch Operations">
                          Field Service &amp; Dispatch Operations
                        </option>
                        <option value="Compliance & ISO 9001 Approvals">
                          Compliance &amp; ISO 9001 Approvals
                        </option>
                        <option value="ERP / API Process Integration">
                          ERP / API Process Integration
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
