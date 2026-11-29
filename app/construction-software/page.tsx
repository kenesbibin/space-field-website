import React from 'react';
import type { Metadata } from 'next';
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
import { AlertTriangle, Link2, Eye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Construction Software for Every Project Type',
  description:
    'The complete construction software platform for residential, commercial, civil, and industrial projects. Field inspections, project management, daily reports, and AI defect detection in one mobile-first app.',
  keywords: [
    'construction software',
    'construction',
    'construction services',
    'construction industry',
    'construction business',
    'construction companies',
    'construction contractors',
    'construction field',
    'construction field software',
    'construction & building',
    'construction and building',
    'construction and field inspections',
    'building construction',
    'building construction software',
    'building construction contractors',
    'buildings contractors',
    'constructions contractors',
    'contractors building',
    'civil construction software',
    'residential construction software',
    'general contractor software',
    'home renovation software',
    'prefab construction software',
    'modular construction software',
  ],
  alternates: {
    canonical: 'https://spacecapture.ai/construction-software',
  },
  openGraph: {
    type: 'website',
    title: 'Construction Software | SpaceCapture',
    description:
      'The complete construction software platform for residential, commercial, civil, and industrial projects. Field inspections, project management, daily reports, and AI defect detection in one mobile-first app.',
    url: 'https://spacecapture.ai/construction-software',
    siteName: 'SpaceCapture',
  },
};

const faqs = [
  {
    question: 'What is construction software?',
    answer:
      'Construction software is a broad category of digital tools that help construction professionals plan, manage, and execute building projects. It includes field inspection apps, project management platforms, daily reporting tools, estimating and bidding software, and safety compliance tools. Full-suite platforms combine several of these into one system.',
  },
  {
    question: 'What types of projects does SpaceCapture support?',
    answer:
      'Residential (single-family and multi-family), commercial (offices, retail, hospitality), industrial, civil (roads, bridges, utilities), modular and prefab, oil & gas, telecom, and capital improvements.',
  },
  {
    question: 'How is SpaceCapture different from a project management tool?',
    answer:
      'Most construction project management tools (Procore, Buildertrend) are document- and admin-focused and require a desktop. SpaceCapture is mobile-first and field-first — designed for the people actually doing the work on-site, with AI defect detection built in.',
  },
  {
    question: 'Does it integrate with my accounting or ERP system?',
    answer:
      'Yes. Out-of-the-box integrations with QuickBooks, Xero, Sage, Procore, and Zapier. We also have a public API for custom integrations.',
  },
  {
    question: 'Is there a free version?',
    answer:
      'Yes. You can use the core inspection and reporting features for free, forever. Paid plans unlock multi-project dashboards, AI features, and team management.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Sign up at the pricing page, download the mobile app, and run your first inspection in under 5 minutes. No training required.',
  },
  {
    question: 'Which construction workflow should a team digitize first?',
    answer:
      'Start with a repeatable field task that already creates delays or duplicate entry, such as a safety walk, quality checklist or daily report. Define who captures the information, who reviews it and what follow-up is expected before expanding to additional workflows.',
  },
  {
    question: 'Can the platform support teams that work offline?',
    answer:
      'The mobile inspection workflow supports offline capture and synchronization when connectivity returns. Teams can record field information at the site, then review the synced record through their project process.',
  },
];

const faqSchema = getFaqSchema(faqs);
const serviceSchema = getServiceSchema({
  name: 'Construction Software',
  description:
    'Complete construction software platform for residential, commercial, civil, and industrial projects. Field inspections, project management, daily reports, and AI defect detection in one mobile-first app.',
  url: 'https://spacecapture.ai/construction-software',
  serviceType: 'Construction Software',
  areaServed: 'Worldwide',
});
const breadcrumbSchema = getBreadcrumbListSchema(
  buildBreadcrumbsFromPath('/construction-software')
);

