"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  ArrowRight,
  Building2,
  GraduationCap,
  UserCheck,
  Cloud,
  Server,
  ShieldCheck,
  Headphones,
  FileCheck2,
  Code2,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

const EDITIONS = [
  {
    id: "starter",
    icon: UserCheck,
    badge: "INDIVIDUAL & SMALL TEAMS",
    title: "Starter",
    price: "$0",
    priceNote: "Free tier · No credit card required",
    description:
      "Built for individual field inspectors and small subcontractors getting started with digital forms and mobile site capture.",
    features: [
      "Up to 5 active inspection projects",
      "500 MB cloud media storage",
      "Basic Visual Form Builder & mobile app",
      "iOS, Android & Web access",
      "Standard community & docs support",
    ],
    ctaLabel: "Start Free Tier",
    href: "https://app.pmspace.ai/login?type=SpaceCapture&moduleId=7a36674e-f8d6-4962-a0dc-105b50b4849c&invite=guest/login",
    external: true,
    featured: false,
  },
  {
    id: "enterprise",
    icon: Building2,
    badge: "COMMERCIAL & ENTERPRISE",
    title: "Enterprise",
    price: "Custom",
    priceNote: "Tailored to team size & deployment",
    description:
      "The complete AI inspection platform for general contractors, asset owners, and industrial operations requiring full automation and security.",
    features: [
      "Unlimited projects, inspections & storage",
      "Full Offline Edge AI Defect Detection",
      "VeritasGraph grounded AI with citations",
      "RESTful AI Detection API & ERP integrations",
      "SSO, RBAC, audit logs & 24/7 dedicated support",
    ],
    ctaLabel: "Request Commercial Quote",
    href: "#quote-request",
    external: false,
    featured: true,
  },
  {
    id: "academia",
    icon: GraduationCap,
    badge: "UNIVERSITIES & RESEARCH",
    title: "Academia",
    price: "Special",
    priceNote: "Free for students · Non-commercial research",
    description:
      "Dedicated licensing for civil engineering, construction management, and computer vision courses or funded university research labs.",
    features: [
      "Free student & classroom cohort access",
      "Educator Toolkit & sample audit reports",
      "AI Tuning Station & Edge AI benchmarks",
      "VeritasGraph research & API credentials",
      "Faculty onboarding & syllabus support",
    ],
    ctaLabel: "Explore Academia Program",
    href: "/resources/spacecapture-for-academia",
    external: false,
    featured: false,
  },
];

const DEPLOYMENT_OPTIONS = [
  {
    icon: Cloud,
    title: "SpaceCapture Cloud",
    subtitle: "Managed Multi-Region SaaS",
    description:
      "Instant workspace provisioning with automatic mobile-to-web synchronization, automated PDF report generation, and zero infrastructure maintenance.",
    href: "/core-functions",
    linkLabel: "Explore Platform",
  },
  {
    icon: ShieldCheck,
    title: "Single-Tenant Private Cloud",
    subtitle: "Isolated Enterprise Data Store",
    description:
      "Dedicated storage and isolated VeritasGraph indexing so your SOP manuals, inspection photos, and AI queries remain strictly single-tenant.",
    href: "/security",
    linkLabel: "Review Security",
  },
  {
    icon: Server,
    title: "On-Premise & Private VPC",
    subtitle: "Self-Hosted Infrastructure",
    description:
      "Deploy SpaceCapture inside infrastructure you control for regulated energy, defense, or government inspection programs.",
    href: "/hosting",
    linkLabel: "View Hosting Options",
  },
];

const SUPPORT_HIGHLIGHTS = [
  {
    icon: Headphones,
    title: "Dedicated Onboarding & 24/7 Support",
    description:
      "Enterprise plans include guided form migration, regional crew training, and priority engineering response SLAs.",
  },
  {
    icon: FileCheck2,
    title: "Transparent Procurement & Security Review",
    description:
      "Streamlined vendor onboarding with ISO 9001 alignment, GDPR privacy scrubbing, and clear data protection documentation.",
  },
  {
    icon: Code2,
    title: "API & Integration Enablement",
    description:
      "Direct access to our AI Detection REST API, JSON detection schemas, and webhooks for Procore, Autodesk, and internal ERPs.",
  },
  {
    icon: Building2,
    title: "Flexible Multi-Site Team Licensing",
    description:
      "Scale seats up or down across active projects and subcontractor trades without hidden per-photo surcharges.",
  },
];

