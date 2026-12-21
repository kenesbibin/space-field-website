"use client";

import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Camera,
  Phone,
  Hammer,
  Wifi,
  Wrench,
  Factory,
  Truck,
  Droplets,
  HardHat,
  Zap,
  Layout,
  Palette,
  Users,
  GitBranch,
  Lock,
  BarChart3,
  Plug,
  Server,
  BrainIcon,
  Mail,
  Check,
  Copy,
  Globe,
  ShieldCheck,
  Building2,
  Ruler,
  ScanSearch,
  FileText,
  MessageSquare,
  BookOpenCheck,
  Scale,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import NextImage from "next/image";
import { useLanguage, type SiteLanguage } from "@/components/TranslationProvider";


// --- Configuration Data ---
const industriesItems = [
  {
    name: "All Industries",
    href: "/industries",
    icon: Building2,
    description: "Browse field inspection workflows by industry.",
  },
  {
    name: "Markets Overview",
    href: "/markets",
    icon: Globe,
    description: "Explore all market segments powered by SpaceCapture.",
  },
  {
    name: "Construction",
    href: "/industries/construction",
    icon: Hammer,
    description: "Manage sites and crews efficiently.",
  },
  {
    name: "Insurance & Claims",
    href: "/industries/insurance",
    icon: ShieldCheck,
    description: "Remote adjusting & fraud prevention.",
  },
  {
    name: "Real Estate",
    href: "/industries/real-estate",
    icon: Building2,
    description: "Virtual tours & investor updates.",
  },
  {
    name: "Utilities & Energy",
    href: "/industries/utilities",
    icon: Zap,
    description: "Grid maintenance and inspections.",
  },
  {
    name: "Telecommunications",
    href: "/industries/telecom",
    icon: Wifi,
    description: "Field service for network infra.",
  },
  {
    name: "HVAC & Plumbing",
    href: "/industries/hvac",
    icon: Wrench,
    description: "Dispatch and repair tracking.",
  },
  {
    name: "Manufacturing",
    href: "/industries/manufacturing",
    icon: Factory,
    description: "Equipment maintenance logs.",
  },
  {
    name: "Logistics",
    href: "/industries/logistics",
    icon: Truck,
    description: "Fleet and delivery operations.",
  },
  {
    name: "Supply Chains",
    href: "/supply-chains",
    icon: Truck,
    description: "Warehouse audits, material QA, and network twins.",
  },
  {
    name: "Warehouse Operations",
    href: "/warehouse-operations",
    icon: Factory,
    description: "Rack integrity, conveyors, MHE, and dock QA.",
  },
  {
    name: "Public Safety & Workforce",
    href: "/social-processes",
    icon: Users,
    description: "Venue safety, PPE compliance, and urban audits.",
  },
  {
    name: "Defense & Aerospace",
    href: "/defense",
    icon: ShieldCheck,
    description: "Air-gapped Edge AI, MRO, and depot readiness.",
  },
  {
    name: "Mining & Metals",
    href: "/mining",
    icon: HardHat,
    description: "Open-pit haulage, underground AI, and plant QA.",
  },
  {
    name: "Airports, Stations & Malls",
    href: "/airports-stations-shopping-malls",
    icon: Building2,
    description: "Terminal safety, transit stations, and retail QA.",
  },
  {
    name: "Ports & Terminals",
    href: "/ports",
    icon: Truck,
    description: "Quay cranes, container yards, and berth audits.",
  },
  {
    name: "Oil & Gas",
    href: "/industries/oil-and-gas",
    icon: Droplets,
    description: "Safety compliance and checks.",
  },
  {
    name: "Facility Management",
    href: "/industries/facility-management",
    icon: HardHat,
    description: "Building upkeep and services.",
  },
];

