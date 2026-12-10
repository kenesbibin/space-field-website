"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Video,
  Users,
  Building2,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Clock,
  Globe,
  Sparkles,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested, trackCtaClicked } from "@/lib/analytics";

type EventCategory =
  | "All"
  | "Team Courses"
  | "Live Webinars"
  | "Workshops & Labs"
  | "Custom On-Site";

interface TrainingProgram {
  id: string;
  title: string;
  category: Exclude<EventCategory, "All">;
  format: string;
  duration: string;
  audience: string;
  summary: string;
  topics: string[];
  ctaLabel: string;
  href: string;
}

const PROGRAMS: TrainingProgram[] = [
  {
    id: "field-ai-fundamentals",
    title: "SpaceCapture Field AI & QA/QC Fundamentals",
    category: "Team Courses",
    format: "Live Online Course",
    duration: "2 Half-Days · Instructor-Led",
    audience: "Project Managers, QA/QC Leads, Field Supervisors",
    summary:
      "Master end-to-end digital site inspections — from designing conditional checklists in Visual Form Builder to running offline mobile capture and automated PDF audit reports.",
    topics: [
      "Visual Form Builder & Engagement Flows",
      "Offline Mobile Capture & Sync",
      "Automated Defect Detection & Punch Lists",
    ],
    ctaLabel: "Reserve Team Seat",
    href: "#training-request",
  },
  {
    id: "edge-cv-tuning-workshop",
    title: "Edge Computer Vision & AI Tuning Station Workshop",
    category: "Workshops & Labs",
    format: "Hands-On Technical Lab",
    duration: "90 Minutes · Interactive",
    audience: "VDC Engineers, AI/BIM Specialists, Developers",
    summary:
      "Learn how SpaceCapture runs quantized vision models offline at 30+ FPS, fine-tune custom defect taxonomies in AI Tuning Station, and integrate JSON outputs via REST API.",
    topics: [
      "Bounding Box Tuning & Custom Classes",
      "AI Detection REST API & Webhooks",
      "Procore & Autodesk Integration Patterns",
    ],
    ctaLabel: "Join Workshop",
    href: "#training-request",
  },
  {
    id: "veritasgraph-webinar",
    title: "Hallucination-Free Inspections with VeritasGraph & ISO 9001",
    category: "Live Webinars",
    format: "Live Webinar + Q&A",
    duration: "45 Minutes",
    audience: "Compliance Officers, Structural Engineers, Enterprise IT",
    summary:
      "Discover how VeritasGraph grounds AI answers in your uploaded SOP manuals and site captures with page-level citations and a strict Silence Protocol.",
    topics: [
      "Capture → Knowledge Graph → Cited Answer",
      "Self-Documenting ISO 9001 Audit Trails",
      "Single-Tenant Cloud & On-Premise Hosting",
    ],
    ctaLabel: "Register for Webinar",
    href: "#training-request",
  },
  {
    id: "custom-onsite-bootcamp",
    title: "Custom Corporate & Jobsite Onboarding Bootcamp",
    category: "Custom On-Site",
    format: "Private On-Site or Virtual",
    duration: "Custom Schedule",
    audience: "Enterprise Rollouts, Multi-Site Field Crews",
    summary:
      "Tailored training built around your organization's inspection forms, defect standards, and ERP integrations — delivered directly to your regional field teams.",
    topics: [
      "Custom Form Migration from Paper/PDF",
      "Role-Based Access Control (RBAC) Setup",
      "Live Jobsite Pilot & Executive Reporting",
    ],
    ctaLabel: "Request Custom Training",
    href: "#training-request",
  },
];

const TRAINING_FORMATS = [
  {
    icon: Globe,
    title: "Online Instructor-Led Courses",
    description:
      "Interactive virtual cohorts led by SpaceCapture field engineers, pairing live product walkthroughs with hands-on exercises.",
  },
  {
    icon: Building2,
    title: "Custom On-Site Training",
    description:
      "Dedicated onboarding at your headquarters or project site, tailored to your trade workflows, safety checklists, and IT stack.",
  },
  {
    icon: Video,
    title: "Live Webinars & On-Demand Labs",
    description:
      "Focused 45-minute technical sessions covering Edge AI releases, VeritasGraph compliance, and industry case studies.",
  },
];

const CATEGORIES: EventCategory[] = [
  "All",
  "Team Courses",
  "Live Webinars",
  "Workshops & Labs",
  "Custom On-Site",
];

