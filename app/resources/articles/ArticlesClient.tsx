"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  ArrowRight,
  FileText,
  Cpu,
  ShieldCheck,
  Building2,
  Layers,
  TrendingUp,
  GraduationCap,
} from "lucide-react";

export type ArticleFormat =
  | "Technical Paper"
  | "Architecture Guide"
  | "Case Study"
  | "Compliance Guide"
  | "Field Guide";

export interface ResourceArticle {
  id: string;
  title: string;
  summary: string;
  industry: string;
  format: ArticleFormat;
  readTime: string;
  href: string;
  featured?: boolean;
}

const ARTICLES: ResourceArticle[] = [
  {
    id: "edge-cv-architecture",
    title: "Inside the Eye: Edge-First Computer Vision for Field Inspections",
    summary:
      "Technical deep dive into quantized YOLOv8-Nano and MobileNetV3 backbones delivering 30+ FPS offline defect detection on mobile NPUs with 18ms latency.",
    industry: "Computer Vision & Edge AI",
    format: "Technical Paper",
    readTime: "8 min read",
    href: "/technology/computer-vision",
    featured: true,
  },
  {
    id: "veritasgraph-grounding",
    title: "Capture → Knowledge Graph → Attributed Answer with VeritasGraph",
    summary:
      "How SpaceCapture ingests photos, 360° scans, and SOP manuals into a structured GraphRAG pipeline where every AI answer cites its primary source.",
    industry: "GraphRAG & Trust",
    format: "Architecture Guide",
    readTime: "7 min read",
    href: "/how-it-works",
    featured: true,
  },
  {
    id: "hallucination-free-ai",
    title: "We Don't Guess. We Cite: Eliminating AI Hallucinations in Audits",
    summary:
      "Examining the Silence Protocol, page-level manual citations, and single-tenant grounding that prevent fabricated torque specs or missed defects.",
    industry: "GraphRAG & Trust",
    format: "Technical Paper",
    readTime: "6 min read",
    href: "/trust/hallucination-free",
  },
  {
    id: "vertex-rework-case-study",
    title: "How Vertex Builders Reduced Site Rework by 40% Using AI Detection",
    summary:
      "Field study detailing how automated daily photo analysis and early defect flagging saved 12 hours per week per project manager across commercial sites.",
    industry: "Case Studies & ROI",
    format: "Case Study",
    readTime: "5 min read",
    href: "/blog/reduce-rework-ai-case-study",
  },
  {
    id: "offshore-predictive",
    title: "Reactive to Predictive: Catching Mechanical Failure with Offline AI",
    summary:
      "How an offshore energy operator eliminated paper reporting delays in zero-connectivity zones using real-time on-device anomaly detection.",
    industry: "Oil, Gas & Utilities",
    format: "Case Study",
    readTime: "6 min read",
    href: "/resources/case-study-reactive-to-predictive",
  },
  {
    id: "bridge-crack-detection",
    title: "Automated Crack Detection and Audit Reporting on Civil Bridges",
    summary:
      "Combining high-resolution visual capture with human-reviewed AI findings to map structural cracks, spalling, and corrosion into audit-ready PDFs.",
    industry: "Infrastructure & Bridges",
    format: "Technical Paper",
    readTime: "6 min read",
    href: "/crack-detection-on-bridges",
  },
  {
    id: "iso-9001-autopilot",
    title: "ISO 9001 Audit Autopilot: Self-Documenting Quality Management",
    summary:
      "A practical framework for turning timestamped, geo-tagged field captures and digital sign-offs into continuous ISO 9001 compliance evidence.",
    industry: "Construction & QA/QC",
    format: "Compliance Guide",
    readTime: "7 min read",
    href: "/resources/iso-9001-guide",
  },
  {
    id: "ai-vs-manual",
    title: "AI vs. Manual Inspections in Construction: Cost & Accuracy Analysis",
    summary:
      "Quantitative comparison of inspection speed, defect recall, and rework cost between manual clipboard audits and AI-assisted mobile capture.",
    industry: "Construction & QA/QC",
    format: "Field Guide",
    readTime: "5 min read",
    href: "/blog/ai-vs-manual-inspections",
  },
  {
    id: "cv-jobsite-safety",
    title: "How Computer Vision Reduces Jobsite Risk and Improves PPE Safety",
    summary:
      "Deploying automated visual checks for missing guardrails, PPE compliance, and hazard zones before minor oversights become safety incidents.",
    industry: "Construction & QA/QC",
    format: "Field Guide",
    readTime: "5 min read",
    href: "/blog/computer-vision-risk",
  },
  {
    id: "end-of-digital-paper",
    title: "The End of Digital Paper: Active AI in Field Operations",
    summary:
      "Why static PDF forms alone fail field teams and how computer-vision-verified workflows close the gap between site capture and office action.",
    industry: "Mobile & Offline Ops",
    format: "Field Guide",
    readTime: "6 min read",
    href: "/blog/end-of-digital-paper",
  },
  {
    id: "bim-reality-comparison",
    title: "Bridging BIM Models and Site Reality with Visual Capture",
    summary:
      "Using structured 360° walkthroughs and AI progress tracking to detect as-built deviations early against design intent.",
    industry: "Construction & QA/QC",
    format: "Architecture Guide",
    readTime: "6 min read",
    href: "/blog/bim-reality-comparison",
  },
  {
    id: "predictive-maintenance-study",
    title: "Cutting Inspection Time by 40% with AI Predictive Maintenance",
    summary:
      "How automated telemetry parsing and mobile field routing streamline preventive repairs across distributed equipment fleets.",
    industry: "Case Studies & ROI",
    format: "Case Study",
    readTime: "5 min read",
    href: "/blog/predictive-maintenance",
  },
];

