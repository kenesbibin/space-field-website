"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  FlaskConical,
  Cloud,
  Cpu,
  GitBranch,
  FileText,
  Calculator,
  Check,
  CheckCircle2,
  ArrowRight,
  Loader2,
  Building2,
  ScanSearch,
  Video,
  Users,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type AcademiaTabKey = "toolkit" | "cloud-lab" | "research-api";

interface AcademiaTab {
  key: AcademiaTabKey;
  label: string;
  heading: string;
  paragraphs: string[];
  href: string;
  ctaLabel: string;
}

const ACADEMIA_TABS: AcademiaTab[] = [
  {
    key: "toolkit",
    label: "educator toolkit",
    heading: "Ready-to-teach field inspection syllabi and lab exercises",
    paragraphs: [
      "Give civil engineering, construction management, and architecture students hands-on experience with real-world QA/QC workflows — from mobile photo capture and defect classification to ISO 9001 audit reporting.",
      "Instructors receive sample inspection reports, ready-to-clone form templates, and practical construction calculators to structure studio assignments and capstone projects without setup overhead.",
    ],
    href: "/resources/templates",
    ctaLabel: "EXPLORE TEMPLATES",
  },
  {
    key: "cloud-lab",
    label: "collaborative cloud",
    heading: "Shared web & mobile workspaces for studio and lab cohorts",
    paragraphs: [
      "Students capture site photos, 360° walkthroughs, and voice-tagged observations on iOS or Android and sync directly to a shared web dashboard for faculty review and peer critique.",
      "Every finding is geo-tagged, timestamped, and linked to structured punch-list items — mirroring the exact digital workflows used by modern general contractors and asset owners.",
    ],
    href: "/core-functions",
    ctaLabel: "EXPLORE PLATFORM",
  },
  {
    key: "research-api",
    label: "research & graphrag",
    heading: "Open computer vision & VeritasGraph grounding for researchers",
    paragraphs: [
      "PhD candidates and university labs can benchmark quantized Edge AI models, fine-tune custom defect taxonomies in AI Tuning Station, or query inspection datasets via our RESTful AI Detection API.",
      "Every RAG-assisted answer is grounded by VeritasGraph with page-level source attribution and a strict Silence Protocol — ideal for reproducible, auditable engineering research.",
    ],
    href: "/trust/hallucination-free",
    ctaLabel: "LEARN MORE",
  },
];

const EDITIONS = [
  {
    badge: "FOR STUDENTS & CLASSROOMS",
    title: "SpaceCapture Student & Classroom Edition",
    priceLabel: "Free for verified students & coursework",
    description:
      "Designed for individual learning, site-visit assignments, and university capstone courses. Build practical skills in digital field capture, AI defect detection, and automated reporting.",
    highlights: [
      "Mobile capture app for iOS & Android with offline sync",
      "Hands-on AI Defect Detection & Voice-to-Tag demos",
      "Access to Visual Form Builder & sample PDF inspection reports",
      "Free access to SpaceCapture Construction & Engineering Calculators",
    ],
    ctaLabel: "Start Free Student Access",
    href: "https://app.pmspace.ai/login?type=SpaceCapture&moduleId=7a36674e-f8d6-4962-a0dc-105b50b4849c&invite=guest/login",
    external: true,
    featured: false,
  },
  {
    badge: "FOR FACULTY & RESEARCH LABS",
    title: "SpaceCapture University Researcher",
    priceLabel: "Special academic & non-commercial licensing",
    description:
      "Full-scale platform access for professors, graduate researchers, and funded university labs conducting structural health monitoring, construction AI, or GraphRAG research.",
    highlights: [
      "Full RESTful AI Detection API & structured JSON export",
      "Custom defect class tuning via AI Tuning Station",
      "VeritasGraph knowledge-graph grounding with source citations",
      "Multi-seat cohort management & dedicated onboarding support",
    ],
    ctaLabel: "Request Academic License",
    href: "#academic-request",
    external: false,
    featured: true,
  },
];