export default function Page() {
  return (
    <SeoLandingPage
      title="Construction Software for Every Project Type"
      subtitle="The complete platform for residential, commercial, civil, and industrial construction. Field inspections, project management, daily reports, and AI defect detection — all in one mobile-first app."
    >
      {/* Pain Section */}
      <div className="bg-slate-900 rounded-2xl p-8 shadow-xl mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Why Construction Teams Struggle with Disconnected Tools</h2>
        <ul className="space-y-4">
          <li className="flex items-start gap-4">
            <Link2 className="h-6 w-6 text-red-500 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Disconnected tools force teams to re-enter data across multiple platforms</span>
              <span className="text-slate-300 text-sm">Switching between apps for inspections, reporting, and project management wastes hours and introduces errors.</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <Eye className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Field teams and office staff operate with different information</span>
              <span className="text-slate-300 text-sm">Delayed data sync means decisions are made on outdated information, leading to costly misalignment.</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <AlertTriangle className="h-6 w-6 text-red-400 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Paper-based processes create blind spots in project visibility</span>
              <span className="text-slate-300 text-sm">Without real-time data, project managers can't track progress, identify risks, or intervene before issues escalate.</span>
            </div>
          </li>
        </ul>
      </div>

      <div className="mb-8 rounded-xl bg-indigo-50 p-6 border border-indigo-100">
        <h2 className="text-xl font-bold text-indigo-900 mb-2">
          What is Construction Software?
        </h2>
        <p className="text-indigo-800 font-medium leading-relaxed">
          Construction software is a broad category of digital tools that help
          construction professionals plan, manage, and execute building
          projects. It includes field inspection apps, project management
          platforms, daily reporting tools, estimating and bidding software,
          safety compliance tools, and full-suite platforms that combine
          several of these. Modern construction software is
          mobile-first, AI-powered, and built around the field.
        </p>
      </div>

      <h2>One Platform, Every Phase</h2>
      <p>
        SpaceCapture covers the full lifecycle of a construction project — from
        pre-construction bidding to final handover. Whether you are a solo
        residential contractor, a multi-trade GC, or a civil infrastructure
        firm, the platform scales to your workflow.
      </p>

      <div className="mb-12 mt-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">
          Modules & Capabilities
        </h3>
        <ul className="grid md:grid-cols-2 gap-4">
          {[
            'Field inspections (QA/QC, safety, snagging)',
            'AI defect detection on photos',
            'Project management and planning',
            'Daily reports (weather, manpower, progress)',
            'Punch lists with photo evidence',
            'Subcontractor management',
            'Safety observations and incident reporting',
            'Drawing markup and version control',
            'Estimating and bidding (with integrations)',
            'Time tracking and timesheets',
            'Asset and equipment tracking',
            'Real-time dashboards and reports',
            'Multi-language and multi-region support',
            'Offline-first mobile app',
            'Public API and webhooks',
            'Integrations with QuickBooks, Xero, Sage, Procore',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-slate-700 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>Project Types We Support</h2>
      <ul className="list-disc pl-6 space-y-2 mb-12 marker:text-indigo-600">
        <li>
          <a
            href="/building-construction-software"
            className="text-indigo-600 underline"
          >
            Building construction
          </a>{' '}
          — residential, commercial, mixed-use
        </li>
        <li>
          <a
            href="/civil-construction-software"
            className="text-indigo-600 underline"
          >
            Civil construction
          </a>{' '}
          — roads, bridges, utilities
        </li>
        <li>
          <a
            href="/industries/oil-and-gas"
            className="text-indigo-600 underline"
          >
            Industrial / oil & gas
          </a>
        </li>
        <li>
          <a
            href="/modular-construction-software"
            className="text-indigo-600 underline"
          >
            Modular and prefab
          </a>
        </li>
        <li>
          <a
            href="/residential-construction-software"
            className="text-indigo-600 underline"
          >
            Residential
          </a>
        </li>
        <li>
          <a
            href="/industries/real-estate"
            className="text-indigo-600 underline"
          >
            Real estate development
          </a>
        </li>
        <li>
          <a
            href="/industries/facility-management"
            className="text-indigo-600 underline"
          >
            Facility capital projects
          </a>
        </li>
      </ul>

      <section className="my-12 rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="!mt-0">How to Choose a Construction Software Workflow</h2>
        <p>
          Construction software covers many different jobs. A contractor evaluating a platform should begin with the work the team needs to coordinate, rather than assuming every tool needs to be replaced at once. Map one workflow from the field to its final record: who captures the information, who checks it, where it is stored and who must act on it.
        </p>
        <h3>Start with a repeatable field process</h3>
        <p>
          Inspections, safety observations and punch lists are practical starting points because they happen repeatedly and create evidence that must be shared. List the required fields, photo requirements, sign-offs and handoff steps. This gives the team a clear test for whether a digital process fits the work.
        </p>
        <h3>Connect project roles to the handoff</h3>
        <p>
          The person entering a field observation may not be the person assigning corrective work or approving closeout. Define each role and what information it needs. Keep the captured evidence with the observation so office reviewers do not have to reconstruct context from chats or separate files.
        </p>
        <h3>Use the project type to shape the checklist</h3>
        <p>
          A residential handover, a civil infrastructure inspection and a facility maintenance walk use different terminology and acceptance criteria. Build checklists around the actual work and governing requirements for each project; do not copy a generic form across unrelated trades without review.
        </p>
        <h3>Expand only after the first workflow is clear</h3>
        <p>
          Once the team can capture, review and retrieve one workflow consistently, assess where another capability would help. Add reporting, asset tracking or image-based defect review where those functions serve a documented need. For focused pages, explore <a href="/field-inspection-software" className="text-indigo-600 underline">field inspection</a>, <a href="/construction-management-software" className="text-indigo-600 underline">construction management</a> and <a href="/pricing" className="text-indigo-600 underline">pricing and plans</a>.
        </p>
      </section>

      <section className="my-12 rounded-2xl bg-slate-50 border border-slate-200 p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Illustrative example</p>
        <h2 className="!mt-0">A Worked Example: From Site Walk to Closeout</h2>
        <p>
          Consider a team preparing one building area for handover. This is an illustrative workflow, not a customer result. It shows how field inspection, evidence and follow-up can connect inside a construction process.
        </p>
        <ol className="list-decimal pl-6 space-y-3 mt-4 marker:text-indigo-600 marker:font-bold">
          <li><strong>Prepare:</strong> A supervisor selects the appropriate checklist, confirms who will inspect and identifies the rooms or assets included in the walk.</li>
          <li><strong>Capture:</strong> The inspector records observations on a mobile device, attaching photos and notes to the relevant location. If an area has no signal, the inspection can continue offline.</li>
          <li><strong>Review:</strong> A project lead checks submitted findings, asks for clarification where evidence is incomplete and confirms which items require work.</li>
          <li><strong>Assign:</strong> The team routes confirmed items to the responsible role and tracks their status under the project's existing closeout process.</li>
          <li><strong>Verify:</strong> A follow-up walk records whether work is complete and keeps the new evidence with the original inspection history.</li>
        </ol>
        <p className="mt-4">
          The key is not the number of tools in the project; it is whether each handoff has an owner, a usable record and a clear next step.
        </p>
      </section>

      <section className="my-12">
        <h2>Questions to Ask Before Rolling Out a Platform</h2>
        <p>
          A short pilot helps teams test the actual workflow before changing every project. Choose a representative site and a recurring inspection. Ask the field team to capture real observations, then have the office reviewer locate the evidence and explain what they would do next.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4 marker:text-indigo-600">
          <li>Can inspectors complete the form and attach evidence on the device they already use?</li>
          <li>What happens to captured work when the site has no internet connection?</li>
          <li>Can project roles find the finding, its location and the latest status without asking the inspector to resend it?</li>
          <li>Can forms and exports match the project&apos;s quality, safety and client requirements?</li>
          <li>Which integrations or data exports must be confirmed before rollout?</li>
        </ul>
        <p className="mt-4">
          Start with a specific workflow such as <a href="/construction-inspection-software" className="text-indigo-600 underline">construction inspections</a> or <a href="/construction-management-software" className="text-indigo-600 underline">project coordination</a>, then expand based on what the pilot shows the team actually needs.
        </p>
      </section>

      <p className="my-8 text-slate-600 leading-relaxed">
        Keep the initial rollout narrow enough to learn from. A checklist that field staff can complete and a report that office reviewers can use are more useful starting points than enabling many modules before the underlying handoff is clear.
      </p>

      <ComparisonTable
        title="SpaceCapture vs Single-Purpose Construction Software"
        features={[
          {
            feature: 'Modules',
            spaceCapture: 'All-in-one',
            competitors: 'Single purpose (or expensive bundle)',
          },
          {
            feature: 'Mobile experience',
            spaceCapture: 'Native, offline-first',
            competitors: 'Web-first or limited mobile',
          },
          {
            feature: 'AI defect detection',
            spaceCapture: 'Built in',
            competitors: 'Requires add-on',
          },
          {
            feature: 'Pricing',
            spaceCapture: 'Per user, transparent',
            competitors: 'Per module, often opaque',
          },
          {
            feature: 'Free tier',
            spaceCapture: 'Yes',
            competitors: 'Rare',
          },
        ]}
      />

      <FaqSection items={faqs} />

      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [serviceSchema, faqSchema, breadcrumbSchema],
        }}
      />
    </SeoLandingPage>
  );
}
