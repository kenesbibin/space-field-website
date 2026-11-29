import Link from 'next/link';
import { PersonaData } from '@/lib/seo-data';
import { CheckCircle2, ArrowRight, AlertCircle, Video, Sparkles } from 'lucide-react';
import CallToAction from '../CallToAction';

const ROLE_WORKFLOWS: Record<string, { heading: string; intro: string; steps: { title: string; detail: string }[]; review: string; checklist: string[] }> = {
  'general-contractors': {
    heading: 'A General Contractor’s Field-to-Office Workflow',
    intro: 'General contractors coordinate work across areas, trades, schedules and project requirements. A shared field record can help a superintendent document an observation once, then provide the context a project manager needs to review and route it. The team still sets its own approval roles, construction schedule and acceptance criteria.',
    steps: [
      { title: 'Prepare the inspection', detail: 'Choose the safety, quality or closeout checklist, identify the area and assign the field lead and reviewer.' },
      { title: 'Capture conditions', detail: 'Record observations with photos, location details and notes, including where access or connectivity is limited.' },
      { title: 'Coordinate trades', detail: 'Review confirmed findings, assign the responsible trade and record the requested follow-up.' },
      { title: 'Track verification', detail: 'Complete a follow-up check and retain the evidence and decision in the project record.' },
    ],
    review: 'A GC review should separate new observations from items already assigned or awaiting verification. Agree on status labels and who may close an item before the first project pilot.',
    checklist: ['Project area and work package are clear.', 'Photo and sign-off requirements are defined.', 'Each finding has an owner and next step.', 'Subcontractor access matches project policy.'],
  },
  'facility-managers': {
    heading: 'A Facility Manager’s Inspection and Maintenance Cycle',
    intro: 'Facility managers coordinate recurring inspections, assets, vendors and building users. An inspection record is most useful when it identifies the asset and location, captures the observed condition and routes the next action to a responsible role. Use the facility’s existing maintenance standards and life-safety requirements to determine what needs escalation.',
    steps: [
      { title: 'Set the asset scope', detail: 'Choose the building, room or equipment record and select the inspection checklist for that visit.' },
      { title: 'Capture the condition', detail: 'Record required checks, photos and readings on site, with notes about access limits or observed hazards.' },
      { title: 'Route maintenance', detail: 'A facility lead reviews the issue and assigns vendor or internal follow-up according to site procedure.' },
      { title: 'Update the history', detail: 'Document work completed, outstanding parts or follow-up needs and the next inspection date.' },
    ],
    review: 'Keep routine maintenance separate from urgent safety issues so the review queue reflects the facility’s escalation rules. Record vendor activity and required sign-off in the same asset history where possible.',
    checklist: ['Building, floor, room and asset identifiers are consistent.', 'Inspection interval follows the maintenance plan.', 'Access and occupant coordination are noted.', 'Vendor work has a review and closure owner.'],
  },
  subcontractors: {
    heading: 'A Subcontractor’s Daily Evidence and Handoff',
    intro: 'Subcontractors need a clear record of what work was completed, where crews worked and what conditions affected progress. Digital field capture can keep a daily note, photos and location context together for the project team. Follow the general contractor’s documentation, safety and change-order procedures; a photo record supports communication but does not replace required approvals.',
    steps: [
      { title: 'Identify the work area', detail: 'Record the project, floor, zone or work package and the crew or trade associated with the shift.' },
      { title: 'Document progress', detail: 'Capture completed work, site conditions, deliveries or access blockers with concise notes and photos.' },
      { title: 'Submit the handoff', detail: 'Share the record through the agreed project workflow so the GC can review dependencies or constraints.' },
      { title: 'Keep follow-up visible', detail: 'Record requested corrections or questions and update the status when the work is revisited.' },
    ],
    review: 'Use factual descriptions and capture the date and location. If a condition may affect scope, schedule or payment, follow the contract notice and approval process rather than relying on an informal photo message.',
    checklist: ['Record date, project area and work package.', 'Include evidence for completed or blocked work.', 'Note dependencies and who was notified.', 'Follow the project’s change and approval process.'],
  },
  'property-developers': {
    heading: 'A Developer’s Portfolio Review Workflow',
    intro: 'Property developers may oversee multiple sites through different contractors and project phases. A consistent field record helps a portfolio reviewer understand the location, visible condition and status of a reported item without implying that one photo is a complete progress measurement. Define milestone evidence and review responsibilities with the project team.',
    steps: [
      { title: 'Choose the milestone', detail: 'Identify the project, area and milestone or quality checkpoint being reviewed.' },
      { title: 'Capture site evidence', detail: 'Collect dated photos, observations and relevant notes from the field team or authorized reviewer.' },
      { title: 'Compare with project criteria', detail: 'Review the evidence against the approved drawings, specification or milestone definition.' },
      { title: 'Route decisions', detail: 'Document questions and follow-up to the project manager, consultant or contractor responsible.' },
    ],
    review: 'When evidence is used for payment, milestone or acceptance discussions, use the contractual review process and supporting records. Keep observation, interpretation and formal approval distinct.',
    checklist: ['Project and milestone names match portfolio reporting.', 'Evidence shows date and area.', 'Reviewers can find the governing project criteria.', 'Open issues have a responsible contact.'],
  },
  'architects-engineers': {
    heading: 'An Architect or Engineer’s Site Observation Workflow',
    intro: 'Design and engineering teams use site visits to document visible conditions, clarify questions and communicate observations against project documents. A structured record can attach a photo and location to an observation so the design team can review it later. The record should make clear what was observed and what needs a separate technical assessment.',
    steps: [
      { title: 'Prepare the visit', detail: 'Identify the drawing set, specification section, area and purpose of the observation.' },
      { title: 'Capture what is visible', detail: 'Record the condition and photo context, noting areas that were concealed, inaccessible or outside the visit scope.' },
      { title: 'Reference the design question', detail: 'Link the observation to the relevant drawing or request for information process used by the project.' },
      { title: 'Review and communicate', detail: 'Route the note to the responsible design or construction role and record the response or next action.' },
    ],
    review: 'A field observation describes conditions seen during a visit; it is not automatically an instruction, approval or certification. Keep formal design decisions in the project’s authorized document and RFI processes.',
    checklist: ['Use current drawing and revision references.', 'Identify the exact area or element.', 'Separate observed facts from interpretation.', 'Record the follow-up channel and responsible role.'],
  },
};