export default function PurchaseClient() {
  const [selectedEdition, setSelectedEdition] = useState("Enterprise Commercial");
  const [selectedDeployment, setSelectedDeployment] = useState(
    "SpaceCapture Cloud"
  );

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    teamSize: "",
    notes: "",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSelectQuote = (editionTitle: string) => {
    setSelectedEdition(editionTitle);
    const el = document.getElementById("quote-request");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
        companySize: formState.teamSize || undefined,
        projectDetails: [
          `Purchase / Quote Inquiry`,
          `Edition: ${selectedEdition}`,
          `Deployment: ${selectedDeployment}`,
          formState.notes.trim() ? `Notes: ${formState.notes.trim()}` : null,
        ]
          .filter(Boolean)
          .join(" | "),
        formType: "SpaceCapturePurchase",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("purchase_quote_form");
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
            Purchase &amp; Licensing
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto mb-5">
            Licensing &amp; Deployment Options Built for Every Field Team
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-2xl mx-auto mb-9">
            Start free with SpaceCapture Starter, equip university courses with
            Academia licensing, or request a tailored Enterprise quote with
            private cloud or on-premise deployment.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#quote-request"
              onClick={() =>
                trackCtaClicked("Request Custom Quote", "#quote-request")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Compare Plan Specs
            </Link>
          </div>
        </div>
      </section>

      {/* 2. EDITIONS & LICENSING TIERS (3-Column Grid) */}
      <section className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-b border-indigo-100">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SpaceCapture Edition
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Select the license tier that matches your project scale, AI
              requirements, and governance needs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {EDITIONS.map((edition) => {
              const Icon = edition.icon;
              return (
                <div
                  key={edition.id}
                  className={`rounded-2xl p-8 flex flex-col justify-between transition-all ${
                    edition.featured
                      ? "bg-slate-900 text-white shadow-2xl border-2 border-indigo-500 relative lg:-translate-y-2"
                      : "bg-white text-slate-800 shadow-sm border border-slate-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                          edition.featured
                            ? "bg-indigo-500/25 text-indigo-200 border border-indigo-400/30"
                            : "bg-indigo-50 text-indigo-600"
                        }`}
                      >
                        {edition.badge}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          edition.featured
                            ? "bg-indigo-600 text-white"
                            : "bg-indigo-50 text-indigo-600"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-1">{edition.title}</h3>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-4xl font-extrabold">
                        {edition.price}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-medium mb-5 ${
                        edition.featured ? "text-indigo-300" : "text-slate-500"
                      }`}
                    >
                      {edition.priceNote}
                    </p>

                    <p
                      className={`text-sm leading-relaxed mb-6 ${
                        edition.featured ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {edition.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {edition.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                              edition.featured
                                ? "bg-indigo-600 text-white"
                                : "bg-indigo-100 text-indigo-600"
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                          <span
                            className={
                              edition.featured
                                ? "text-slate-200"
                                : "text-slate-700"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {edition.external ? (
                    <a
                      href={edition.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackCtaClicked(edition.ctaLabel, edition.href)
                      }
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                    >
                      {edition.ctaLabel} <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : edition.featured ? (
                    <button
                      type="button"
                      onClick={() => handleSelectQuote("Enterprise Commercial")}
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
                    >
                      {edition.ctaLabel} <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <Link
                      href={edition.href}
                      className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white text-sm font-bold transition-colors"
                    >
                      {edition.ctaLabel} <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CLOUD & DEPLOYMENT OPTIONS */}
      <section className="bg-white py-16 md:py-22">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Flexible Cloud &amp; Private Deployment
            </h2>
            <p className="text-slate-600 text-base">
              Run SpaceCapture in our managed cloud, an isolated single-tenant
              environment, or inside your own VPC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {DEPLOYMENT_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <div
                  key={opt.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-8 flex flex-col justify-between hover:border-indigo-300 hover:bg-white hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center mb-5 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {opt.subtitle}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-1 mb-3">
                      {opt.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {opt.description}
                    </p>
                  </div>
                  <Link
                    href={opt.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-purple-600"
                  >
                    {opt.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SUPPORT & PROCUREMENT HIGHLIGHTS */}
      <section className="bg-slate-50 py-14 md:py-20 border-y border-slate-200">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 text-center mb-12">
            Support, Maintenance &amp; Enterprise Procurement
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SUPPORT_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-5 bg-white rounded-2xl border border-slate-200 p-7 shadow-xs"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. QUOTE & LICENSING INQUIRY FORM */}
      <section
        id="quote-request"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Request a Custom Quote or Licensing Proposal
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Tell us about your team size, project volume, and deployment
                preferences. Our licensing specialists will prepare a tailored
                proposal and schedule a technical walkthrough.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700 mb-8">
                {[
                  "Volume pricing for multi-site field teams",
                  "Private cloud & on-premise architecture options",
                  "Dedicated onboarding, form migration & API setup",
                  "Direct access to regional offices in USA, UAE, KSA & Singapore",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm text-slate-500">
                Looking for free individual access?{" "}
                <Link
                  href="/pricing"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  View Starter tier details →
                </Link>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-md mx-auto lg:ml-auto lg:mr-0 bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-9">
                <h3 className="text-xl font-bold text-slate-900 text-center mb-7">
                  Get your SpaceCapture quote:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Quote request received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our licensing team will
                      reach out to{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      with options for {selectedEdition}.
                    </p>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Back to Pricing Overview <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Edition
                      </label>
                      <select
                        value={selectedEdition}
                        onChange={(e) => setSelectedEdition(e.target.value)}
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="Enterprise Commercial">
                          Enterprise Commercial
                        </option>
                        <option value="Academic / University Researcher">
                          Academic / University Researcher
                        </option>
                        <option value="AI Detection API License">
                          AI Detection API License
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Deployment Preference
                      </label>
                      <select
                        value={selectedDeployment}
                        onChange={(e) => setSelectedDeployment(e.target.value)}
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        <option value="SpaceCapture Cloud">
                          SpaceCapture Cloud (Managed)
                        </option>
                        <option value="Single-Tenant Private Cloud">
                          Single-Tenant Private Cloud
                        </option>
                        <option value="On-Premise / Self-Hosted VPC">
                          On-Premise / Self-Hosted VPC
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
                    <select
                      aria-label="Team size"
                      value={formState.teamSize}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, teamSize: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-700 outline-none bg-transparent"
                    >
                      <option value="">Team size</option>
                      <option value="1-10">1 – 10 users</option>
                      <option value="11-50">11 – 50 users</option>
                      <option value="51-200">51 – 200 users</option>
                      <option value="200+">200+ enterprise users</option>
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
                          "Request Quote"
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
