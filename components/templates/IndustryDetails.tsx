import Link from 'next/link';
import { IndustryData } from '@/lib/seo-data';

const INDUSTRY_WORKFLOWS: Record<string, { heading: string; context: string; steps: { title: string; detail: string }[]; checklist: string[] }> = {
  construction: {
    heading: 'A Field-to-Office Workflow for Construction Teams',
    context: 'Construction inspections happen across trades, floors and project phases. A useful record needs to identify the work area, show the observed condition and make it clear who reviews the finding. Teams can use the same capture principles for a safety walk, a QA/QC check or a pre-handover punch list while keeping each checklist aligned to its own acceptance criteria.',
    steps: [
      { title: 'Prepare the walk', detail: 'Select the phase-specific checklist, identify the area and assign an inspector and reviewer before the crew begins.' },
      { title: 'Capture evidence', detail: 'Record observations with location context, photos and notes; continue offline in areas where the network is unavailable.' },
      { title: 'Review and route', detail: 'A supervisor confirms the item, adds trade or priority context and assigns the next action under project rules.' },
      { title: 'Verify closeout', detail: 'Use a follow-up walk to record the current condition and keep the evidence beside the original observation.' },
    ],
    checklist: ['Name the room, level, grid or work package.', 'Define who can confirm a defect and its priority.', 'Specify photo and sign-off requirements.', 'Agree how completed items are re-inspected.'],
  },
  'facility-management': {
    heading: 'A Repeatable Facility Inspection and Maintenance Workflow',
    context: 'Facility teams look after buildings that remain in use while inspections and maintenance continue around occupants, vendors and operating hours. The workflow should make it easy to identify an asset, record its condition, document access limits and pass the issue to the right maintenance role. Recurring schedules and asset histories should follow the facility policy rather than an informal spreadsheet.',
    steps: [
      { title: 'Identify the asset', detail: 'Use the facility, floor, room or asset identifier so later reviewers can find the same equipment and inspection history.' },
      { title: 'Record condition', detail: 'Capture checklist responses, readings, photos and any access restrictions while at the asset.' },
      { title: 'Review the exception', detail: 'A supervisor checks the evidence, determines whether maintenance follow-up is required and assigns an owner.' },
      { title: 'Confirm the work', detail: 'The technician records the action taken and the next inspection date according to the asset maintenance plan.' },
    ],
    checklist: ['Use the facility asset register as the naming source.', 'Separate urgent hazards from routine maintenance observations.', 'Record vendor, access and permit requirements.', 'Keep maintenance closure evidence attached to the record.'],
  },
  'hvac-plumbing': {
    heading: 'A Service-Visit Workflow for HVAC and Plumbing Teams',
    context: 'A service visit may involve dispatch details, equipment history, readings, photos, parts and a customer sign-off. Keeping these details in one job record helps the next technician understand what was checked and what remains open. Preventive maintenance checklists should reflect the equipment type and applicable service procedure; a generic checklist is not a substitute for technical requirements.',
    steps: [
      { title: 'Review the job', detail: 'Check the service location, reported issue, equipment identifier and relevant history before dispatch.' },
      { title: 'Inspect on site', detail: 'Record the requested checks, measurements, photos and work notes on the device, including in mechanical rooms without signal.' },
      { title: 'Explain the outcome', detail: 'Document what was completed, what needs parts or a return visit and any condition that requires escalation.' },
      { title: 'Close the service record', detail: 'Collect the required sign-off and leave the job history available for future maintenance visits.' },
    ],
    checklist: ['Confirm equipment and location identifiers.', 'Use trade-approved inspection criteria and readings.', 'Record access, safety and customer-notification needs.', 'Distinguish completed work from recommended follow-up.'],
  },
  insurance: {
    heading: 'A Consistent Property-Condition Capture Workflow',
    context: 'Property and insurance inspections depend on a clear record of what was visible at a particular location and time. Inspectors need a repeatable way to document the area, the reported condition, relevant photos and limitations such as restricted access or weather. In regions with varied building ages, weather exposure and construction types, note which visible condition is being documented and avoid inferring concealed damage from a surface image. The record supports review; coverage, liability and claim decisions remain with the responsible insurer and qualified professionals.',
    steps: [
      { title: 'Confirm the inspection scope', detail: 'Record the property, areas requested for inspection and any access restrictions before capture.' },
      { title: 'Document observations', detail: 'Take contextual and close-up images, add notes and associate each observation with the correct location.' },
      { title: 'Review completeness', detail: 'Check that required views and supporting details are present, and note anything that could not be inspected.' },
      { title: 'Prepare the report', detail: 'Organize the evidence and observations for the reviewer without converting an image finding into an unsupported coverage conclusion.' },
    ],
    checklist: ['Keep reported damage separate from observed condition.', 'Use consistent photo angles and location labels.', 'Record uncertainty and inaccessible areas.', 'Follow insurer rules for retention and claim review.'],
  },
  logistics: {
    heading: 'A Vehicle and Delivery Exception Workflow',
    context: 'Logistics teams coordinate vehicle readiness, route activity, delivery exceptions and handoffs between drivers and dispatch. A structured inspection record can make pre-trip or post-trip checks easier to review, while an exception record can capture the location, time, evidence and next owner. Routing, maintenance and safety decisions should follow the fleet operator’s procedures.',
    steps: [
      { title: 'Start with the vehicle', detail: 'Identify the vehicle and driver and complete the required pre-trip or post-trip checks.' },
      { title: 'Document an exception', detail: 'Capture the issue, location, time and supporting evidence when a delivery, asset or route condition changes.' },
      { title: 'Notify the right role', detail: 'Route the record to dispatch, fleet maintenance or site operations according to the type of exception.' },
      { title: 'Record resolution', detail: 'Keep the action taken and any return-to-service check in the same operational history.' },
    ],
    checklist: ['Use fleet identifiers consistently.', 'Separate safety-critical checks from general observations.', 'Define who receives each exception type.', 'Keep delivery notes and inspection evidence searchable.'],
  },
  manufacturing: {
    heading: 'A Production-Floor Quality and Safety Workflow',
    context: 'Manufacturing inspections take place around lines, machines, shifts and controlled work areas. Inspection records should identify the line or asset, the production context and the criterion being checked. If an observation requires a stop, escalation or corrective action, the responsible operator and reviewer should be defined by the site procedure.',
    steps: [
      { title: 'Select the line or asset', detail: 'Use a consistent equipment identifier and the correct shift or inspection checklist.' },
      { title: 'Capture the observation', detail: 'Record the check result, readings and photo evidence while preserving any safety or access constraints.' },
      { title: 'Escalate exceptions', detail: 'Route non-conforming or unsafe conditions to the role authorized by plant procedures.' },
      { title: 'Verify corrective action', detail: 'Document the follow-up check and retain a traceable record for quality review.' },
    ],
    checklist: ['Tie records to line, machine and shift.', 'Use approved quality and safety criteria.', 'Record readings with units and context.', 'Preserve sign-off and corrective-action history.'],
  },
  'oil-gas': {
    heading: 'A Remote Asset Inspection Workflow for Oil and Gas',
    context: 'Oil and gas field work may take place across remote assets, shifts and hazardous areas. Digital capture can organize inspection observations, photos, readings and follow-up while the crew is on site, including when connectivity is unavailable. The platform is a recordkeeping aid; operators must continue to follow their site safety procedures, permit controls and applicable technical standards.',
    steps: [
      { title: 'Plan the safe access', detail: 'Confirm the approved work scope, asset identifier, permit conditions and required inspection checklist.' },
      { title: 'Capture in the field', detail: 'Record observations, readings and visual evidence on the device, noting any access or visibility limits.' },
      { title: 'Sync and review', detail: 'Synchronize when connected and have the authorized reviewer validate the information and required escalation.' },
      { title: 'Track corrective work', detail: 'Keep the action owner, status and verification record connected to the original inspection.' },
    ],
    checklist: ['Use approved access and permit processes.', 'Record asset, time, location and shift.', 'Identify any observation requiring immediate escalation.', 'Retain evidence with corrective-action history.'],
  },
  'real-estate': {
    heading: 'A Property Inspection and Handover Workflow',
    context: 'Property teams may inspect units at acquisition, during renovation, before tenant handover or as part of ongoing condition review. Reports are more useful when the inspection scope is clear, each observation has a room or asset location and photographs are attached to the finding. For a portfolio spanning different building ages, tenant types and maintenance arrangements, use a consistent property identifier while allowing the checklist to reflect the building and purpose of the visit. The organization should define its own property-condition criteria and decide which items need repair, monitoring or specialist assessment.',
    steps: [
      { title: 'Define the inspection scope', detail: 'Record the property, unit, common areas and purpose of the visit, such as handover or condition review.' },
      { title: 'Walk and document', detail: 'Use a room-by-room checklist, capture context and detail images, and record access limitations.' },
      { title: 'Review and prioritize', detail: 'A property lead checks completeness and routes confirmed maintenance items to the responsible party.' },
      { title: 'Retain the condition record', detail: 'Keep the report available for the next inspection or handover, with its photos and review notes.' },
    ],
    checklist: ['Use a consistent property, building and unit identifier.', 'Separate observed facts from recommendations.', 'Note uninspected or inaccessible areas.', 'Agree how tenant, owner and contractor access is documented.'],
  },
  'utilities-energy': {
    heading: 'A Distributed Utility Asset Inspection Workflow',
    context: 'Utility crews inspect assets spread across a service territory, from roadside equipment to facilities and remote infrastructure. A usable field record needs a reliable asset or location reference, the inspection condition and any follow-up priority. Offline capture helps crews record information where network coverage is limited, then synchronize it for review according to utility operating procedures.',
    steps: [
      { title: 'Locate the asset', detail: 'Use the utility asset identifier, route, pole, cabinet or facility reference to anchor the inspection.' },
      { title: 'Complete the check', detail: 'Record the approved checklist, readings, photos and any conditions that prevented a full inspection.' },
      { title: 'Route the exception', detail: 'Send a confirmed issue to the maintenance or operations role responsible for that asset type.' },
      { title: 'Verify and retain', detail: 'Document the follow-up inspection or repair status and keep the evidence with the asset history.' },
    ],
    checklist: ['Follow utility safety and access controls.', 'Record the exact asset and route context.', 'Use approved condition and priority definitions.', 'Document outage, repair and verification handoffs.'],
  },
  telecommunications: {
    heading: 'A Network-Site Inspection and Closeout Workflow',
    context: 'Telecommunications field teams inspect distributed network assets such as towers, cabinets, equipment rooms and fiber routes. Consistent records help teams identify the site, document installation or maintenance conditions, and hand off findings between technicians, network operations and contractors. The checklist should reflect the operator’s engineering, safety and regulatory requirements for each asset class.',
    steps: [
      { title: 'Identify the network site', detail: 'Record the site and asset identifiers, visit purpose, work order and vendor or crew.' },
      { title: 'Capture installation or condition', detail: 'Use checklist responses and photos to document the inspected equipment, access conditions and observed issue.' },
      { title: 'Review evidence', detail: 'A reviewer checks that required views and closeout fields are complete before accepting the record.' },
      { title: 'Coordinate the next action', detail: 'Route a confirmed finding to the responsible maintenance, construction or network role and track verification.' },
    ],
    checklist: ['Keep site and equipment identifiers consistent.', 'Document access and safety observations.', 'Use required installation and closeout criteria.', 'Define contractor review and acceptance roles.'],
  },
};