const ACADEMIC_BENEFITS = [
  {
    icon: GraduationCap,
    title: "Built for STEM & Built-Environment Curricula",
    description:
      "Tailored for civil engineering, construction management, architecture, structural inspection, and applied computer vision courses.",
  },
  {
    icon: Cpu,
    title: "Real Edge AI & Computer Vision Exposure",
    description:
      "Students work directly with quantized YOLOv8-Nano and MobileNetV3 inference pipelines rather than abstract textbook examples.",
  },
  {
    icon: GitBranch,
    title: "Verifiable AI with VeritasGraph",
    description:
      "Teach responsible, citation-grounded AI where every model output traces back to primary field evidence and engineering standards.",
  },
  {
    icon: Cloud,
    title: "Zero-Friction Mobile & Web Deployment",
    description:
      "Runs on standard smartphones, tablets, and web browsers — no specialized LiDAR rigs or expensive lab hardware required.",
  },
  {
    icon: Users,
    title: "Cohort & Capstone Collaboration",
    description:
      "Faculty can review student field logs, grade inspection reports, and manage multi-team site audits from one central workspace.",
  },
  {
    icon: Building2,
    title: "Industry-Standard Workflows",
    description:
      "Graduates enter the workforce fluent in digital QA/QC, ISO 9001 audit documentation, and AI-assisted defect tracking.",
  },
];

const RESEARCH_AREAS = [
  {
    icon: ScanSearch,
    tag: "STRUCTURAL HEALTH MONITORING",
    title: "Automated Bridge & Concrete Crack Detection",
    description:
      "Explore how computer vision identifies structural cracks, spalling, and surface corrosion with human-reviewed severity scoring.",
    href: "/crack-detection-on-bridges",
  },
  {
    icon: FlaskConical,
    tag: "EDGE INFERENCE BENCHMARKS",
    title: "Zero-Latency Offline Computer Vision",
    description:
      "Inspect our Edge-First architecture delivering 30+ FPS quantized inference on mobile NPUs without cloud round-trips.",
    href: "/technology/computer-vision",
  },
  {
    icon: BookOpen,
    tag: "KNOWLEDGE GRAPHS & RAG",
    title: "Capture → Knowledge Graph → Cited Answer",
    description:
      "Study how VeritasGraph transforms unstructured site photos and manuals into auditable, hallucination-free answers.",
    href: "/how-it-works",
  },
];

const ROLES = [
  "Professor / Lecturer",
  "Department Chair / Dean",
  "PhD / Graduate Researcher",
  "Undergraduate Student",
  "Lab Coordinator / IT",
];