export default function TrainingEventsClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<EventCategory>("All");
  const [selectedProgram, setSelectedProgram] = useState(
    PROGRAMS[0].title
  );

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
    teamSize: "",
    optInEvents: true,
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredPrograms = useMemo(() => {
    if (selectedCategory === "All") return PROGRAMS;
    return PROGRAMS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectProgram = (title: string) => {
    setSelectedProgram(title);
    const el = document.getElementById("training-request");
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
      setFormError("Please enter a valid work email address.");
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
        projectDetails: `Training & Events Registration | Program: ${selectedProgram}`,
        formType: "SpaceCaptureTraining",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("training_events_registration");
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
            <Calendar className="w-4 h-4" /> Training &amp; Events
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-5">
            SpaceCapture Training Courses, Live Webinars &amp; Workshops
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-9">
            Accelerate field adoption with instructor-led courses, hands-on
            Edge AI workshops, live VeritasGraph webinars, and custom on-site
            onboarding for construction and industrial teams.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#training-request"
              onClick={() =>
                trackCtaClicked("Register for Training", "#training-request")
              }
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Register or Request Training <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/resources/educational-videos"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Watch On-Demand Videos
            </Link>
          </div>
        </div>
      </section>

      {/* 2. TRAINING FORMATS (3-Column Overview) */}
      <section className="bg-slate-50 border-b border-slate-200 py-14">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TRAINING_FORMATS.map((fmt) => {
              const Icon = fmt.icon;
              return (
                <div
                  key={fmt.title}
                  className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center mb-5 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-2">
                    {fmt.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {fmt.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FILTERABLE PROGRAMS & EVENTS */}
      <section className="bg-white py-16 md:py-22">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl md:text-[38px] font-extrabold text-slate-900 tracking-tight mb-3">
                Upcoming Programs &amp;{" "}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Workshops
                </span>
              </h2>
              <p className="text-slate-600 text-base">
                Choose a live session, interactive lab, or private team
                onboarding format.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                        : "bg-slate-50 text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPrograms.map((program) => (
              <div
                key={program.id}
                className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs hover:border-indigo-300 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                      <Sparkles className="w-3.5 h-3.5" />
                      {program.format}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      {program.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {program.title}
                  </h3>
                  <p className="text-xs font-semibold text-purple-600 mb-4">
                    For: {program.audience}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {program.summary}
                  </p>

                  <ul className="space-y-2 mb-8">
                    {program.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectProgram(program.title)}
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-slate-900 hover:bg-indigo-600 text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  {program.ctaLabel} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REGISTRATION & CUSTOM TRAINING FORM */}
      <section
        id="training-request"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24 border-t border-indigo-100"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Book a Training Session or Join an Upcoming Event
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-8">
                Whether you are rolling out SpaceCapture across a single
                jobsite or standardizing QA/QC across multiple regions, our
                training engineers help your team get productive fast.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: Users,
                    title: "Role-Specific Tracks",
                    desc: "Separate sessions for field inspectors, project managers, and API developers.",
                  },
                  {
                    icon: Cpu,
                    title: "Hands-On AI Lab Practice",
                    desc: "Practice defect grading, Voice-to-Tag, and AI Tuning Station live.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Audit & Compliance Readiness",
                    desc: "Configure ISO 9001 templates and VeritasGraph source citations.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-md mx-auto lg:ml-auto lg:mr-0 bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-9">
                <h3 className="text-xl font-bold text-slate-900 text-center mb-7">
                  Register for training or webinars:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      Registration received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. Our training team will
                      send schedule options for{" "}
                      <span className="font-semibold text-slate-800">
                        {selectedProgram}
                      </span>{" "}
                      to {formState.email}.
                    </p>
                    <Link
                      href="/resources/educational-videos"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Explore On-Demand Videos <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Selected Program
                      </label>
                      <select
                        value={selectedProgram}
                        onChange={(e) => setSelectedProgram(e.target.value)}
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        {PROGRAMS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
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
                      placeholder="Company / Organization *"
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
                      <option value="">Estimated team size</option>
                      <option value="1-10">1 – 10 attendees</option>
                      <option value="11-50">11 – 50 attendees</option>
                      <option value="51-200">51 – 200 attendees</option>
                      <option value="200+">200+ enterprise rollout</option>
                    </select>

                    <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-600 pt-2">
                      <input
                        type="checkbox"
                        checked={formState.optInEvents}
                        onChange={(e) =>
                          setFormState((s) => ({
                            ...s,
                            optInEvents: e.target.checked,
                          }))
                        }
                        className="sr-only"
                      />
                      <span
                        className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 transition-colors ${
                          formState.optInEvents
                            ? "bg-indigo-600 border-indigo-600 text-white"
                            : "border-slate-300 bg-white"
                        }`}
                      >
                        {formState.optInEvents && (
                          <Check className="w-3 h-3 stroke-[3]" />
                        )}
                      </span>
                      <span>
                        Notify me about upcoming SpaceCapture webinars and
                        live workshops
                      </span>
                    </label>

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
                          "Submit Registration"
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