export function IndustryDetails({ data }: { data: IndustryData }) {
  if (!data) return null; // Safety check
  const workflow = INDUSTRY_WORKFLOWS[data.slug];
  const industryFaqs = [
    {
      question: `What should a ${data.slug.replace(/-/g, ' ')} inspection record include?`,
      answer: `At minimum, record the site or asset identifier, inspection purpose, date, observation, relevant evidence and any access or visibility limitation. For ${data.slug.replace(/-/g, ' ')} work, also use the project-approved checklist and acceptance criteria. The reviewer and follow-up owner should be clear before the record is treated as complete.`,
    },
    {
      question: 'Can field inspections be captured without a reliable internet connection?',
      answer: 'SpaceCapture supports offline inspection capture on the mobile workflow and synchronization when connectivity returns. Teams should test sync and device procedures on a representative site before relying on them for an operational rollout.',
    },
    {
      question: 'Who decides whether a finding is acceptable or requires action?',
      answer: 'The authorized project, safety, quality or maintenance reviewer decides using the applicable contract, specification, regulation and organization procedure. An automated flag or field record can support review, but it does not replace professional judgment or formal approval.',
    },
  ];

  let hasLinkedInspection = false; // Track first occurrence globally for this page render

  return (
    <div className="bg-white pb-20 pt-16 border-t border-slate-100">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12">
           
           {/* SIDEBAR (Table of Contents) */}
           <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-28 space-y-2 border-l-2 border-slate-100 pl-4">
                 <h4 className="font-bold text-slate-900 mb-4 text-sm uppercase tracking-wider">In this guide</h4>
                 {data.chapters.map((chapter) => (
                   <a 
                     key={chapter.id} 
                     href={`#${chapter.id}`}
                     className="block text-slate-600 hover:text-indigo-600 transition-colors text-sm py-1"
                   >
                     {chapter.title}
                   </a>
                 ))}
                 <div className="pt-6">
                    <Link 
                      href="/request-a-demo" 
                      className="block w-full py-3 px-4 bg-slate-900 text-white text-center font-bold rounded-lg hover:bg-slate-800 transition"
                    >
                      Book a Demo
                    </Link>
                 </div>
              </div>
           </aside>

           {/* MAIN ARTICLE CONTENT */}
            <article className="lg:col-span-9 prose prose-base md:prose-lg prose-slate max-w-none break-words">
              {data.chapters.map((chapter) => (
                <div key={chapter.id} id={chapter.id} className="scroll-mt-28 mb-16">
                   <h2 className="text-3xl font-bold text-slate-900 mb-6">{chapter.title}</h2>
                   <div className="space-y-4">
                     {chapter.paragraphs.map((paragraph, idx) => {
                        // Internal Linking Logic: Link first mention of "inspection"
                        if (!hasLinkedInspection && paragraph.toLowerCase().includes('inspection')) {
                            const regex = /(inspection)/i;
                            const parts = paragraph.split(regex);
                            // Find the matching part index (first occurrence)
                            const matchIndex = parts.findIndex(p => p.toLowerCase() === 'inspection');

                            if (matchIndex !== -1) {
                              hasLinkedInspection = true;
                              return (
                                <p key={idx} className="text-slate-600 leading-relaxed break-words">
                                  {parts.map((part, i) =>
                                    i === matchIndex ? (
                                      <Link key={i} href="/ai-detection" className="text-blue-600 underline font-medium hover:text-blue-800">
                                        {part}
                                      </Link>
                                    ) : (
                                      <span key={i}>{part}</span>
                                    ),
                                  )}
                                </p>
                              );
                            }
                        }

                        return (
                          <p key={idx} className="text-slate-600 leading-relaxed break-words">
                            {paragraph}
                          </p>
                        );
                     })}
                   </div>
                </div>
              ))}

              {workflow && (
                <section id="field-workflow" className="scroll-mt-28 mb-16 rounded-2xl border border-slate-200 bg-slate-50 p-8 not-prose">
                  <h2 className="text-3xl font-bold text-slate-900">{workflow.heading}</h2>
                  <p className="mt-4 leading-relaxed text-slate-600">{workflow.context}</p>
                  <ol className="mt-6 space-y-4 list-decimal pl-6 marker:font-bold marker:text-indigo-600">
                    {workflow.steps.map((step) => (
                      <li key={step.title} className="pl-1 text-slate-700">
                        <strong>{step.title}:</strong> {step.detail}
                      </li>
                    ))}
                  </ol>
                  <h3 className="mt-8 text-xl font-bold text-slate-900">Before the team starts</h3>
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    {workflow.checklist.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="mt-6 leading-relaxed text-slate-600">
                    Use a small, representative site workflow to check that field staff can capture the required information and reviewers can find it. Treat this as a process test, not a claim about a specific customer's results. The applicable inspection criteria, safety rules and approval authority remain defined by the organization and its project requirements.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                    <Link href="/field-inspection-software" className="text-indigo-700 underline">Explore field inspection workflows</Link>
                    <Link href="/sample-inspection-reports" className="text-indigo-700 underline">View sample reports</Link>
                  </div>
                </section>
              )}

              {workflow && (
                <section id="industry-faq" className="scroll-mt-28 mb-16 not-prose">
                  <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
                  <div className="mt-6 space-y-5">
                    {industryFaqs.map((faq) => (
                      <article key={faq.question} className="rounded-xl border border-slate-200 bg-white p-6">
                        <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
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
                        mainEntity: industryFaqs.map((faq) => ({
                          '@type': 'Question',
                          name: faq.question,
                          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                        })),
                      }),
                    }}
                  />
                </section>
              )}
           </article>
        </div>
      </div>
    </div>
  );
}
