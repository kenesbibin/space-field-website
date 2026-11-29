import Link from 'next/link';

type CompetitorEvaluationGuideProps = {
  competitor: string;
  category: 'compare' | 'alternative';
};

export function CompetitorEvaluationGuide({ competitor, category }: CompetitorEvaluationGuideProps) {
  const isAlternative = category === 'alternative';
  const compareFaqs = [
    {
      question: `How should I compare SpaceCapture and ${competitor}?`,
      answer: 'Test both products against the same field task, people, devices and acceptance criteria. Compare the capture, review, evidence, integration and follow-up steps, then confirm current plan details directly with each provider.',
    },
    {
      question: `Is SpaceCapture a replacement for every ${competitor} workflow?`,
      answer: 'Not necessarily. Product scope and project requirements differ. Identify which workflows must be covered, which tools your organization already uses and whether systems may operate alongside one another before deciding to replace anything.',
    },
    {
      question: `Where can I verify current ${competitor} features and pricing?`,
      answer: `Check ${competitor}'s current public documentation, product plans and written quotation. Availability may vary by plan, region, configuration, integration and release version; confirm requirements with the provider before purchasing.`,
    },
  ];
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-16">
      <div className="mx-auto max-w-5xl px-4">
        <p className="text-sm font-bold uppercase tracking-wider text-indigo-700">
          Product evaluation guide
        </p>
        <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
          How to Evaluate {competitor} for Your Field Workflow
        </h2>
        <p className="mt-4 leading-relaxed text-slate-600">
          Feature lists are a starting point, not a substitute for testing the work your team actually does. Capabilities, integrations, packaging and pricing can change by plan, region and product version. Confirm current details with {competitor} and SpaceCapture before deciding. The steps below help a team compare fit using its own requirements rather than relying on a generic score.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">1. Define the job to be done</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Write down one inspection or field process that needs attention. Examples include a safety walk, quality checklist, progress record or handover review. Note who captures information, who reviews it and what output the next person needs. If your main need is broader project administration, include those scheduling, document or coordination requirements too.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">2. Test in realistic site conditions</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Use a representative device, form and site condition. Include a low-connectivity area if offline work matters. Ask an inspector to capture an observation and evidence, then ask a reviewer to find the record, understand its context and identify the next action. Record where extra typing, duplicate entry or manual handoff is still required.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">3. Validate evidence and control</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Check how photos, location details, forms, approvals and changes are stored and exported. If AI analysis is part of the evaluation, confirm which image conditions and defect categories are supported, how a person reviews suggestions, and how the team records a correction or false positive. Do not treat an automated flag as a final engineering or safety decision.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">4. Compare rollout and total fit</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Confirm the requirements that affect deployment: user roles, existing systems, data export, security review, support, training and pricing. Ask both vendors to demonstrate the same scenario and make a checklist of verified answers. A good fit is the option that supports the required process with clear ownership, usable evidence and an acceptable operating model.
            </p>
          </article>
        </div>

        <div className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50 p-6">
          <h3 className="text-lg font-bold text-indigo-950">Suggested evaluation record</h3>
          <p className="mt-2 leading-relaxed text-indigo-900">
            For each step, record the task, user role, time or effort observed, evidence available, offline behavior, required integrations and unresolved questions. Use the same test for each product. This makes the comparison more repeatable and helps stakeholders separate demonstrated capabilities from assumptions.
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/field-inspection-software" className="text-indigo-800 underline">Field inspection workflow</Link>
            <Link href="/sample-inspection-reports" className="text-indigo-800 underline">Sample inspection reports</Link>
            <Link href="/pricing" className="text-indigo-800 underline">SpaceCapture plans</Link>
          </div>
        </div>
        <section className="mt-10">
          <h3 className="text-2xl font-bold text-slate-900">Questions to confirm with both providers</h3>
          <p className="mt-3 leading-relaxed text-slate-600">
            Ask each vendor to show the same task from start to finish, including setup, capture, review, export and any integration your team depends on. Confirm whether a capability is included in the plan being quoted, requires configuration or a separate service, and works on the devices and in the regions your team uses. For operational requirements, ask how permissions, data retention, offline synchronization and support are handled.
          </p>
          <p className="mt-3 leading-relaxed text-slate-600">
            If the team has a formal security or compliance review, prepare those requirements before the product demonstration. Record answers with their source and date because product packaging may change. Do not rely on a comparison table alone for purchasing, security, engineering or compliance decisions.
          </p>
        </section>
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-bold text-slate-900">Check integration and data flow</h3>
          <p className="mt-3 leading-relaxed text-slate-600">
            Draw a simple map of the systems that touch the workflow: the field device, project-management platform, document store, identity provider and reporting destination. Ask what data is exchanged, in which direction, how often and under whose credentials. Confirm whether an integration is native, configured through a third party or requires custom development. Test a representative record, including attachments and updates, rather than relying on a connector name alone.
          </p>
        </section>
        <section className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">Check governance and access</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              List the data classifications, retention periods, access roles, regional requirements and audit evidence your organization needs. Ask how administrators review permissions, how former users are removed and how records are exported or deleted at the end of a project. Document which answers require security, legal or procurement review.
            </p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">Compare total operating effort</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              Include more than subscription price. Estimate the time to configure forms, train crews, maintain integrations, review exceptions and support users. Note any hardware, storage, implementation or service costs that apply to your deployment. Use the same team size and project scope when asking providers for commercial estimates.
            </p>
          </article>
        </section>
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-bold text-slate-900">A simple pilot scorecard</h3>
          <p className="mt-2 leading-relaxed text-slate-600">
            After each trial, ask the same people to rate the same items: ease of capture, completeness of evidence, time needed to review, offline behavior, clarity of follow-up and effort to retrieve a past record. Note any blockers and the exact plan or configuration demonstrated. This scorecard documents your team's experience; it is not a universal product ranking.
          </p>
        </section>
        {category === 'alternative' && (
          <section className="mt-8">
            <h3 className="text-2xl font-bold text-slate-900">Plan a Transition Without Losing Project Context</h3>
            <p className="mt-3 leading-relaxed text-slate-600">
              If your team is considering a move from {competitor}, first identify which records must remain available and which workflows will continue in another system. List active projects, forms, users, permissions, attachments, open issues and reporting needs. Ask both vendors what export or migration options are supported today, which data fields map directly and which require manual review.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              A controlled pilot can reduce disruption. Select one project or team, agree on a start date and keep the current process available until the pilot's records have been checked. Test a representative record from creation through export or closeout. Confirm that the receiving team can find the evidence, understand the status and meet the project's retention and access requirements.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Do not assume that importing a project automatically transfers its history, comments, audit trail or relationships. Document what moves, what remains in the prior system and who is responsible for preserving access. Confirm the transition plan with the vendors and your internal IT, security and project stakeholders before scheduling a wider rollout.
            </p>
          </section>
        )}
        {category === 'compare' && (
          <section className="mt-12 border-t border-slate-200 pt-10">
            <h2 className="text-3xl font-extrabold text-slate-900">Comparison FAQs</h2>
            <div className="mt-6 space-y-4">
              {compareFaqs.map((faq) => (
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
                  mainEntity: compareFaqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
                  })),
                }),
              }}
            />
          </section>
        )}
        <p className="mt-5 text-xs leading-relaxed text-slate-500">
          {isAlternative ? 'This page describes one possible alternative fit, not a claim that one product replaces every capability of another.' : 'This is a high-level comparison aid, not a certification of either product. Verify product statements against each vendor’s current public documentation and contract.'}
        </p>
      </div>
    </section>
  );
}