export default function AcademiaClient() {
  const [activeTab, setActiveTab] = useState<AcademiaTabKey>("toolkit");

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    university: "",
    phoneNumber: "",
    role: "",
    acknowledgment: true,
    updates: true,
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const currentTab =
    ACADEMIA_TABS.find((t) => t.key === activeTab) || ACADEMIA_TABS[0];

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (
      !formState.firstName.trim() ||
      !formState.lastName.trim() ||
      !formState.email.trim() ||
      !formState.university.trim() ||
      !formState.phoneNumber.trim()
    ) {
      setFormError("Please fill in all required fields.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formState.email)) {
      setFormError("Please enter a valid academic or institutional email.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitDemoRequest({
        firstName: formState.firstName.trim(),
        lastName: formState.lastName.trim(),
        email: formState.email.trim(),
        company: formState.university.trim(),
        phoneNumber: formState.phoneNumber.trim(),
        projectDetails: [
          "SpaceCapture for Academia Request",
          formState.role ? `Academic Role: ${formState.role}` : null,
          formState.acknowledgment ? "Academic Non-Commercial Use" : null,
          formState.updates ? "Opt-in: Educator Updates" : null,
        ]
          .filter(Boolean)
          .join(" | "),
        formType: "SpaceCaptureAcademia",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("academia_license_request");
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
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-24">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-6">
            <GraduationCap className="w-4 h-4" /> SpaceCapture for Academia
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            AI Field Inspection &amp; Computer Vision for Universities and
            Researchers
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Equip civil engineering, construction management, architecture, and
            computer science programs with industry-grade mobile capture,
            offline Edge AI, and VeritasGraph citation-grounded intelligence.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#academic-request"
              onClick={() =>
                trackCtaClicked("Request Academic License", "#academic-request")
              }
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-all"
            >
              Request Academic Access <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#editions"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-all"
            >
              Compare Student &amp; Research Editions
            </a>
          </div>
        </div>
      </section>

      {/* 2. TWO ACADEMIC EDITIONS (Students vs. University Researchers) */}
      <section
        id="editions"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-b border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Choose the Right{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Academic Edition
              </span>
            </h2>
            <p className="text-slate-600 text-base">
              Whether you are teaching an undergraduate site-inspection studio
              or running funded PhD research in computer vision, SpaceCapture
              scales to your program.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {EDITIONS.map((edition) => (
              <div
                key={edition.title}
                className={`rounded-2xl p-8 sm:p-10 flex flex-col justify-between transition-all ${
                  edition.featured
                    ? "bg-slate-900 text-white shadow-2xl border border-indigo-500/40"
                    : "bg-white text-slate-800 shadow-sm border border-slate-200"
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5 ${
                      edition.featured
                        ? "bg-indigo-500/20 text-indigo-300 border border-indigo-400/30"
                        : "bg-indigo-50 text-indigo-600"
                    }`}
                  >
                    {edition.badge}
                  </span>

                  <h3 className="text-2xl font-bold mb-2">{edition.title}</h3>
                  <p
                    className={`text-sm font-semibold mb-5 ${
                      edition.featured ? "text-indigo-300" : "text-indigo-600"
                    }`}
                  >
                    {edition.priceLabel}
                  </p>
                  <p
                    className={`text-[15px] leading-relaxed mb-7 ${
                      edition.featured ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {edition.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {edition.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed"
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
                            edition.featured ? "text-slate-200" : "text-slate-700"
                          }
                        >
                          {item}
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
                    onClick={() => trackCtaClicked(edition.ctaLabel, edition.href)}
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                  >
                    {edition.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <a
                    href={edition.href}
                    onClick={() => trackCtaClicked(edition.ctaLabel, edition.href)}
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all"
                  >
                    {edition.ctaLabel} <ArrowRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY USE SPACECAPTURE IN ACADEMIA (2x3 Icon Grid) */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-14 tracking-tight">
            Why Universities Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SpaceCapture
            </span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-11">
            {ACADEMIC_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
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

      {/* 4. INTERACTIVE TABBED SHOWCASE — "Academic Toolkit & Research Stack" */}
      <section className="bg-white pt-4 pb-12">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 text-center mb-10 tracking-tight">
            Academic Toolkit &amp; Research Stack
          </h2>

          <div
            role="tablist"
            aria-label="SpaceCapture Academic Resources"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {ACADEMIA_TABS.map((tab) => {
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
                  onClick={() =>
                    trackCtaClicked(currentTab.ctaLabel, currentTab.href)
                  }
                  className="inline-flex items-center justify-center px-8 py-2.5 rounded-full border-2 border-indigo-600 text-indigo-600 text-xs font-bold tracking-wider uppercase hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  {currentTab.ctaLabel}
                </Link>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-indigo-200/80 bg-white/90 p-6 shadow-sm space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                    Included Academic Resources
                  </div>
                  <Link
                    href="/sample-inspection-reports"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 text-sm font-medium text-slate-700 hover:text-indigo-700 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-indigo-600" />
                      Sample PDF Inspection Reports
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/tools"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 text-sm font-medium text-slate-700 hover:text-indigo-700 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Calculator className="w-4 h-4 text-indigo-600" />
                      Engineering &amp; Cost Calculators
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/videos"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-indigo-50 text-sm font-medium text-slate-700 hover:text-indigo-700 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Video className="w-4 h-4 text-indigo-600" />
                      Walkthrough &amp; Tutorial Videos
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESEARCH & CASE STUDY DOMAINS (3-Card Grid) */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-4">
              Research &amp; Applied Lab Topics
            </h2>
            <p className="text-slate-600 text-base">
              Explore technical deep dives and field-validated workflows used
              for academic coursework and applied engineering research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RESEARCH_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                      {area.tag}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-2 mb-3 group-hover:text-indigo-600 transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">
                      {area.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                    Explore Topic <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ACADEMIC ACCESS & EDUCATOR TOOLKIT REQUEST FORM */}
      <section
        id="academic-request"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Apply for SpaceCapture Academic Access
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Universities, technical institutes, and accredited research
                groups receive discounted non-commercial licensing, classroom
                cohort onboarding, and access to our Educator Toolkit.
              </p>

              <h3 className="text-base font-bold text-slate-900 mb-4">
                What is included in your academic onboarding:
              </h3>
              <ul className="space-y-3 text-[15px] text-slate-600">
                {[
                  "Course & lab seat provisioning for students and instructors",
                  "Educator Toolkit with inspection templates and ISO 9001 guides",
                  "API credentials for computer vision & GraphRAG research",
                  "Direct technical support for capstone & thesis projects",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-6">
              <div className="max-w-md mx-auto lg:ml-auto lg:mr-0 bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-9">
                <h3 className="text-xl font-bold text-slate-900 text-center mb-7">
                  Request your university or research license:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Academic request received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our academic
                      partnerships team will follow up at{" "}
                      <span className="font-medium text-slate-800">
                        {formState.email}
                      </span>{" "}
                      shortly.
                    </p>
                    <Link
                      href="/resources"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Browse Resource Library <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First name *"
                      value={formState.firstName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, firstName: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                      required
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last name *"
                      value={formState.lastName}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, lastName: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                      required
                    />
                    <input
                      type="email"
                      name="email"
                      placeholder="University / institutional email *"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                      required
                    />
                    <input
                      type="text"
                      name="university"
                      placeholder="University / Institution *"
                      value={formState.university}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          university: e.target.value,
                        }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                      required
                    />
                    <input
                      type="tel"
                      name="phoneNumber"
                      placeholder="Phone number *"
                      value={formState.phoneNumber}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          phoneNumber: e.target.value,
                        }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors bg-transparent"
                      required
                    />
                    <select
                      name="role"
                      aria-label="Academic role"
                      value={formState.role}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, role: e.target.value }))
                      }
                      className="w-full border-b border-slate-300 focus:border-indigo-600 py-2.5 text-sm text-slate-700 outline-none transition-colors bg-transparent"
                    >
                      <option value="">Academic role</option>
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>

                    <div className="space-y-3 pt-2">
                      <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600">
                        <input
                          type="checkbox"
                          checked={formState.acknowledgment}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              acknowledgment: e.target.checked,
                            }))
                          }
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                            formState.acknowledgment
                              ? "bg-indigo-600 border-indigo-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {formState.acknowledgment && (
                            <Check className="w-3 h-3 stroke-[3]" />
                          )}
                        </span>
                        <span>
                          Intended for non-commercial academic teaching or
                          research
                        </span>
                      </label>

                      <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600">
                        <input
                          type="checkbox"
                          checked={formState.updates}
                          onChange={(e) =>
                            setFormState((s) => ({
                              ...s,
                              updates: e.target.checked,
                            }))
                          }
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                            formState.updates
                              ? "bg-indigo-600 border-indigo-600 text-white"
                              : "border-slate-300 bg-white"
                          }`}
                        >
                          {formState.updates && (
                            <Check className="w-3 h-3 stroke-[3]" />
                          )}
                        </span>
                        <span>
                          Send me educator toolkits and research case study
                          updates
                        </span>
                      </label>
                    </div>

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
                            Submitting...
                          </>
                        ) : (
                          "Request Academic Access"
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