const productsMenuItems: {
  [key: string]: {
    name: string;
    href: string;
    icon: LucideIcon;
    description: string;
  }[];
} = {
  Features: [
    {
      name: "Core Functions",
      href: "/core-functions",
      icon: Layout,
      description: "Essential tools for field operations management.",
    },
    {
      name: "Visual Form Builder",
      href: "/visual-form-builder",
      icon: Palette,
      description: "Create custom forms without coding.",
    },
    {
      name: "AI Detection Analysis",
      href: "/ai-detection",
      icon: BrainIcon,
      description: "Manage team members and permissions.",
    },
    {
      name: "Engagement Flows",
      href: "/engagement-flows",
      icon: GitBranch,
      description: "Automate workflows and processes.",
    },
    {
      name: "Business Processes",
      href: "/business-processes",
      icon: Zap,
      description: "Streamline approvals, dispatch, and field ops.",
    },
    {
      name: "Access Control",
      href: "/access-control",
      icon: Lock,
      description: "Secure data with role-based access.",
    },
    {
      name: "Deep Insights",
      href: "/reports",
      icon: BarChart3,
      description: "Analytics and reporting dashboard.",
    },
    {
      name: "Sample Reports",
      href: "/sample-inspection-reports",
      icon: FileText,
      description: "View professional PDF report samples.",
    },
  ],
  "AI Intelligence": [
    {
      name: "Artificial Intelligence",
      href: "/features/artificial-intelligence",
      icon: BrainIcon,
      description: "Edge computer vision, GraphRAG, and field AI.",
    },
    {
      name: "Omniverse & 3D Digital Twin",
      href: "/features/omniverse-integration",
      icon: Layers,
      description: "OpenUSD 3D visualization and VR walkthroughs.",
    },
    {
      name: "AI Detection Analysis",
      href: "/ai-detection",
      icon: BrainIcon,
      description: "Manage team members and permissions.",
    },
    {
      name: "Crack Detection on Bridges",
      href: "/crack-detection-on-bridges",
      icon: ScanSearch,
      description: "Photo evidence with human-reviewed findings.",
    },
    {
      name: "AI Tuning Station",
      href: "/lab/ai-tuning",
      icon: BrainIcon,
      description: "Fine-tune object detection models.",
    },
    {
      name: "Privacy Scrubbing",
      href: "/lab/privacy",
      icon: Lock,
      description: "GDPR-compliant face blurring.",
    },
    {
      name: "Voice-to-Tag",
      href: "/lab/voice-tag",
      icon: Zap,
      description: "Hands-free site documentation.",
    },
  ],
  Solutions: [
    {
      name: "Field Inspection Software",
      href: "/field-inspection-software",
      icon: ScanSearch,
      description: "Mobile, offline-first inspections for any field team.",
    },
    {
      name: "AI Defect Detection",
      href: "/ai-defect-detection",
      icon: BrainIcon,
      description: "Computer vision that flags defects from photos.",
    },
    {
      name: "Construction Management",
      href: "/construction-management-software",
      icon: HardHat,
      description: "One place for tasks, reports and site oversight.",
    },
    {
      name: "Construction Software",
      href: "/construction-software",
      icon: Building2,
      description: "Software for every project type and trade.",
    },
    {
      name: "Home & Property Inspection",
      href: "/home-inspection-software",
      icon: FileText,
      description: "Reports built for residential and property inspectors.",
    },
    {
      name: "Offline Inspection App",
      href: "/offline-field-inspection-app",
      icon: Wifi,
      description: "Capture in dead zones and sync when back online.",
    },
  ],
  Learn: [
    {
      name: 'How SpaceCapture Works',
      href: '/how-it-works',
      icon: GitBranch,
      description: 'Follow capture through to an attributed answer.',
    },
    {
      name: 'Platform Timeline',
      href: '/features/timeline',
      icon: BookOpenCheck,
      description: 'Evolution from mobile forms to Edge AI and 3D twins.',
    },
    {
      name: 'Construction & Inspection Glossary',
      href: '/glossary',
      icon: FileText,
      description: 'Definitions for field and construction terminology.',
    },
    {
      name: 'Frequently Asked Questions',
      href: '/faq',
      icon: MessageSquare,
      description: 'Answers about product workflows and capabilities.',
    },
  ],
  "For Developers": [
    {
      name: "Integrations",
      href: "/integrations",
      icon: Plug,
      description: "Connect with your existing tools and systems.",
    },
    {
      name: "Integration Capabilities",
      href: "/features/integration-capabilities",
      icon: GitBranch,
      description: "ERP, REST APIs, GIS, BIM, and OpenUSD 3D sync.",
    },
    {
      name: "Flexible Hosting",
      href: "/hosting",
      icon: Server,
      description: "Deploy on-premise or in the cloud.",
    },
    {
      name: "Purchase & Licensing",
      href: "/purchase",
      icon: ShieldCheck,
      description: "Starter, Enterprise, and Academia licensing options.",
    },
  ],
  "Who We Serve": [
    {
      name: "General Contractors",
      href: "/who-we-serve/general-contractors",
      icon: HardHat,
      description: "Manage subs and site risk.",
    },
    {
      name: "Facility Managers",
      href: "/who-we-serve/facility-managers",
      icon: Factory,
      description: "Maintenance and inspections.",
    },
    {
      name: "Subcontractors",
      href: "/who-we-serve/subcontractors",
      icon: Hammer,
      description: "Get paid faster with daily logs.",
    },
    {
      name: "Property Developers",
      href: "/who-we-serve/property-developers",
      icon: BarChart3,
      description: "Track ROI and milestones.",
    },
    {
      name: "Architects & Engineers",
      href: "/who-we-serve/architects-engineers",
      icon: Ruler,
      description: "Design compliance and RFIs.",
    },
  ],
  Comparisons: [
    {
      name: "vs SafetyCulture",
      href: "/alternatives/safetyculture",
      icon: HardHat,
      description: "Compare inspection automation.",
    },
    {
      name: "vs GoCanvas",
      href: "/alternatives/gocanvas",
      icon: Layout,
      description: "Compare visual data capture.",
    },
    {
      name: "vs Procore",
      href: "/alternatives/procore",
      icon: Factory,
      description: "Field vs Office comparison.",
    },
    {
      name: "vs PlanRadar",
      href: "/compare/planradar",
      icon: ScanSearch,
      description: "Compare inspection efficiency.",
    },
    {
      name: "vs Fieldwire",
      href: "/alternatives/fieldwire",
      icon: Copy,
      description: "Better for small teams.",
    },
  ],
};