const INDUSTRIES = [
  "All",
  "Computer Vision & Edge AI",
  "GraphRAG & Trust",
  "Construction & QA/QC",
  "Oil, Gas & Utilities",
  "Infrastructure & Bridges",
  "Mobile & Offline Ops",
  "Case Studies & ROI",
];

function getFormatIcon(format: ArticleFormat) {
  switch (format) {
    case "Technical Paper":
      return Cpu;
    case "Architecture Guide":
      return Layers;
    case "Case Study":
      return TrendingUp;
    case "Compliance Guide":
      return ShieldCheck;
    default:
      return FileText;
  }
}

export default function ArticlesClient() {
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [query, setQuery] = useState("");

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesIndustry =
        selectedIndustry === "All" || article.industry === selectedIndustry;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q) ||
        article.industry.toLowerCase().includes(q) ||
        article.format.toLowerCase().includes(q);
      return matchesIndustry && matchesQuery;
    });
  }, [selectedIndustry, query]);

  return (
    <main className="w-full bg-white text-slate-800 overflow-x-hidden pt-[var(--navbar-height)]">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-22">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-6">
            <BookOpen className="w-4 h-4" /> Technical Articles &amp; Research
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-5">
            Field AI Articles, Technical Papers &amp; Case Studies
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-8">
            Browse architecture deep dives, Edge Computer Vision benchmarks,
            VeritasGraph research, and industry-proven case studies across
            construction, energy, and civil infrastructure.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/resources/spacecapture-for-academia"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-indigo-700 text-xs font-bold uppercase tracking-wider shadow-md hover:bg-blue-50 transition-colors"
            >
              <GraduationCap className="w-4 h-4" /> SpaceCapture for Academia
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/50 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
            >
              Field Operations Blog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. FILTER & SEARCH BAR */}
      <section className="bg-slate-50 border-b border-slate-200 py-8">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Filter by Industry &amp; Research Topic
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Showing {filteredArticles.length} of {ARTICLES.length}{" "}
                publications
              </p>
            </div>

            <label className="flex items-center gap-3 w-full md:w-80 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="sr-only">Search articles</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search papers, topics, industries..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((industry) => {
              const active = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setSelectedIndustry(industry)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ARTICLES & PAPERS GRID */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16 rounded-2xl border border-dashed border-slate-300 bg-slate-50">
              <p className="text-lg font-semibold text-slate-800 mb-2">
                No matching articles found
              </p>
              <p className="text-sm text-slate-500 mb-6">
                Try clearing your search query or selecting &ldquo;All&rdquo;
                topics.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedIndustry("All");
                  setQuery("");
                }}
                className="px-6 py-2.5 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredArticles.map((article) => {
                const FormatIcon = getFormatIcon(article.format);
                return (
                  <Link
                    key={article.id}
                    href={article.href}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs hover:border-indigo-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                          <FormatIcon className="w-3.5 h-3.5" />
                          {article.format}
                        </span>
                        <span className="text-xs font-medium text-slate-400">
                          {article.readTime}
                        </span>
                      </div>

                      <p className="text-[11px] font-bold uppercase tracking-wider text-purple-600 mb-2">
                        {article.industry}
                      </p>

                      <h3 className="text-lg font-bold text-slate-900 leading-snug mb-3 group-hover:text-indigo-600 transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed mb-6">
                        {article.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-indigo-600">
                      <span>Read Publication</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. BOTTOM ACADEMIC & DEMO CALLOUT */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 py-16 border-t border-indigo-100">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-300 mb-3">
                <Building2 className="w-4 h-4" /> Explore SpaceCapture in Practice
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                Ready to see Edge AI &amp; VeritasGraph on your own site?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Request a tailored walkthrough with our engineering team or
                explore free academic access for university research and
                classrooms.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all"
              >
                Request a Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/resources/spacecapture-for-academia"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-600 hover:border-indigo-400 text-white text-sm font-semibold transition-colors"
              >
                Academia Program
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
