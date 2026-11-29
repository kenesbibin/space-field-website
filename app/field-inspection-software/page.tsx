import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SeoLandingPage } from '@/components/seo/SeoLandingPage';
import { ComparisonTable } from '@/components/seo/ComparisonTable';
import { FaqSection } from '@/components/seo/FaqSection';
import StructuredData from '@/components/seo/StructuredData';
import { getServiceSchema } from '@/components/seo/ServiceSchema';
import { getFaqSchema } from '@/components/seo/FaqSchema';
import {
  buildBreadcrumbsFromPath,
  getBreadcrumbListSchema,
} from '@/components/seo/BreadcrumbListSchema';
import { AlertTriangle, Clock, DollarSign } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Field Inspection Software & App',
  description:
    'AI-powered field inspection software for construction, utilities, oil & gas, and telecom teams. Run mobile field inspections offline, capture photo evidence, and generate instant reports from any device.',
  keywords: [
    'field inspections',
    'field inspection software',
    'field inspection app',
    'field inspection',
    'field data capture',
    'field data capture software',
    'field operations software',
    'field operations app',
    'field service management software',
    'field service software',
    'field service app',
    'field workforce management',
    'mobile field service apps',
    'site inspection software',
    'site inspection app',
    'offline field inspection app',
    'offline inspection app',
    'remote inspection software',
    'automated field inspections',
    'inspection field',
  ],
  alternates: {
    canonical: 'https://spacecapture.ai/field-inspection-software',
  },
  openGraph: {
    type: 'website',
    title: 'Field Inspection Software | SpaceCapture',
    description:
      'Mobile field inspection software for construction, utilities, oil & gas, and telecom teams. Offline-first, photo evidence, instant reports.',
    url: 'https://spacecapture.ai/field-inspection-software',
    siteName: 'SpaceCapture',
  },
};

const faqs = [
  {
    question: 'What is field inspection software?',
    answer:
      'Field inspection software is a mobile-first platform that helps field-based teams — construction, utilities, oil & gas, telecom, facilities — conduct inspections, audits, and data capture on-site. It works offline, attaches photo evidence, and generates reports in real time.',
  },
  {
    question: 'How is field inspection software different from a paper checklist?',
    answer:
      'A paper checklist produces unsearchable, unsynced, and easily lost data. Field inspection software centralizes every inspection in the cloud, geo-tags each finding, attaches photos, requires digital sign-off, and produces analytics dashboards in real time.',
  },
  {
    question: 'Can it work without internet?',
    answer:
      'Yes. SpaceCapture is offline-first. The device captures inspections, photos, and signatures, then syncs them to the cloud when connectivity returns — essential for remote job sites, basements, and rural infrastructure.',
  },
  {
    question: 'What industries use field inspection software?',
    answer:
      'Construction, oil & gas, utilities, telecom tower audits, facility management, manufacturing, logistics, real estate, insurance claims, and government inspections.',
  },
  {
    question: 'Can I customize the inspection forms?',
    answer:
      'Yes. Use the visual form builder to create custom checklists with logic, photo requirements, conditional fields, and digital signatures. Templates can be reused across projects and teams.',
  },
  {
    question: 'How quickly can we deploy?',
    answer:
      'Most teams run their first inspection the same day. We provide pre-built templates for the most common inspection types, and our team can help you customize within 24–48 hours for enterprise rollouts.',
  },
  {
    question: 'What does a finished inspection report contain?',
    answer:
      'Each report lists every finding with its photos, voice notes, rating, location and the inspector who recorded it, followed by the digital signature. You can export reports as PDF, CSV or JSON, and review sample reports before you start.',
  },
  {
    question: 'Who can see the data inspectors capture?',
    answer:
      'Access is role-based. Inspectors capture and submit findings, supervisors review and assign follow-ups, and administrators manage templates, users and exports. Each person sees only what their role allows.',
  },
];

const faqSchema = getFaqSchema(faqs);
const serviceSchema = getServiceSchema({
  name: 'Field Inspection Software',
  description:
    'Mobile field inspection software for construction, utilities, oil & gas, telecom, and facility teams. Offline-first, photo evidence, instant reports.',
  url: 'https://spacecapture.ai/field-inspection-software',
  serviceType: 'Field Inspection Software',
  areaServed: 'Worldwide',
});
const breadcrumbSchema = getBreadcrumbListSchema(
  buildBreadcrumbsFromPath('/field-inspection-software')
);