const navGroups = [
  {
    label: 'Solutions',
    sections: [
      { heading: 'Industries', items: industriesItems },
      { heading: 'Teams', items: productsMenuItems['Who We Serve'] },
      { heading: 'Workflows', items: productsMenuItems.Solutions },
    ],
  },
  {
    label: 'Product',
    sections: [
      { heading: 'Features', items: productsMenuItems.Features },
      { heading: 'AI Intelligence', items: productsMenuItems['AI Intelligence'] },
      { heading: 'Integrations & Deployment', items: productsMenuItems['For Developers'] },
    ],
  },
  {
    label: 'Learn',
    sections: [
      {
        heading: 'Guides and concepts',
        items: [
          { name: 'How SpaceCapture Works', href: '/how-it-works', icon: GitBranch, description: 'Follow capture through to an attributed answer.' },
          { name: 'Construction & Inspection Glossary', href: '/glossary', icon: FileText, description: 'Definitions for field and construction terminology.' },
          { name: 'Frequently Asked Questions', href: '/faq', icon: MessageSquare, description: 'Answers about product workflows and capabilities.' },
          { name: 'Blog', href: '/blog', icon: BookOpenCheck, description: 'Practical field operations articles and product education.' },
        ],
      },
    ],
  },
  {
    label: 'Resources',
    sections: [
      {
        heading: 'Tools and materials',
        items: [
          { name: 'Resource Library', href: '/resources', icon: FileText, description: 'Guides and materials for field teams.' },
          { name: 'Construction Tools', href: '/tools', icon: Wrench, description: 'Calculators and practical site tools.' },
          { name: 'Sample Inspection Reports', href: '/sample-inspection-reports', icon: FileText, description: 'Review sample report formats.' },
          { name: 'Inspection Templates', href: '/resources/templates', icon: Layout, description: 'Explore forms and workflow templates.' },
          { name: 'Videos', href: '/videos', icon: Camera, description: 'Product and workflow videos.' },
          { name: 'ISO 9001 Guide', href: '/resources/iso-9001-guide', icon: ShieldCheck, description: 'Prepare digital evidence for quality reviews.' },
        ],
      },
      {
        heading: 'Documentation & Research',
        items: [
          { name: 'Help & Documentation', href: '/help', icon: FileText, description: 'Setup guides, API reference, and tutorials.' },
          { name: 'SpaceCapture for Academia', href: '/resources/spacecapture-for-academia', icon: BrainIcon, description: 'Free student access, educator toolkits, and research.' },
          { name: 'Technical Articles', href: '/resources/articles', icon: FileText, description: 'Research papers, guides, and field AI case studies.' },
          { name: 'White Papers', href: '/resources/white-papers', icon: FileText, description: 'In-depth briefs on Edge AI, GraphRAG, and 3D twins.' },
          { name: 'Educational Videos', href: '/resources/educational-videos', icon: Camera, description: 'Video demos, how-to walkthroughs, and labs.' },
          { name: 'Training & Events', href: '/resources/training-events', icon: FileText, description: 'Courses, live webinars, and team workshops.' },
        ],
      },
    ],
  },
  {
    label: 'Compare',
    sections: [
      {
        heading: 'Product comparisons',
        items: [
          { name: 'All Comparisons', href: '/compare', icon: Scale, description: 'Browse product comparison guides.' },
          { name: 'SpaceCapture vs Procore', href: '/compare/procore', icon: Factory, description: 'Compare field workflows and project platforms.' },
          { name: 'SpaceCapture vs Fieldwire', href: '/compare/fieldwire', icon: ScanSearch, description: 'Compare inspection and task workflows.' },
          { name: 'SpaceCapture vs Raken', href: '/compare/raken', icon: FileText, description: 'Compare daily reporting workflows.' },
          { name: 'SpaceCapture vs PlanRadar', href: '/compare/planradar', icon: ScanSearch, description: 'Compare issue tracking and inspections.' },
          { name: 'SpaceCapture vs OpenSpace', href: '/compare/openspace', icon: Camera, description: 'Compare reality capture and inspection needs.' },
          { name: 'SpaceCapture vs SafetyCulture', href: '/compare/safety-culture', icon: ShieldCheck, description: 'Compare checklists and construction workflows.' },
          ...productsMenuItems.Comparisons,
          { name: 'Alternatives to Buildertrend and Revizto', href: '/alternatives', icon: Building2, description: 'Browse alternatives pages.' },
        ],
      },
    ],
  },
];

