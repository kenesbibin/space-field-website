"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  FileText,
  Download,
  ArrowRight,
  Cpu,
  ShieldCheck,
  Box,
  BookOpen,
  CheckCircle2,
  Loader2,
  Layers,
} from "lucide-react";
import { submitDemoRequest } from "@/app/actions/demoRequest";
import { trackDemoRequested } from "@/lib/analytics";

type PaperTopic =
  | "All"
  | "AI & Computer Vision"
  | "VeritasGraph & Trust"
  | "Digital Twins & BIM"
  | "Operations & Compliance";

interface WhitePaper {
  id: string;
  title: string;
  topic: Exclude<PaperTopic, "All">;
  pages: string;
  summary: string;
  takeaways: string[];
  readHref: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WHITE_PAPERS: WhitePaper[] = [
  {
    id: "edge-cv-field",
    title: "Edge-First Computer Vision in Zero-Connectivity Field Operations",
    topic: "AI & Computer Vision",
    pages: "18 pages · Technical Brief",
    summary:
      "How quantized YOLOv8-Nano and MobileNetV3 architectures deliver 30+ FPS defect detection directly on mobile NPUs without cloud round-trips.",
    takeaways: [
      "Latency & quantization benchmarks (INT8, 7MB footprint)",
      "Offline queuing in tunnels, mines & offshore rigs",
      "REST API JSON payload schemas for enterprise sync",
    ],
    readHref: "/technology/computer-vision",
    icon: Cpu,
  },
  {
    id: "veritasgraph-trust",
    title: "Eliminating AI Hallucinations in Field Audits with VeritasGraph",
    topic: "VeritasGraph & Trust",
    pages: "16 pages · Architecture Paper",
    summary:
      "A technical blueprint for grounding inspection AI in your own SOP manuals and photo captures using GraphRAG, page-level citations, and the Silence Protocol.",
    takeaways: [
      "Capture → Knowledge Graph → Attributed Answer pipeline",
      "Single-tenant isolation vs. public LLM training",
      "Confidence scoring & verifiable audit trails",
    ],
    readHref: "/trust/hallucination-free",
    icon: ShieldCheck,
  },
  {
    id: "digital-twins-openusd",
    title: "An Introduction to Field Digital Twins & OpenUSD Visualization",
    topic: "Digital Twins & BIM",
    pages: "14 pages · Implementation Guide",
    summary:
      "Bridge mobile reality capture, LiDAR point clouds, and AI defect markers with NVIDIA Omniverse and OpenUSD 3D digital twins.",
    takeaways: [
      "Aligning 360° reality captures with BIM geometry",
      "Live defect-pin streaming to 3D viewports",
      "VR stakeholder walkthroughs for remote sites",
    ],
    readHref: "/features/omniverse-integration",
    icon: Box,
  },
  {
    id: "iso-9001-autopilot",
    title: "ISO 9001 Audit Autopilot: Self-Documenting Quality Management",
    topic: "Operations & Compliance",
    pages: "12 pages · Compliance Playbook",
    summary:
      "Learn how timestamped, geo-tagged mobile captures and automated PDF heatmaps replace last-minute audit scrambling with continuous compliance.",
    takeaways: [
      "Mapping ISO 9001 clauses to mobile checklists",
      "Tamper-evident digital sign-offs & evidence logs",
      "Reducing rework by 40% across commercial sites",
    ],
    readHref: "/resources/iso-9001-guide",
    icon: FileText,
  },
  {
    id: "end-of-digital-paper",
    title: "The End of Digital Paper: Active AI vs. Static Inspection Forms",
    topic: "Operations & Compliance",
    pages: "10 pages · Executive Brief",
    summary:
      "Why digitizing clipboards into static PDFs still leaves teams blind — and how active Edge AI plus Engagement Flows close the loop.",
    takeaways: [
      "Hidden costs of manual photo sorting & data entry",
      "Severity-based routing from site photo to punch list",
      "ROI benchmarks across construction & energy teams",
    ],
    readHref: "/blog/end-of-digital-paper",
    icon: Layers,
  },
  {
    id: "academia-research-brief",
    title: "Field AI & Computer Vision in Engineering Education and Research",
    topic: "AI & Computer Vision",
    pages: "12 pages · Academic Guide",
    summary:
      "How civil engineering, construction management, and computer science departments integrate SpaceCapture labs and VeritasGraph into coursework.",
    takeaways: [
      "Student & University Researcher licensing overview",
      "Hands-on AI Tuning Station & Voice-to-Tag labs",
      "Reproducible GraphRAG & vision benchmarking",
    ],
    readHref: "/resources/spacecapture-for-academia",
    icon: BookOpen,
  },
];

const TOPICS: PaperTopic[] = [
  "All",
  "AI & Computer Vision",
  "VeritasGraph & Trust",
  "Digital Twins & BIM",
  "Operations & Compliance",
];

export default function WhitePapersClient() {
  const [selectedTopic, setSelectedTopic] = useState<PaperTopic>("All");
  const [selectedPaper, setSelectedPaper] = useState(WHITE_PAPERS[0].title);

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phoneNumber: "",
  });
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const visiblePapers = useMemo(() => {
    if (selectedTopic === "All") return WHITE_PAPERS;
    return WHITE_PAPERS.filter((p) => p.topic === selectedTopic);
  }, [selectedTopic]);

  const handleRequestPaper = (title: string) => {
    setSelectedPaper(title);
    const el = document.getElementById("whitepaper-form");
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
        projectDetails: `White Paper Download Request | Title: ${selectedPaper}`,
        formType: "SpaceCaptureWhitePaper",
      });

      if (result.success) {
        setSubmitted(true);
        trackDemoRequested("whitepaper_download_form");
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
            <FileText className="w-4 h-4" /> White Papers &amp; Technical Briefs
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mx-auto mb-5">
            Field AI, Computer Vision &amp; Digital Twin White Papers
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mx-auto mb-9">
            Explore architectural deep dives, offline Edge AI benchmarks,
            VeritasGraph citation methodologies, and ISO 9001 quality
            automation playbooks from the SpaceCapture engineering team.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-white text-indigo-700 shadow-md"
                      : "bg-white/15 text-white hover:bg-white/25"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. WHITE PAPERS GRID */}
      <section className="bg-slate-50 py-16 md:py-22 border-b border-slate-200">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visiblePapers.map((paper) => {
              const Icon = paper.icon;
              return (
                <article
                  key={paper.id}
                  className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs hover:border-indigo-300 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {paper.pages}
                      </span>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-600">
                      {paper.topic}
                    </span>

                    <h2 className="text-xl font-bold text-slate-900 mt-2 mb-3 leading-snug">
                      {paper.title}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {paper.summary}
                    </p>

                    <ul className="space-y-2 mb-7 bg-slate-50 rounded-xl p-4 border border-slate-100">
                      {paper.takeaways.map((tk) => (
                        <li
                          key={tk}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <span>{tk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleRequestPaper(paper.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-purple-600 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Request PDF
                    </button>
                    <Link
                      href={paper.readHref}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-indigo-600"
                    >
                      Read Online <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHITE PAPER REQUEST FORM */}
      <section
        id="whitepaper-form"
        className="bg-gradient-to-br from-blue-50/70 via-indigo-50/50 to-purple-50/70 py-16 md:py-24"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 leading-tight mb-6 tracking-tight">
                Download Your Technical White Paper Kit
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Select any publication from our library to receive the full
                technical brief, architecture diagrams, and benchmark tables
                directly from our engineering team.
              </p>

              <ul className="space-y-3 text-[15px] text-slate-700">
                {[
                  "Edge Computer Vision quantization & latency benchmarks",
                  "VeritasGraph GraphRAG & Silence Protocol reference",
                  "ISO 9001 digital audit checklist & ROI templates",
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
                  Get the white paper:
                </h3>

                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-semibold text-slate-900 mb-2">
                      White paper request received
                    </h4>
                    <p className="text-sm text-slate-600 mb-6">
                      Thank you, {formState.firstName}. We&apos;ve logged your
                      request for{" "}
                      <span className="font-semibold text-slate-800">
                        {selectedPaper}
                      </span>{" "}
                      and you can also explore our technical guides online:
                    </p>
                    <Link
                      href="/resources/articles"
                      className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:underline"
                    >
                      Browse Technical Articles{" "}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Selected White Paper
                      </label>
                      <select
                        value={selectedPaper}
                        onChange={(e) => setSelectedPaper(e.target.value)}
                        className="w-full border-b border-slate-300 focus:border-indigo-600 py-2 text-sm text-slate-800 outline-none bg-transparent"
                      >
                        {WHITE_PAPERS.map((p) => (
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
                          "Download White Paper"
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
