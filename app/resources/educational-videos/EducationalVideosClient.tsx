"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Play,
  Film,
  Search,
  ArrowRight,
  GraduationCap,
  Cpu,
  Layers,
  Mic,
  WifiOff,
  ShieldCheck,
  Youtube,
  BookOpen,
} from "lucide-react";

type VideoCategory =
  | "All"
  | "Webinars & AI Demos"
  | "How-To & Walkthroughs"
  | "Workshops & Labs"
  | "Feature Spotlights";

interface LearningVideoItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<VideoCategory, "All">;
  format: "YouTube Demo" | "MP4 / WebM Clip" | "Interactive Lab" | "Guided Walkthrough";
  duration: string;
  youtubeId?: string;
  videoSrc?: string;
  poster?: string;
  href: string;
  linkLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const LEARNING_ITEMS: LearningVideoItem[] = [
  {
    id: "ai-defect-detection-demo",
    title: "AI-Powered Defect Detection: From Site Photo to Task in Seconds",
    description:
      "Watch how SpaceCapture analyzes raw jobsite photos in real time, grades defect severity, and dispatches structured punch-list tasks automatically.",
    category: "Webinars & AI Demos",
    format: "YouTube Demo",
    duration: "2 min",
    youtubeId: "zrLV-rVlh5w",
    poster: "/images/detection-poster.webp",
    href: "/ai-defect-detection",
    linkLabel: "Explore AI Defect Detection",
    icon: Cpu,
  },
  {
    id: "edge-vision-stream",
    title: "Real-Time Computer Vision Bounding Box & Severity Stream",
    description:
      "Inspect continuous frame-by-frame structural crack and surface corrosion detection with confidence scores and bounding-box coordinates.",
    category: "Webinars & AI Demos",
    format: "MP4 / WebM Clip",
    duration: "1 min",
    videoSrc: "/images/detection.webm",
    poster: "/images/detection-poster.webp",
    href: "/ai-detection-api",
    linkLabel: "View AI Detection API",
    icon: Film,
  },
  {
    id: "mobile-capture-walkthrough",
    title: "Mobile Field Capture & Live Office Synchronization",
    description:
      "Step-by-step mobile walkthrough showing how field crews capture site evidence, complete checklists, and sync updates in real time.",
    category: "How-To & Walkthroughs",
    format: "MP4 / WebM Clip",
    duration: "1 min",
    videoSrc: "/videos/hero-phone.mp4",
    poster: "/images/hero-poster.jpg",
    href: "/core-functions",
    linkLabel: "Explore Core Platform",
    icon: Layers,
  },
  {
    id: "lab-ai-tuning",
    title: "Workshop: Customizing Detection Labels in AI Tuning Station",
    description:
      "Hands-on interactive lab for adjusting bounding boxes, correcting model predictions, and tuning custom defect classes without ML code.",
    category: "Workshops & Labs",
    format: "Interactive Lab",
    duration: "Self-paced",
    href: "/lab/ai-tuning",
    linkLabel: "Launch AI Tuning Lab",
    icon: Cpu,
  },
  {
    id: "lab-voice-tag",
    title: "How-To: Hands-Free Site Documentation with Voice-to-Tag",
    description:
      "Learn how inspectors dictate field findings on noisy jobsites and automatically convert speech into structured, severity-tagged tasks.",
    category: "How-To & Walkthroughs",
    format: "Interactive Lab",
    duration: "Self-paced",
    href: "/lab/voice-tag",
    linkLabel: "Try Voice-to-Tag Lab",
    icon: Mic,
  },
  {
    id: "lab-offline-sync",
    title: "How-To: Capturing & Syncing Inspections in Zero-Connectivity Zones",
    description:
      "See how offline-first local storage queues high-resolution captures and runs Edge AI inference in basements, tunnels, and offshore sites.",
    category: "How-To & Walkthroughs",
    format: "Interactive Lab",
    duration: "Self-paced",
    href: "/lab/offline-sync",
    linkLabel: "Try Offline Sync Lab",
    icon: WifiOff,
  },
  {
    id: "veritasgraph-workshop",
    title: "Session: Capture → Knowledge Graph → Cited Answer (VeritasGraph)",
    description:
      "Walk through how SpaceCapture grounds AI answers in your uploaded SOP manuals and site captures with page-level citations.",
    category: "Workshops & Labs",
    format: "Guided Walkthrough",
    duration: "5 min",
    href: "/how-it-works",
    linkLabel: "View Pipeline Guide",
    icon: BookOpen,
  },
  {
    id: "visual-form-builder-spotlight",
    title: "Spotlight: Building Conditional Checklists in Visual Form Builder",
    description:
      "Design no-code inspection templates with mandatory photo proof, trade sign-offs, and automated PDF report generation.",
    category: "Feature Spotlights",
    format: "Guided Walkthrough",
    duration: "4 min",
    href: "/visual-form-builder",
    linkLabel: "Explore Form Builder",
    icon: Layers,
  },
  {
    id: "iso-9001-spotlight",
    title: "Spotlight: Self-Documenting ISO 9001 Quality Audits",
    description:
      "Learn how timestamped captures, privacy scrubbing, and VeritasGraph traceability keep quality management systems audit-ready.",
    category: "Feature Spotlights",
    format: "Guided Walkthrough",
    duration: "5 min",
    href: "/resources/iso-9001-guide",
    linkLabel: "Read ISO 9001 Guide",
    icon: ShieldCheck,
  },
];

const CATEGORIES: VideoCategory[] = [
  "All",
  "Webinars & AI Demos",
  "How-To & Walkthroughs",
  "Workshops & Labs",
  "Feature Spotlights",
];