// --- Contact Dropdown Data ---
const contactLocations = [
  {
    code: "us",
    flag: "🇺🇸",
    country: "USA",
    phones: [
      { display: "+1 646 421 5740", value: "+16464215740" },
      { display: "+1 979 326 9493", value: "+19793269493" },
    ],
    email: "contact@spacecapture.ai",
    address: "2500 MARCONI AVE, STE 101, SACRAMENTO, CA 95821 USA",
  },
  {
    code: "ca",
    flag: "🇨🇦",
    country: "Canada",
    phones: [
      { display: "+1 (979) 326-9493", value: "+19793269493" },
    ],
    email: "contact@spacecapture.ai",
    address: "",
  },
  {
    code: "ae",
    flag: "🇦🇪",
    country: "UAE",
    phones: [
      { display: "+971 56 256 7509", value: "+971562567509" },
    ],
    email: "contact@spacecapture.ai",
    address: "Middle East Regional Office, Dubai, UAE",
  },
  {
    code: "sa",
    flag: "🇸🇦",
    country: "Saudi Arabia",
    phones: [
      { display: "+966 56 208 1999", value: "+966562081999" },
    ],
    email: "contact@spacecapture.ai",
    address: "",
  },
  {
    code: "kw",
    flag: "🇰🇼",
    country: "Kuwait",
    phones: [
      { display: "+965 9724 3755", value: "+96597243755" },
    ],
    email: "contact@spacecapture.ai",
    address: "",
  },
  {
    code: "sg",
    flag: "🇸🇬",
    country: "Singapore",
    phones: [
      { display: "+65 86 111 900", value: "+6586111900" },
    ],
    email: "contact@spacecapture.ai",
    address: "7 Soon Lee St, #04-39 ISPACE BUILDING, Singapore 627608",
  },
  {
    code: "my",
    flag: "🇲🇾",
    country: "Malaysia",
    phones: [
      { display: "+60 10 660 7357", value: "+60106607357" },
    ],
    email: "contact@spacecapture.ai",
    address: "",
  },
];

