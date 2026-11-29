import type { Metadata } from 'next'
import { getSoftwareSchema } from '@/components/seo/SoftwareSchema'
import StructuredData from '@/components/seo/StructuredData'
import HeroSection from '@/components/HeroSection'
import AppDownloadSection from '@/components/AppDownloadSection'
import Features from '@/components/Features'
import HomePageClient from '@/components/HomePageClient'
import IntroVoice from '@/components/IntroVoice'

export const metadata: Metadata = {
  title: 'Construction Field Inspection App & Audit Software',
  description: 'AI-powered field inspection software for construction & maintenance. Automate defect detection, daily reports, and safety compliance. Try it free.',
  alternates: {
    canonical: 'https://spacecapture.ai/',
  },
}

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    getSoftwareSchema(),
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://spacecapture.ai/",
        },
      ],
    },
  ],
}

export default function Home() {
  return (
    <>
      <StructuredData data={schema} />
      <IntroVoice />
      <HomePageClient
        topChildren={
          <>
            <HeroSection />
            <AppDownloadSection />
          </>
        }
        bottomChildren={
          <>
            <Features />
            <section className="py-12 bg-white">
              <div className="container mx-auto max-w-4xl px-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">SpaceCapture at a Glance</h2>
                <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50">
                      <tr className="text-xs uppercase tracking-wider text-slate-500">
                        <th className="px-5 py-3 font-semibold">Capability</th>
                        <th className="px-5 py-3 font-semibold">What you get</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-600">
                      <tr>
                        <td className="px-5 py-3 font-medium text-slate-900">Field inspections</td>
                        <td className="px-5 py-3">Mobile, offline-first inspections with photo evidence</td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-medium text-slate-900">AI defect detection</td>
                        <td className="px-5 py-3">Computer vision spots construction defects automatically</td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-medium text-slate-900">Reports</td>
                        <td className="px-5 py-3">Daily reports and instant reports generated from any device</td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-medium text-slate-900">Safety compliance</td>
                        <td className="px-5 py-3">Automated safety compliance tracking from the field</td>
                      </tr>
                      <tr>
                        <td className="px-5 py-3 font-medium text-slate-900">Platforms</td>
                        <td className="px-5 py-3">Android &amp; iOS in one mobile-first app</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="py-16 bg-white">
              <div className="container mx-auto max-w-5xl px-6">
                <div className="max-w-3xl mb-10">
                  <p className="text-sm font-bold uppercase tracking-wider text-blue-600">From site evidence to action</p>
                  <h2 className="text-3xl font-bold text-slate-900 mt-2">A Field Workflow That Keeps the Evidence With the Work</h2>
                  <p className="text-slate-600 mt-4 leading-relaxed">
                    A field inspection is useful only when its observations reach the people who need to act on them. SpaceCapture keeps capture, review and follow-up connected so teams can move from a site walk to an organized record without retyping notes from paper or sorting through unlabelled photo folders.
                  </p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <article className="rounded-2xl border border-slate-200 p-6">
                    <p className="text-sm font-bold text-blue-600">01 · Capture</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-2">Record the site as you inspect</h3>
                    <p className="text-slate-600 mt-3 leading-relaxed">Use a mobile checklist to record observations, attach photo or video evidence, add notes and collect a sign-off. The offline workflow supports inspections in basements, tunnels and other locations with unreliable connectivity.</p>
                  </article>
                  <article className="rounded-2xl border border-slate-200 p-6">
                    <p className="text-sm font-bold text-blue-600">02 · Review</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-2">Give each finding its context</h3>
                    <p className="text-slate-600 mt-3 leading-relaxed">Keep the observation beside its evidence, location and inspection details. Reviewers can understand what was recorded and decide which items need follow-up, instead of trying to infer context from a separate message or spreadsheet.</p>
                  </article>
                  <article className="rounded-2xl border border-slate-200 p-6">
                    <p className="text-sm font-bold text-blue-600">03 · Follow up</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-2">Turn observations into next steps</h3>
                    <p className="text-slate-600 mt-3 leading-relaxed">Share inspection reports with the project team, assign corrective work through your workflow and keep the record available for a later review. The handoff makes ownership and status easier to track across field and office roles.</p>
                  </article>
                </div>
                <div className="mt-8 rounded-xl bg-slate-50 p-6">
                  <h3 className="text-xl font-bold text-slate-900">Choose the starting point that fits your team</h3>
                  <p className="text-slate-600 mt-2 leading-relaxed">Start with a field inspection checklist, add <a href="/ai-defect-detection" className="text-blue-700 underline">AI defect detection</a> when image review is part of the task, or explore <a href="/how-it-works" className="text-blue-700 underline">how SpaceCapture turns captures into attributed answers</a>. Teams can also review <a href="/sample-inspection-reports" className="text-blue-700 underline">sample inspection reports</a> before choosing a workflow.</p>
                </div>
              </div>
            </section>
            <section className="py-16 bg-slate-50">
              <div className="container mx-auto max-w-5xl px-6 grid md:grid-cols-2 gap-10 items-start">
                <div>
                  <p className="text-sm font-bold uppercase tracking-wider text-blue-600">Built around field evidence</p>
                  <h2 className="text-3xl font-bold text-slate-900 mt-2">Keep Every Inspection Connected to Its Next Step</h2>
                  <p className="text-slate-600 mt-4 leading-relaxed">
                    Field teams often record an issue in one place, send its photo in another and wait for an office reviewer to recreate the details in a report. SpaceCapture brings the inspection record and supporting evidence together so the people reviewing the work can understand what was observed and what needs attention.
                  </p>
                  <p className="text-slate-600 mt-4 leading-relaxed">
                    Mobile capture supports teams working across active projects, remote sites and buildings where connectivity is inconsistent. Inspectors can record observations offline and sync later, while supervisors review the submitted information and organize follow-up through their project workflow.
                  </p>
                  <p className="text-slate-600 mt-4 leading-relaxed">
                    Teams can begin with one inspection process, learn what information reviewers need and then refine the form before using it more broadly. See the <a href="/how-it-works" className="text-blue-700 underline">capture-to-answer workflow</a> or explore <a href="/pricing" className="text-blue-700 underline">plans for getting started</a>.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-7">
                  <h3 className="text-xl font-bold text-slate-900">A useful first inspection</h3>
                  <ol className="list-decimal pl-5 mt-4 space-y-3 text-slate-600 marker:font-bold marker:text-blue-600">
                    <li>Choose a recurring checklist, such as a safety walk or quality review.</li>
                    <li>Set the required fields, photo evidence and sign-off for that inspection.</li>
                    <li>Have an inspector complete it on a phone, including in an offline area if needed.</li>
                    <li>Ask a supervisor to review the record and identify any follow-up items.</li>
                    <li>Review the report and refine the checklist before using it on more projects.</li>
                  </ol>
                  <p className="text-slate-600 mt-5 leading-relaxed">
                    This is a suggested evaluation workflow, not a customer result. Your inspection requirements and approval rules should follow your own project procedures.
                  </p>
                  <a href="/sample-inspection-reports" className="inline-block mt-4 text-blue-700 font-semibold underline">View sample inspection reports</a>
                </div>
              </div>
            </section>
            <section className="py-12 bg-slate-50">
              <div className="container mx-auto px-6 text-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Explore Our Solutions</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href="/field-inspection-software" className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors">
                    Field Inspection Software
                  </a>
                  <a href="/ai-defect-detection" className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors">
                    AI Defect Detection
                  </a>
                  <a href="/construction-software" className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors">
                    Construction Software
                  </a>
                  <a href="/pricing" className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:border-blue-500 hover:text-blue-600 transition-colors">
                    Pricing
                  </a>
                  <a href="/request-a-demo" className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-500 transition-colors">
                    Request a Demo
                  </a>
                </div>
              </div>
            </section>
          </>
        }
      />
    </>
  )
}