export default function EducationalVideosClient() {
  const [selectedCategory, setSelectedCategory] = useState<VideoCategory>("All");
  const [query, setQuery] = useState("");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [featuredPlaying, setFeaturedPlaying] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEARNING_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <main className="w-full bg-white text-slate-800 overflow-x-hidden pt-[var(--navbar-height)]">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-22">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-5">
                <Film className="w-4 h-4" /> Educational Videos &amp; Tutorials
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-5">
                Learn SpaceCapture Through Video Demos &amp; Guided Labs
              </h1>

              <p className="text-base md:text-lg text-blue-50/95 leading-relaxed mb-8">
                Master mobile field capture, Edge AI defect detection,
                VeritasGraph source citations, and automated reporting with
                practical video walkthroughs and hands-on training labs.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.youtube.com/@SpaceCapture_AI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-indigo-700 text-xs font-bold uppercase tracking-wider shadow-lg hover:bg-blue-50 transition-colors"
                >
                  <Youtube className="w-4 h-4" /> YouTube Channel
                </a>
                <Link
                  href="/resources/spacecapture-for-academia"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/50 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
                >
                  <GraduationCap className="w-4 h-4" /> Academia Program
                </Link>
              </div>
            </div>

            {/* Featured Video Card */}
            <div className="lg:col-span-6">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 shadow-2xl border border-white/20">
                {featuredPlaying ? (
                  <iframe
                    src="https://www.youtube.com/embed/zrLV-rVlh5w?autoplay=1"
                    title="AI-Powered Defect Detection: From Site Photo to Task in Seconds | SpaceCapture"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : (
                  <>
                    <Image
                      src="/images/detection-poster.webp"
                      alt="Featured SpaceCapture AI Defect Detection walkthrough"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 flex flex-col items-center justify-center p-6 text-center">
                      <button
                        type="button"
                        onClick={() => setFeaturedPlaying(true)}
                        aria-label="Play featured SpaceCapture AI tutorial"
                        className="w-16 h-16 rounded-full border-2 border-white bg-indigo-600/80 hover:bg-indigo-600 text-white flex items-center justify-center transition-all hover:scale-105 cursor-pointer shadow-lg"
                      >
                        <Play className="w-7 h-7 fill-white ml-1" />
                      </button>
                      <span className="mt-4 text-xs font-bold uppercase tracking-widest text-white">
                        Featured: From Site Photo to Task in Seconds
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER & SEARCH BAR */}
      <section className="bg-slate-50 border-b border-slate-200 py-8">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Browse Videos, Demos &amp; Interactive Labs
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Showing {filteredItems.length} of {LEARNING_ITEMS.length}{" "}
                learning resources
              </p>
            </div>

            <label className="flex items-center gap-3 w-full md:w-80 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="sr-only">Search videos and tutorials</span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tutorials, AI labs, topics..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
              />
            </label>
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
                      : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. VIDEO & TRAINING GRID */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          {filteredItems.length === 0 ? (
            <div className="text-center py-16 rounded-2xl border border-dashed border-slate-300 bg-slate-50">
              <p className="text-lg font-semibold text-slate-800 mb-2">
                No matching videos or labs found
              </p>
              <p className="text-sm text-slate-500 mb-6">
                Try clearing your search or selecting &ldquo;All&rdquo;
                categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="px-6 py-2.5 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredItems.map((item) => {
                const Icon = item.icon;
                const isPlaying = playingId === item.id;
                const hasPlayableVideo = !!(item.youtubeId || item.videoSrc);

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:border-indigo-300 hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      {/* Media / Preview Header */}
                      <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                        {isPlaying && item.youtubeId ? (
                          <iframe
                            src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1`}
                            title={item.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="w-full h-full"
                          />
                        ) : isPlaying && item.videoSrc ? (
                          <video
                            src={item.videoSrc}
                            controls
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : item.poster ? (
                          <>
                            <Image
                              src={item.poster}
                              alt={item.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                              {hasPlayableVideo && (
                                <button
                                  type="button"
                                  onClick={() => setPlayingId(item.id)}
                                  aria-label={`Play ${item.title}`}
                                  className="w-12 h-12 rounded-full bg-white/95 hover:bg-indigo-600 text-indigo-600 hover:text-white flex items-center justify-center shadow-lg transition-all hover:scale-110 cursor-pointer"
                                >
                                  <Play className="w-5 h-5 fill-current ml-0.5" />
                                </button>
                              )}
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 flex flex-col items-center justify-center p-6 text-center text-white">
                            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center mb-3 text-indigo-300">
                              <Icon className="w-6 h-6" />
                            </div>
                            <span className="text-[11px] font-bold uppercase tracking-widest text-indigo-200">
                              {item.format}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
                            {item.category}
                          </span>
                          <span className="text-xs font-medium text-slate-400">
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-slate-900 leading-snug mb-2.5 group-hover:text-indigo-600 transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 hover:text-purple-600 transition-colors"
                      >
                        {item.linkLabel} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      {hasPlayableVideo && !isPlaying && (
                        <button
                          type="button"
                          onClick={() => setPlayingId(item.id)}
                          className="text-xs font-semibold text-slate-500 hover:text-indigo-600 cursor-pointer"
                        >
                          Watch
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. BOTTOM TRAINING & DEMO CALLOUT */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 py-16 border-t border-indigo-100">
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6">
          <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-3">
                Want a live walkthrough tailored to your jobsite?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Book a 1-on-1 session with our field engineering team or explore
                our Help &amp; Documentation center for step-by-step setup
                guides.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/request-a-demo"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 transition-all"
              >
                Request Live Demo <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/help"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-600 hover:border-indigo-400 text-white text-sm font-semibold transition-colors"
              >
                Help &amp; Docs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
