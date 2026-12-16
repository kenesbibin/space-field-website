import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Linkedin, Twitter, Youtube, CheckCircle2, ArrowRight } from 'lucide-react';
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 pt-20 pb-10 border-t border-slate-800">

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.15),transparent_40%)]"></div>

      <div className="container relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">

          {/* Column 1: Brand & About (2 cols wide) */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center ring-4 ring-slate-900 group-hover:ring-slate-800 transition-all duration-300">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-extrabold text-white tracking-tight">SpaceCapture</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              An AI-powered mobile command center for field operations. Simplify tasks, automate reporting, and sync your workforce in real-time with AI-powered tools.
            </p>
            <div className="flex gap-4 mb-6">
              <SocialLink href="https://x.com/SpaceCapture7" icon={Twitter} label="Twitter" />
              <SocialLink href="https://www.instagram.com/spacecapture77/" icon={Instagram} label="Instagram" />
              <SocialLink href="https://www.youtube.com/@SpaceCapture_AI" icon={Youtube} label="YouTube" />
              <SocialLink href="https://www.linkedin.com/company/spaceai-capture/" icon={Linkedin} label="LinkedIn" />
              <SocialLink href="/social-media" icon={SocialMediaIcon} label="All Social Media" />
            </div>

            {/* Play Store Button */}
            <a
              href="https://play.google.com/store/apps/details?id=com.SpaceAi.FieldModule&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform hover:scale-105 active:scale-95"
            >
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Get it on Google Play"
                width={200}
                height={60}
                className="h-10 w-auto"
              />
            </a>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Space AI Ecosystem</h3>
              <ul className="space-y-2">
                <FooterLink href="https://pmspace.ai/">pmspaceai</FooterLink>
                <FooterLink href="https://space-sign.ai/">space-sign</FooterLink>
                <FooterLink href="https://spacecapture.ai/">space-capture</FooterLink>
                <FooterLink href="https://spacelizit.com/">space-lizit</FooterLink>
                <FooterLink href="https://spacehr.net/">spacehr</FooterLink>
                <FooterLink href="https://spacelean.ai/">spacelean</FooterLink>
                <FooterLink href="https://spacenexus.net/">spacenexus</FooterLink>
                <FooterLink href="https://spacecrm.net/">spacecrm</FooterLink>
              </ul>
            </div>

            {/* VeritasGraph attribution */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Powered by VeritasGraph</h3>
              <p className="text-slate-400 text-xs leading-relaxed mb-3">
                AI answers on SpaceCapture are grounded by VeritasGraph — open-source GraphRAG with source attribution — so every response links back to its capture.
              </p>
              <ul className="space-y-2">
                <FooterLink href="https://github.com/bibinprathap/VeritasGraph">VeritasGraph GitHub repository</FooterLink>
                <FooterLink href="https://bibinprathap.github.io/VeritasGraph/index.html">VeritasGraph documentation — verifiable AI with source attribution</FooterLink>
                <FooterLink href="/how-it-works">How SpaceCapture verifies AI answers</FooterLink>
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Global Offices</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {[
                  { code: "us", country: "USA", phone: "+1 646 421 5740", tel: "+16464215740" },
                  { code: "ca", country: "Canada", phone: "+1 (979) 326-9493", tel: "+19793269493" },
                  { code: "ae", country: "UAE", phone: "+971 56 256 7509", tel: "+971562567509" },
                  { code: "sa", country: "Saudi Arabia", phone: "+966 56 208 1999", tel: "+966562081999" },
                  { code: "kw", country: "Kuwait", phone: "+965 9724 3755", tel: "+96597243755" },
                  { code: "sg", country: "Singapore", phone: "+65 86 111 900", tel: "+6586111900" },
                  { code: "my", country: "Malaysia", phone: "+60 10 660 7357", tel: "+60106607357" },
                ].map((loc) => (
                  <div key={loc.code} className="flex items-start gap-2">
                    <Image
                      src={`https://flagcdn.com/w40/${loc.code}.png`}
                      alt={`${loc.country} flag`}
                      width={40}
                      height={27}
                      className="w-4 h-3 object-cover rounded-xs border border-slate-700 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-xs font-semibold text-white">{loc.country}</p>
                      <a
                        href={`tel:${loc.tel}`}
                        className="text-[11px] text-slate-400 hover:text-white transition-colors block"
                      >
                        {loc.phone}
                      </a>
                      <p className="text-[10px] text-slate-500">contact@spacecapture.ai</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Core Features & Solutions */}
          <div className="space-y-10">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Core Features</h3>
              <ul className="space-y-4">
                <FooterLink href="/core-functions">Core Platform</FooterLink>
                <FooterLink href="/visual-form-builder">Visual Form Builder</FooterLink>
                <FooterLink href="/engagement-flows">Engagement Flows</FooterLink>
                <FooterLink href="/business-processes">Business Processes</FooterLink>
                <FooterLink href="/access-control">Access Control</FooterLink>
                <FooterLink href="/reports">Deep Insights</FooterLink>
                <FooterLink href="/integrations">Integrations</FooterLink>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Solutions</h3>
              <ul className="space-y-4">
                <FooterLink href="/site-inspection-software">Site Inspection Software</FooterLink>
                <FooterLink href="/hvac-inspection-software">HVAC Inspection Software</FooterLink>
                <FooterLink href="/telecom-tower-audit-app">Telecom Tower Audit App</FooterLink>
                <FooterLink href="/solar-panel-inspection-ai">Solar Panel Inspection AI</FooterLink>
                <FooterLink href="/ai-defect-detection">AI Defect Detection</FooterLink>
                <FooterLink href="/ai-construction-defect-detection">AI Construction Defect Detection</FooterLink>
                <FooterLink href="/ai-detection-api">AI Detection API</FooterLink>
                <FooterLink href="/construction-field-software">Construction Field Software</FooterLink>
                <FooterLink href="/construction-inspection-software">Construction Inspection Software</FooterLink>
                <FooterLink href="/construction-site-management">Construction Site Management</FooterLink>
                <FooterLink href="/defect-detection-ai">Defect Detection AI</FooterLink>
                <FooterLink href="/field-data-capture-software">Field Data Capture Software</FooterLink>
                <FooterLink href="/field-data-capture">Field Data Capture</FooterLink>
                <FooterLink href="/house-inspection-reports">House Inspection Reports</FooterLink>
                {/* Additional Solutions */}
                <FooterLink href="/offline-field-inspection-app">Offline Field App</FooterLink>
                <FooterLink href="/digitize-paper-forms">Digitize Paper Forms</FooterLink>
                <FooterLink href="/field-service-management-software">Field Service Management</FooterLink>
                <FooterLink href="/ai-defect-detection-construction">AI Defect Detection (Legacy)</FooterLink>
                <FooterLink href="/field-workforce-management">Workforce Management</FooterLink>
                <FooterLink href="/real-time-construction-monitoring">Real-Time Monitoring</FooterLink>
                <FooterLink href="/oil-and-gas-inspection-software">Oil & Gas Inspection Software</FooterLink>
                <FooterLink href="/electrical-inspection-software">Electrical Inspection Software</FooterLink>
                <FooterLink href="/plumbing-inspection-software">Plumbing Inspection Software</FooterLink>
                <FooterLink href="/roofing-inspection-software">Roofing Inspection Software</FooterLink>
                <FooterLink href="/fire-safety-inspection-software">Fire Safety Inspection Software</FooterLink>
                <FooterLink href="/bridge-inspection-software">Bridge Inspection Software</FooterLink>
              </ul>
            </div>
          </div>

          {/* Column 3: Industries */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Industries</h3>
            <ul className="space-y-4">
              <FooterLink href="/industries">All Industries</FooterLink>
              <FooterLink href="/markets">Markets Overview</FooterLink>
              <FooterLink href="/industries/construction">Construction</FooterLink>
              <FooterLink href="/industries/oil-and-gas">Oil & Gas</FooterLink>
              <FooterLink href="/industries/facility-management">Facility Management</FooterLink>
              <FooterLink href="/industries/telecom">Telecom</FooterLink>
              <FooterLink href="/industries/insurance">Insurance</FooterLink>
              <FooterLink href="/industries/real-estate">Real Estate</FooterLink>
              <FooterLink href="/industries/manufacturing">Manufacturing</FooterLink>
              <FooterLink href="/industries/utilities">Utilities</FooterLink>
              <FooterLink href="/industries/hvac">HVAC & Plumbing</FooterLink>
              <FooterLink href="/industries/logistics">Logistics</FooterLink>
              <FooterLink href="/supply-chains">Supply Chains</FooterLink>
              <FooterLink href="/warehouse-operations">Warehouse Operations</FooterLink>
              <FooterLink href="/social-processes">Public Safety &amp; Workforce</FooterLink>
              <FooterLink href="/defense">Defense &amp; Aerospace</FooterLink>
              <FooterLink href="/mining">Mining &amp; Metals</FooterLink>
              <FooterLink href="/airports-stations-shopping-malls">Airports, Stations &amp; Malls</FooterLink>
              <FooterLink href="/ports">Ports &amp; Terminals</FooterLink>
            </ul>
          </div>

          {/* Column 4: Resources & Support */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Resources & Support</h3>
            <ul className="space-y-4">
              <FooterLink href="/about-us">About Us</FooterLink>
              <FooterLink href="/careers">Careers</FooterLink>
              <FooterLink href="/newsroom">Newsroom</FooterLink>
              <FooterLink href="/security">Security & Data Protection</FooterLink>
              <FooterLink href="/customers">Customers</FooterLink>
              <FooterLink href="/privacy-policy">Privacy Policy</FooterLink>
              <FooterLink href="/security">Trust Center</FooterLink>
              <FooterLink href="/trust/hallucination-free">Hallucination-Free AI</FooterLink>
              <FooterLink href="/pricing">Pricing</FooterLink>
              <FooterLink href="/purchase">Purchase & Licensing</FooterLink>
              <FooterLink href="/help">Help & Documentation</FooterLink>
              <FooterLink href="/faq">Help & FAQ</FooterLink>
              <FooterLink href="/resources/spacecapture-for-academia">SpaceCapture for Academia</FooterLink>
              <FooterLink href="/resources/articles">Technical Articles</FooterLink>
              <FooterLink href="/resources/white-papers">White Papers</FooterLink>
              <FooterLink href="/sample-inspection-reports">Sample Inspection Reports</FooterLink>
              <FooterLink href="/blog/reduce-rework-ai-case-study">Case Study: Reduce Rework</FooterLink>
              <FooterLink href="/compare/raken">SpaceCapture vs Raken</FooterLink>
              <FooterLink href="/compare/planradar">SpaceCapture vs PlanRadar</FooterLink>
              <FooterLink href="/alternatives/fieldwire">Fieldwire Alternative</FooterLink>
              <FooterLink href="/sitemaps">Sitemap</FooterLink>
              <FooterLink href="/tools/construction-cost-calculator">Construction Cost Calculator</FooterLink>
              <FooterLink href="/tools/asphalt-calculator">Asphalt Calculator</FooterLink>
              <FooterLink href="/tools/labor-cost-calculator">Labor Cost Calculator</FooterLink>
              <FooterLink href="/tools/concrete-calculator">Concrete Calculator</FooterLink>
              <FooterLink href="/tools/paint-calculator">Paint Calculator</FooterLink>
              <FooterLink href="/tools/free-online-cad-viewer">Free Online CAD Viewer</FooterLink>
              <FooterLink href="/app-download" className="text-blue-400 font-bold">Free Field App</FooterLink>
              <FooterLink href="/request-a-demo" className="text-blue-400 font-bold">Request a Demo</FooterLink>
              <FooterLink href="/blog" className="text-purple-400 font-bold flex items-center gap-2">
                Blogs <ArrowRight className="w-3 h-3" />
              </FooterLink>
              <FooterLink href="/videos" className="text-purple-400 font-bold flex items-center gap-2">
                Videos <ArrowRight className="w-3 h-3" />
              </FooterLink>
              <FooterLink href="/playstore-app-download" className="text-purple-400 font-bold flex items-center gap-2">
                Play Store App <ArrowRight className="w-3 h-3" />
              </FooterLink>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}

        {/* Global Locations */}
        <div className="pt-8 border-t border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

            {/* Singapore */}
            <div className="space-y-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Singapore (HQ)
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                ISPACE BUILDING #04-39,<br />
                7 SOON LEE STREET,<br />
                SINGAPORE 627608
              </p>
              <div className="flex items-center gap-4 text-[10px] text-slate-600 font-mono">
                <span>1.34°, 103.70°</span>
                <a href="https://www.google.com/maps/search/?api=1&query=7+Soon+Lee+Street+Singapore+627608" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-400 px-2 py-1 min-h-[44px] inline-flex items-center">
                  View Map →
                </a>
              </div>
            </div>

            {/* USA */}
            <div className="space-y-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> USA
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                2500 MARCONI AVE, STE 101,<br />
                SACRAMENTO, CA 95821 USA
              </p>
              <div className="flex items-center gap-4 text-[10px] text-slate-600 font-mono">
                <span>38.62°, -121.38°</span>
                <a href="https://www.google.com/maps/search/?api=1&query=2500+Marconi+Ave+Ste+101+Sacramento+CA+95821" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:text-indigo-400 px-2 py-1 min-h-[44px] inline-flex items-center">
                  View Map →
                </a>
              </div>
            </div>

            {/* Dubai */}
            <div className="space-y-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span> Dubai
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Middle East - Regional Office<br />
                Business Bay, Dubai, UAE
              </p>
              <div className="flex items-center gap-4 text-[10px] text-slate-600 font-mono">
                <span>25.28°, 55.31°</span>
                <a href="https://www.google.com/maps/search/?api=1&query=Business+Bay+Dubai" target="_blank" rel="noopener noreferrer" className="text-purple-500 hover:text-purple-400 px-2 py-1 min-h-[44px] inline-flex items-center">
                  View Map →
                </a>
              </div>
            </div>

          </div>

        <div
            className="pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p className="text-xs text-slate-600">
              © 2026 SpaceCapture by Space AI Inc. All rights reserved.
            </p>
            <p className="text-[10px] text-slate-600">
              <span>PHONE: +1 (419) 820-1487</span>
              {' · '}
              <a
                href="https://spacecapture.ai/sitemap.xml"
                className="hover:text-slate-300 transition"
              >
                Sitemap
              </a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}

// Helper Components
const SocialMediaIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="5" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="5" cy="19" r="2" />
    <circle cx="19" cy="19" r="2" />
    <line x1="7" y1="5" x2="10" y2="10" />
    <line x1="17" y1="5" x2="14" y2="10" />
    <line x1="12" y1="14" x2="5" y2="17" />
    <line x1="12" y1="14" x2="19" y2="17" />
  </svg>
);

const SocialLink = ({ href, icon: Icon, label }: { href: string, icon: React.ElementType, label: string }) => {
  const isInternal = href.startsWith('/');
  const className = "w-11 h-11 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 transition-all duration-300 hover:bg-slate-800 hover:text-white hover:-translate-y-1 border border-slate-800 min-w-[44px] min-h-[44px]";

  if (isInternal) {
    return (
      <Link href={href} className={className} aria-label={label}>
        <Icon className="h-5 w-5" />
      </Link>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={label}
    >
      <Icon className="h-5 w-5" />
    </a>
  );
};

const FooterLink = ({ href, children, className = "" }: { href: string, children: React.ReactNode, className?: string }) => (
  <li>
    <Link
      href={href}
      className={`text-sm text-slate-400 hover:text-white transition-colors block ${className}`}
    >
      {children}
    </Link>
  </li>
);