export default function Page() {
  return (
    <SeoLandingPage
      title="Field Inspection Software for Any Field Team"
      subtitle="Run mobile field inspections offline, attach photo evidence, and generate signed reports from any device. Built for construction, utilities, oil & gas, telecom, and facilities."
    >
      {/* Pain Section */}
      <div className="bg-slate-900 rounded-2xl p-8 shadow-xl mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Why Teams Struggle with Field Inspections</h2>
        <ul className="space-y-4">
          <li className="flex items-start gap-4">
            <AlertTriangle className="h-6 w-6 text-red-500 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Manual paper checklists get lost, delayed, or filled out incorrectly</span>
              <span className="text-slate-300 text-sm">Paper forms are prone to illegible handwriting, missing fields, and physical loss — creating compliance gaps and rework.</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <Clock className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Photos pile up with no way to link them to specific issues or locations</span>
              <span className="text-slate-300 text-sm">Unorganized photo folders make it nearly impossible to match evidence to findings during review or audits.</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <DollarSign className="h-6 w-6 text-red-400 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Reports take hours to compile and often arrive too late to fix problems</span>
              <span className="text-slate-300 text-sm">By the time someone types up and distributes findings, the window for corrective action has already closed.</span>
            </div>
          </li>
        </ul>
      </div>

      <div className="mb-8 rounded-xl bg-indigo-50 p-6 border border-indigo-100">
        <h2 className="text-xl font-bold text-indigo-900 mb-2">
          What is Field Inspection Software?
        </h2>
        <p className="text-indigo-800 font-medium leading-relaxed">
          <Link href="/glossary/field-inspection" className="text-indigo-600 underline">Field inspection</Link> software digitizes the work of inspectors, auditors,
          and field engineers who visit job sites, infrastructure, and
          properties to verify safety, quality, and compliance. It replaces
          paper forms with mobile apps, captures photo evidence, supports
          offline work, and centralizes data in the cloud for real-time
          reporting and analytics.
        </p>
      </div>

      <h2>Why Field Teams Choose SpaceCapture</h2>
      <p>
        Modern field teams operate across multiple sites, often without reliable
        connectivity, and need to share findings with back-office teams in
        real time. SpaceCapture delivers an offline-first mobile experience
        that feels like a paper checklist but produces structured, searchable
        data the moment you reconnect.
      </p>

      <div className="mb-12 mt-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">
          Capabilities Designed for the Field
        </h3>
        <ul className="grid md:grid-cols-2 gap-4">
          {[
            '100% offline inspection capture — no Wi-Fi required',
            'Photo, video, and voice-note attachments on every finding',
            <>AI-assisted <Link href="/glossary/defect-detection" className="text-indigo-600 underline">defect detection</Link> on site photos</>,
            'QR code and barcode scanning for asset tracking',
            'Geofencing and geo-tagged findings',
            'Digital signatures on-device',
            'Real-time sync to a centralized cloud dashboard',
            'Pre-built templates for safety, quality, and compliance audits',
            'Custom form builder with logic and conditional fields',
            'Multi-language support for global field teams',
            'Role-based access for inspectors, supervisors, and admins',
            'Export to PDF, CSV, and JSON for downstream systems',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-slate-700 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2><Link href="/glossary/field-inspection" className="text-indigo-600 underline">Field Inspection</Link> Workflow</h2>
      <ol className="list-decimal pl-6 space-y-4 mb-12 marker:text-indigo-600 marker:font-bold">
        <li className="pl-2">
          <strong>Plan the inspection:</strong> Schedule a job, assign an
          inspector, and pre-load the site data (assets, drawings, prior
          findings).
        </li>
        <li className="pl-2">
          <strong>Capture on-site:</strong> Walk the site with the mobile app.
          The app captures photos, voice notes, and ratings per finding.
        </li>
        <li className="pl-2">
          <strong>Auto-detect issues:</strong> AI flags likely defects on the
          photos you took — saving review time.
        </li>
        <li className="pl-2">
          <strong>Sync and report:</strong> Once back online, all data syncs
          to the cloud. Generate dashboards and PDF reports in real time.
        </li>
        <li className="pl-2">
          <strong>Close the loop:</strong> Trigger corrective actions,
          notifications, and follow-up inspections automatically.
        </li>
      </ol>

      <h2>How Each Capability Helps in Practice</h2>
      <h3>Offline capture that matches how inspectors work</h3>
      <p>
        Inspections rarely happen where the signal is strong. SpaceCapture stores forms, photos, voice notes and signatures on the
        device, so an inspector can finish a full walk in a basement, tunnel or remote site. When the phone reconnects, everything
        syncs in the order it was captured, with nothing to re-enter at a desk.
      </p>
      <h3>Evidence attached to the finding, not to a folder</h3>
      <p>
        Each photo, video and voice note belongs to a specific finding, with its location and time. A reviewer opening the report
        sees the issue, the proof and the inspector&apos;s rating together, instead of matching file names to a spreadsheet.
      </p>
      <h3>Forms that follow your process</h3>
      <p>
        Use a pre-built template for a safety, quality or compliance audit, or build your own in the visual form builder with
        conditional fields, required photos and sign-off steps. Templates can be reused across projects, so every site is
        inspected the same way.
      </p>
      <h3>Assets that identify themselves</h3>
      <p>
        Scan a QR code or barcode to open the right asset record, check its history and log the new finding against it. Geo-tagged
        findings show where on a site each issue sits, which helps a second inspector return to the exact spot.
      </p>

      <div className="my-12 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Illustrative example</p>
        <h2 className="!mt-0">A Worked Example: A Pre-Handover Walk</h2>
        <p>
          This scenario shows how the product is designed to be used. It is not a customer case study and contains no customer
          results.
        </p>
        <ol className="list-decimal pl-6 space-y-3 marker:text-indigo-600 marker:font-bold">
          <li>
            <strong>Before the walk:</strong> The site manager opens the handover checklist template, assigns it to an inspector
            and attaches the floor plan.
          </li>
          <li>
            <strong>During the walk:</strong> The inspector works room by room with no signal in the basement. Each finding gets a
            photo, a short voice note and a severity rating. The AI flags a likely crack in one photo for review.
          </li>
          <li>
            <strong>After the walk:</strong> The phone reconnects and syncs. The supervisor reviews the flagged items, confirms
            the real defects and assigns each one to a trade.
          </li>
          <li>
            <strong>At sign-off:</strong> The inspector signs on the device and the signed PDF report is exported for the client.
          </li>
        </ol>
        <p>
          See what the output looks like in our{' '}
          <Link href="/sample-inspection-reports" className="text-indigo-600 underline">
            sample inspection reports
          </Link>
          , or build your own checklist with the{' '}
          <Link href="/visual-form-builder" className="text-indigo-600 underline">
            visual form builder
          </Link>
          .
        </p>
      </div>

      <section className="my-12 rounded-2xl bg-slate-50 border border-slate-200 p-8">
        <h2 className="!mt-0">Where Field Inspection Fits Across a Project</h2>
        <p>
          The same capture workflow can support different checkpoints, but the checklist should reflect the task. Before work starts, a pre-construction walk can record existing conditions. During delivery, quality and safety inspections capture observations and evidence. At handover, a punch-list walk records remaining items for review and closeout.
        </p>
        <p>
          For facility teams, recurring inspections can be organized around assets and service history. For infrastructure and utility crews, offline capture matters when work takes place in tunnels, remote corridors or other locations where connection is unreliable. For insurance or property inspections, images and notes need to remain associated with the right location and report.
        </p>
        <p>
          In each case, define the inspection purpose, required evidence, reviewer and next action before creating the form. This keeps the digital process aligned with the team's actual inspection criteria rather than adding fields that do not help a decision.
        </p>
        <p>
          Explore the workflows for <a href="/industries/construction" className="text-indigo-700 underline">construction</a>, <a href="/industries/facility-management" className="text-indigo-700 underline">facility management</a> and <a href="/industries/insurance" className="text-indigo-700 underline">insurance inspections</a>.
        </p>
      </section>

      <ComparisonTable
        title="SpaceCapture vs Paper Field Inspections"
        features={[
          {
            feature: 'Capture time per inspection',
            spaceCapture: 'Up to 50% faster',
            competitors: 'Baseline',
          },
          {
            feature: 'Data accuracy',
            spaceCapture: 'Validated, geo-tagged',
            competitors: 'Handwritten, error-prone',
          },
          {
            feature: 'Reporting',
            spaceCapture: 'Real-time dashboards + PDF',
            competitors: 'Manual retyping, days later',
          },
          {
            feature: 'Offline support',
            spaceCapture: 'Full offline + auto sync',
            competitors: 'None',
          },
        ]}
      />

      <div className="mb-12 mt-12">
        <h2>Industries We Serve</h2>
        <p>
          Construction,{' '}
          <a href="/industries/oil-and-gas" className="text-indigo-600 underline">
            oil & gas
          </a>
          ,{' '}
          <a href="/industries/utilities" className="text-indigo-600 underline">
            utilities
          </a>
          ,{' '}
          <a href="/industries/telecom" className="text-indigo-600 underline">
            telecom
          </a>
          ,{' '}
          <a href="/industries/manufacturing" className="text-indigo-600 underline">
            manufacturing
          </a>
          ,{' '}
          <a href="/industries/real-estate" className="text-indigo-600 underline">
            real estate
          </a>
          ,{' '}
          <a href="/industries/facility-management" className="text-indigo-600 underline">
            facility management
          </a>
          ,{' '}
          <a href="/industries/insurance" className="text-indigo-600 underline">
            insurance
          </a>
          , and{' '}
          <a href="/industries/hvac" className="text-indigo-600 underline">
            HVAC
          </a>
          . See our{' '}
          <a href="/field-data-capture-software" className="text-indigo-600 underline">
            field data capture software
          </a>{' '}
          for related capabilities.
        </p>
      </div>

      <FaqSection items={faqs} />

      <div className="mt-12 rounded-xl border border-slate-200 p-6">
        <h2 className="!mt-0">Related Pages</h2>
        <ul className="space-y-2">
          <li>
            <Link href="/offline-field-inspection-app" className="text-indigo-600 underline">
              Offline field inspection app
            </Link>{' '}
            for sites with no signal
          </li>
          <li>
            <Link href="/ai-defect-detection" className="text-indigo-600 underline">
              AI defect detection
            </Link>{' '}
            for flagging issues in site photos
          </li>
          <li>
            <Link href="/construction-inspection-software" className="text-indigo-600 underline">
              Construction inspection software
            </Link>{' '}
            for QA/QC checklists
          </li>
        </ul>
      </div>

      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [serviceSchema, faqSchema, breadcrumbSchema],
        }}
      />
    </SeoLandingPage>
  );
}
