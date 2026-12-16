"use client";

import React from "react";
import Link from "next/link";
import {
  Plug,
  Box,
  Clock,
  ArrowRight,
  Code2,
} from "lucide-react";
import IntegrationCapabilitiesSection from "@/components/IntegrationCapabilitiesSection";

export default function IntegrationCapabilitiesClient() {
  return (
    <main className="w-full bg-white text-slate-800 overflow-x-hidden pt-[var(--navbar-height)]">
      {/* 1. 2x2 FEATURE SUB-NAVIGATION GRID */}
      <section
        aria-label="Feature Navigation"
        className="bg-white border-b border-slate-200"
      >
        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
            <Link
              href="/features/artificial-intelligence"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b border-slate-200 md:border-r transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center font-extrabold text-sm shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                Ai
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                SpaceCapture and AI
              </span>
            </Link>

            <Link
              href="/features/omniverse-integration"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 border-b border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Box className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                Omniverse &amp; 3D Digital Twin
              </span>
            </Link>

            <a
              href="#capabilities"
              className="flex items-center gap-4 px-6 py-5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-b md:border-b-0 md:border-r border-slate-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg bg-white text-indigo-600 flex items-center justify-center shrink-0 shadow-xs">
                <Plug className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-semibold tracking-tight">
                Integration Capabilities
              </span>
            </a>

            <Link
              href="/features/timeline"
              className="group flex items-center gap-4 px-6 py-5 bg-white hover:bg-indigo-50/60 text-slate-700 transition-colors"
            >
              <span className="w-10 h-10 rounded-lg border border-indigo-200 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Clock className="w-5 h-5" />
              </span>
              <span className="text-[17px] font-medium tracking-tight group-hover:text-indigo-700 transition-colors">
                Platform Timeline
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. HERO BANNER */}
      <section
        id="capabilities"
        className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-22"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

        <div className="container mx-auto max-w-[1160px] px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-100 mb-6">
            <Code2 className="w-4 h-4" /> Integration Capabilities
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight max-w-4xl mb-6">
            Connect SpaceCapture to Your Enterprise Data, APIs &amp; 3D
            Ecosystem
          </h1>

          <p className="text-base md:text-lg text-blue-50/95 leading-relaxed max-w-3xl mb-10">
            Integrate field inspection captures, Edge AI defect detections, and
            VeritasGraph answers directly with Procore, Autodesk, ERPs, SQL/BI
            warehouses, GIS coordinates, and OpenUSD 3D digital twins.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/request-a-demo"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-indigo-700 text-sm font-bold shadow-lg hover:bg-blue-50 transition-colors"
            >
              Request Integration Walkthrough <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ai-detection-api"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/60 text-white text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Explore REST API Docs
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SHARED ENTERPRISE INTEGRATION CAPABILITIES & ARCHITECTURE TABS */}
      <IntegrationCapabilitiesSection />
    </main>
  );
}