// --- Email Modal Component ---
const EmailModal = ({
  isOpen,
  onClose,
  email,
}: {
  isOpen: boolean;
  onClose: () => void;
  email: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 transform transition-all scale-100">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-3 bg-purple-100 rounded-full text-purple-600">
            <Mail className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-bold text-gray-900">Get in Touch</h3>
          <p className="text-gray-500 text-sm">
            Copy our email address below to send us a message directly.
          </p>

          <div className="w-full flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-3 mt-4">
            <span className="text-gray-700 font-medium font-mono text-sm sm:text-base truncate mr-2">
              {email}
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center justify-center p-3 rounded-md transition-colors hover:bg-white hover:shadow-sm text-gray-500 hover:text-purple-600 focus:outline-none min-w-[44px] min-h-[44px]"
              title="Copy to clipboard"
            >
              {copied ? (
                <Check className="w-5 h-5 text-green-500" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </button>
          </div>

          <div className="pt-2 text-xs text-gray-500">
            {copied ? "Copied to clipboard!" : "Click the icon to copy"}
          </div>
        </div>
      </div>
      {/* Click outside to close */}
      <div className="absolute inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};

export default function Navbar() {
  // State
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeNavMenu, setActiveNavMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Modal State
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [mobileEmailCopied, setMobileEmailCopied] = useState(false);
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currentLocationIndex, setCurrentLocationIndex] = useState(0);
  const { lang, setLang, isTranslating } = useLanguage();

  const dropdownRef = useRef<HTMLDivElement>(null);
  const phoneDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (phoneDropdownOpen) return;
    const interval = setInterval(() => {
      setCurrentLocationIndex((prev) => (prev + 1) % contactLocations.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [phoneDropdownOpen]);

  const activeLocation = contactLocations[currentLocationIndex];

  // Constants
  const SIGN_IN_URL =
    "https://app.pmspace.ai/login?type=SpaceCapture&moduleId=7a36674e-f8d6-4962-a0dc-105b50b4849c&invite=guest/login";
  const DEMO_URL = "/request-a-demo";
  const PHONE_NUMBER_SG = "+65 86 111 900";
  const PHONE_NUMBER_USA = "+1 646 421 5740";
  const CONTACT_EMAIL = "contact@spacecapture.ai";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setActiveNavMenu(null);
      }
      if (
        phoneDropdownRef.current &&
        !phoneDropdownRef.current.contains(event.target as Node)
      ) {
        setPhoneDropdownOpen(false);
      }
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setLangDropdownOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "unset";
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [isMenuOpen]);

  // Shared top-level navigation dropdown handlers.
  const handleNavMouseEnter = (label: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setActiveNavMenu(label);
  };

  const handleNavMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveNavMenu(null);
    }, 150);
  };

  const handleMobileEmailCopy = () => {
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setMobileEmailCopied(true);
    setTimeout(() => setMobileEmailCopied(false), 2000);
  };

  const renderButton = (href: string, text: string, isPrimary = true) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full lg:w-auto"
      onClick={() => setIsMenuOpen(false)}
    >
      <button
        className={`relative w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-bold transition-all duration-300 hover:scale-105 active:scale-95 ${isPrimary
          ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-purple-500/50 hover:shadow-xl"
          : "border-2 border-purple-500 text-purple-600 hover:bg-purple-50 hover:shadow-md hover:shadow-purple-400/30"
          }`}
      >
        <span className={isPrimary ? "text-white" : "text-purple-600"}>
          {text}
        </span>
        {isPrimary && (
          <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-400 to-indigo-400 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-30 -z-10" />
        )}
      </button>
    </a>
  );

  return (
    <>
      <EmailModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        email={CONTACT_EMAIL}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 py-3 transition-all duration-300 ${scrolled || isMenuOpen
          ? "bg-white shadow-md"
          : "bg-white/95 backdrop-blur-lg"
          }`}
      >
        <div className="container mx-auto max-w-[1400px] px-4">
          <div className="relative flex items-center justify-between rounded-2xl lg:border-2 lg:border-gray-300 lg:p-2.5 bg-transparent gap-6">
            {/* Logo */}
            <div className="flex items-center">
              <Link
                href="/"
                className="flex items-center rounded-lg px-1 py-1 transition-colors hover:bg-white/5 cursor-pointer"
                aria-label="SpaceCapture Home"
              >
                <NextImage
                  src="/images/space-capture-navbar.png"
                  alt="SpaceCapture"
                  width={106}
                  height={80}
                  priority
                  className="h-14 w-auto rounded-sm object-contain sm:h-16"
                />
              </Link>
            </div>

            {/* Desktop navigation: five grouped menus */}
            <nav className="hidden lg:flex items-center gap-5 flex-1 justify-center" ref={dropdownRef} aria-label="Main navigation">
              {navGroups.map((group) => {
                const isOpen = activeNavMenu === group.label;
                return (
                  <div
                    key={group.label}
                    onMouseEnter={() => handleNavMouseEnter(group.label)}
                    onMouseLeave={handleNavMouseLeave}
                  >
                    <button
                      type="button"
                      className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-gray-700 transition-colors hover:text-purple-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600"
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      onClick={() => setActiveNavMenu(isOpen ? null : group.label)}
                    >
                      {group.label}
                      <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div
                        className="absolute left-1/2 top-full z-50 mt-2 max-h-[75vh] w-[min(92vw,960px)] -translate-x-1/2 overflow-y-auto rounded-2xl border border-slate-100 bg-white p-6 shadow-2xl shadow-blue-500/10"
                        onMouseEnter={() => hoverTimeoutRef.current && clearTimeout(hoverTimeoutRef.current)}
                      >
                        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                          {group.sections.map((section) => (
                            <section key={section.heading}>
                              <h3 className="mb-3 border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                                {section.heading}
                              </h3>
                              <div className="space-y-1">
                                {section.items.map((item) => (
                                  <a
                                    key={`${item.href}-${item.name}`}
                                    href={item.href}
                                    className="group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-indigo-50"
                                    onClick={() => setActiveNavMenu(null)}
                                  >
                                    <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500 group-hover:text-indigo-600" />
                                    <span className="min-w-0">
                                      <span className="block text-sm font-semibold text-slate-900 group-hover:text-indigo-700">{item.name}</span>
                                      <span className="mt-0.5 block text-xs leading-snug text-slate-500">{item.description}</span>
                                    </span>
                                  </a>
                                ))}
                              </div>
                            </section>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

                {/* Desktop: Contact & Actions */}
                <div className="hidden lg:flex items-center gap-4">
                {/* Email Icon (Triggers Modal) */}
                <button
                  onClick={() => setShowEmailModal(true)}
                  className="flex items-center justify-center p-3 rounded-full hover:bg-purple-50 text-gray-600 hover:text-purple-600 transition-colors min-w-[44px] min-h-[44px]"
                  aria-label="Contact via Email"
                >
                  <Mail className="h-5 w-5" />
                </button>

                {/* Phone Dropdown */}
                <div className="relative" ref={phoneDropdownRef}>
                  <button
                    onClick={() => setPhoneDropdownOpen(!phoneDropdownOpen)}
                    className="flex items-center gap-1 text-gray-700 font-medium hover:text-purple-600 transition-colors text-xs whitespace-nowrap border-l border-r border-gray-200 px-4 h-11 cursor-pointer w-[210px] justify-between bg-transparent min-h-[44px]"
                    aria-label="Select country"
                    aria-expanded={phoneDropdownOpen}
                  >
                    <div className="relative h-5 w-[165px] flex items-center overflow-hidden">
                      <div className="flex items-center gap-2 absolute inset-0">
                        <NextImage
                          src={`https://flagcdn.com/w40/${activeLocation.code}.png`}
                          alt={`${activeLocation.country} flag`}
                          width={40}
                          height={27}
                          className="w-5 h-3.5 object-cover rounded-xs border border-gray-100 flex-shrink-0"
                        />
                        <span dir="ltr" className="font-mono text-sm font-semibold tabular-nums tracking-tight text-gray-700">
                          {activeLocation.phones[0].display}
                        </span>
                      </div>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 flex-shrink-0 ${phoneDropdownOpen ? "rotate-180" : ""}`} />
                  </button>

                  {phoneDropdownOpen && (
                    <div className="absolute top-full right-0 mt-2 w-[460px] rounded-2xl bg-white shadow-2xl shadow-blue-500/10 border border-slate-100 z-50 overflow-hidden">
                      <div className="p-4 grid grid-cols-2 gap-3">
                        {contactLocations.map((loc) => (
                          <a
                            key={loc.country}
                            href={`tel:${loc.phones[0].value}`}
                            className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                            onClick={() => setPhoneDropdownOpen(false)}
                          >
                            <NextImage
                              src={`https://flagcdn.com/w40/${loc.code}.png`}
                              alt={`${loc.country} flag`}
                              width={40}
                              height={27}
                              className="w-5 h-3.5 object-cover rounded-xs border border-gray-100 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <p dir="ltr" className="text-sm font-semibold text-gray-900 leading-tight truncate">{loc.phones[0].display}</p>
                              <p className="text-[11px] text-gray-500 leading-tight mt-0.5">{loc.country}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 px-4 py-3">
                        <a
                          href={`tel:${PHONE_NUMBER_USA.replace(/\s/g, "")}`}
                          className="flex items-center justify-center gap-2 w-full py-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold hover:from-purple-500 hover:to-indigo-500 transition-all hover:shadow-md hover:shadow-purple-500/20"
                          onClick={() => setPhoneDropdownOpen(false)}
                        >
                          Call main office
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  {renderButton(SIGN_IN_URL, "Try for Free")}
                  {renderButton(DEMO_URL, "Request a Demo", false)}

                  {/* AnyLogic-style Circular Language Switcher (EN / CN / AR) */}
                  <div
                    ref={langDropdownRef}
                    translate="no"
                    className="relative notranslate"
                    onMouseEnter={() => setLangDropdownOpen(true)}
                    onMouseLeave={() => setLangDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setLangDropdownOpen((prev) => !prev)}
                      aria-label="Select language"
                      aria-expanded={langDropdownOpen}
                      title={
                        lang === "en"
                          ? "Switch language (EN / 中文 / العربية / Tiếng Việt)"
                          : lang === "cn"
                            ? "切换语言 (EN / 中文 / العربية / Tiếng Việt)"
                            : lang === "ar"
                              ? "تغيير اللغة (EN / 中文 / العربية / Tiếng Việt)"
                              : "Đổi ngôn ngữ (EN / 中文 / العربية / Tiếng Việt)"
                      }
                      className={`h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold tracking-wide transition-all cursor-pointer bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm hover:shadow-md ${
                        isTranslating ? "animate-pulse" : ""
                      }`}
                    >
                      {lang === "vi" ? "VN" : lang.toUpperCase()}
                    </button>

                    {langDropdownOpen && (
                      <div
                        dir="ltr"
                        className={`absolute top-full pt-2 ${
                          lang === "ar" ? "left-0" : "right-0"
                        } z-50`}
                      >
                        <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 flex flex-col gap-1.5 min-w-[200px]">
                          {(["en", "cn", "ar", "vi"] as SiteLanguage[]).map(
                            (code) => {
                              const isActive = lang === code;
                              const badge =
                                code === "vi" ? "VN" : code.toUpperCase();
                              const label =
                                code === "cn"
                                  ? "中文 · Chinese"
                                  : code === "ar"
                                    ? "العربية · Arabic"
                                    : code === "vi"
                                      ? "Tiếng Việt · Vietnamese"
                                      : "English";
                              return (
                                <button
                                  key={code}
                                  type="button"
                                  translate="no"
                                  onClick={() => {
                                    setLang(code);
                                    setLangDropdownOpen(false);
                                  }}
                                  aria-label={
                                    code === "en"
                                      ? "Switch to English"
                                      : code === "cn"
                                        ? "切换到简体中文"
                                        : code === "ar"
                                          ? "التبديل إلى العربية"
                                          : "Chuyển sang Tiếng Việt"
                                  }
                                  className={`notranslate w-full flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-left transition-all cursor-pointer ${
                                    isActive
                                      ? "bg-purple-50 text-purple-900 font-semibold"
                                      : "text-slate-700 hover:bg-slate-50"
                                  }`}
                                >
                                  <span
                                    className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold tracking-wide shrink-0 ${
                                      isActive
                                        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm"
                                        : "bg-white text-slate-800 border border-slate-600"
                                    }`}
                                  >
                                    {badge}
                                  </span>
                                  <span className="text-xs font-medium whitespace-nowrap">
                                    {label}
                                  </span>
                                </button>
                              );
                            }
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile: Language Toggle + Hamburger Button */}
              <div className="flex items-center gap-2 lg:hidden">
                <button
                  type="button"
                  translate="no"
                  onClick={() =>
                    setLang(
                      lang === "en"
                        ? "cn"
                        : lang === "cn"
                          ? "ar"
                          : lang === "ar"
                            ? "vi"
                            : "en"
                    )
                  }
                  aria-label="Toggle language EN / CN / AR / VN"
                  className={`notranslate h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold tracking-wide transition-all cursor-pointer bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm ${
                    isTranslating ? "animate-pulse" : ""
                  }`}
                >
                  {lang === "vi" ? "VN" : lang.toUpperCase()}
                </button>
                <button
                  className="rounded-lg border-2 border-gray-300 bg-white p-3 text-gray-700 transition-all hover:bg-gray-50 active:scale-95 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMenuOpen}
                >
                  {isMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <>
          {/* Backdrop / scrim */}
          <div
            className="fixed inset-0 z-[55] bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer */}
          <div
            className="fixed inset-y-0 right-0 z-[60] w-full max-w-sm overflow-y-auto shadow-2xl lg:hidden"
            style={{
              background: 'linear-gradient(to bottom right, #eff6ff, #f5f3ff, #eef2ff)',
            }}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <span className="text-lg font-bold text-slate-900">Menu</span>
              <button
                className="rounded-lg border-2 border-gray-300 bg-white p-3 text-gray-700 transition-all hover:bg-gray-50 active:scale-95 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="p-4 space-y-1">
              <Link
                href="/"
                className="block border-b border-gray-200 py-3 text-lg text-gray-700 transition-colors hover:text-purple-600 cursor-pointer"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              {navGroups.map((group) => (
                <details key={group.label} className="group border-b border-gray-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-lg font-medium text-gray-700 transition-colors hover:text-purple-600">
                    {group.label}
                    <ChevronDown className="h-4 w-4 text-gray-500 transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-4 pl-2">
                    {group.sections.map((section) => (
                      <div key={section.heading} className="mb-4 last:mb-0">
                        <div className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                          {section.heading}
                        </div>
                        <div className="space-y-1">
                          {section.items.map((item) => (
                            <a
                              key={`${item.href}-${item.name}`}
                              href={item.href}
                              className="flex items-start gap-3 rounded-lg p-2 text-gray-700 transition-colors hover:bg-purple-100 hover:text-purple-700 cursor-pointer"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <item.icon className="h-4 w-4 flex-shrink-0 mt-0.5" />
                              <div className="flex-1">
                                <span className="text-sm block font-medium">{item.name}</span>
                                <span className="text-xs text-gray-500 block mt-1">{item.description}</span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              ))}

              {/* Contact Accordion */}
              <details className="group border-b border-gray-200">
                <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-lg font-medium text-gray-700 transition-colors hover:text-purple-600">
                  Contact
                  <ChevronDown className="h-4 w-4 text-gray-500 transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-4 pl-2 space-y-3">
                  <button
                    className="flex w-full items-center gap-3 rounded-lg p-2 text-left text-gray-700 transition-colors hover:bg-purple-100 hover:text-purple-700 cursor-pointer"
                    onClick={handleMobileEmailCopy}
                  >
                    {mobileEmailCopied ? (
                      <Check className="h-5 w-5 text-green-600" />
                    ) : (
                      <Mail className="h-5 w-5" />
                    )}
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">Email</span>
                      <span className="text-xs text-gray-500">
                        {mobileEmailCopied ? "Copied to clipboard" : CONTACT_EMAIL}
                      </span>
                    </div>
                  </button>

                  {contactLocations.map((loc) => (
                    <div key={loc.country} className="border-b border-gray-100 last:border-b-0 pb-3 last:pb-0">
                      <div className="flex items-center gap-2 mb-1.5">
                        <NextImage
                          src={`https://flagcdn.com/w40/${loc.code}.png`}
                          alt={`${loc.country} flag`}
                          width={40}
                          height={27}
                          className="w-4 h-3 object-cover rounded-2xs border border-gray-100 flex-shrink-0"
                        />
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{loc.country}</span>
                      </div>
                      <div className="pl-7 space-y-2">
                        <div className="space-y-1">
                          {loc.phones.map((phone, idx) => (
                            <a
                              key={idx}
                              href={`tel:${phone.value}`}
                              className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <Phone className="w-3.5 h-3.5 text-blue-400" />
                              <span>{phone.display}</span>
                            </a>
                          ))}
                        </div>
                        <a
                          href={`mailto:${loc.email}`}
                          className="text-xs text-gray-500 hover:text-purple-600 transition-colors block"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {loc.email}
                        </a>
                        {loc.address && (
                          <p className="text-[10px] text-gray-500 leading-normal">
                            {loc.address}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </details>

              {/* Buttons */}
              <div className="pt-4 flex flex-col gap-4">
                {renderButton(SIGN_IN_URL, "Try for Free")}
                {renderButton(DEMO_URL, "Request a Demo", false)}
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