export function PersonaTemplate({ data }: { data: PersonaData }) {
  const SIGN_IN_URL = 'https://app.pmspace.ai/login?type=SpaceCapture&moduleId=7a36674e-f8d6-4962-a0dc-105b50b4849c&invite=guest/login';
  const workflow = ROLE_WORKFLOWS[data.slug];
  const roleFaqs = workflow ? [
    {
      question: `Which information should ${data.slug.replace(/-/g, ' ')} teams capture first?`,
      answer: `${workflow.steps[0].detail} Start with the fields needed to identify the work, evidence and next owner, then add other details only when they support a decision or required record.`,
    },
    {
      question: 'Who should review and approve field information?',
      answer: workflow.review,
    },
    {
      question: 'Can the field workflow operate when a site has limited connectivity?',
      answer: 'SpaceCapture supports offline field capture with synchronization when connectivity returns. Test the device, account permissions and sync behavior in the conditions your team expects before making the process standard.',
    },
  ] : [];

  return (
    <div className="flex flex-col gap-20 pb-0">
      {/* HERO */}
      <section className="relative pt-10 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-slate-900 text-white">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-500/20 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold text-purple-300 bg-purple-900/50 border border-purple-700/50 rounded-full">
            Solutions for {data.slug.replace('-', ' ').toUpperCase()}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight break-words">
            {data.hero.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            {data.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={SIGN_IN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-purple-600 rounded-lg hover:bg-purple-500 transition-all shadow-lg shadow-purple-600/25">
              {data.hero.ctaSecondary} <ArrowRight className="ml-2 w-4 h-4" />
            </a>
            <Link href="/request-a-demo" className="inline-flex items-center justify-center px-8 py-4 font-bold text-slate-900 bg-white rounded-lg hover:bg-slate-50 transition-all">
              {data.hero.ctaPrimary}
            </Link>
          </div>
        </div>
      </section>

      {/* PAIN POINTS */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 break-words">{data.painPoints.title}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {data.painPoints.items.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-slate-900 text-white py-24 mx-4 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full"></div>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight break-words">{data.benefits.title}</h2>
            <ul className="space-y-8">
              {data.benefits.items.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center mr-4 mt-1">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-800/30 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50">
            <div className="mb-6 pb-4 border-b border-slate-700/50">
              <h3 className="text-xl font-bold text-purple-300 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                {data.aiFeatures.title}
              </h3>
            </div>
            <div className="space-y-6">
              {data.aiFeatures.items.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1 w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 flex-shrink-0">
                    <item.icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {workflow && (
        <section className="max-w-6xl mx-auto px-4 w-full">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 md:p-10">
            <p className="text-sm font-bold uppercase tracking-wider text-purple-700">Role-specific workflow</p>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">{workflow.heading}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{workflow.intro}</p>
            <ol className="mt-6 grid md:grid-cols-2 gap-5 list-decimal pl-6 marker:font-bold marker:text-purple-700">
              {workflow.steps.map((step) => (
                <li key={step.title} className="pl-1 text-slate-700">
                  <strong>{step.title}:</strong> {step.detail}
                </li>
              ))}
            </ol>
            <h3 className="text-xl font-bold text-slate-900 mt-8">Review and handoff</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{workflow.review}</p>
            <h3 className="text-xl font-bold text-slate-900 mt-7">Before using the workflow</h3>
            <ul className="mt-3 grid md:grid-cols-2 gap-2 list-disc pl-6 text-slate-600">
              {workflow.checklist.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h3 className="text-xl font-bold text-slate-900 mt-8">Make the handoff work for this role</h3>
            <p className="mt-2 leading-relaxed text-slate-600">
              Start with the issue highlighted on this page—{data.painPoints.items[0].title.toLowerCase()}—and map the people who provide information, review it and decide the next action. Record which details the role needs at each handoff, rather than asking every user to complete the same long form. This keeps capture focused on the decisions the role actually makes.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              The role can use a small pilot to test the workflow with a real checklist and a representative project area. Ask participants to complete the task on their usual device, then ask the next reviewer to find the evidence and explain what they would do with it. Note confusion, missing context and steps that still rely on a separate spreadsheet or message.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Before expanding, agree on ownership for corrections, approvals, escalation and closeout. Keep the existing safety, contract, design and maintenance procedures as the authority for those decisions. Review the pilot with the people who will use the process, revise the form and instructions, and then decide whether the workflow is ready for another team or site.
            </p>
            <div className="mt-8 rounded-xl bg-purple-50 p-6">
              <h3 className="text-lg font-bold text-purple-900">Start with one representative task</h3>
              <p className="mt-2 text-purple-900 leading-relaxed">
                Choose a recurring field task and test it with the people who capture, review and act on the information. Confirm that the form asks only for useful details, the evidence is readable on a mobile device and each role understands the next step. This is a suggested evaluation method, not a claim about customer outcomes.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <Link href="/field-inspection-software" className="text-purple-800 underline">Explore field inspection workflows</Link>
                <Link href="/sample-inspection-reports" className="text-purple-800 underline">View sample reports</Link>
              </div>
            </div>
            <section className="mt-10 border-t border-slate-200 pt-8">
              <h3 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h3>
              <div className="mt-5 space-y-4">
                {roleFaqs.map((faq) => (
                  <article key={faq.question} className="rounded-xl border border-slate-200 bg-white p-6">
                    <h4 className="font-bold text-slate-900">{faq.question}</h4>
                    <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                  </article>
                ))}
              </div>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: roleFaqs.map((faq) => ({
                      '@type': 'Question',
                      name: faq.question,
                      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                    })),
                  }),
                }}
              />
            </section>
          </div>
        </section>
      )}

      <CallToAction />
    </div>
  );
}
