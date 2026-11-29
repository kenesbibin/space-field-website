import React from 'react';

export type WorkflowExtension = {
  title: string;
  detail: string;
};

export function PracticalWorkflowExtension({
  topic,
  intro,
  steps,
  limitations,
  checklist,
  fieldNotes,
}: {
  topic: string;
  intro: string;
  steps: WorkflowExtension[];
  limitations: string;
  checklist: string[];
  fieldNotes: string;
}) {
  return (
    <section className="my-12 rounded-2xl border border-slate-200 bg-slate-50 p-7 md:p-9 not-prose">
      <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Practical guide</p>
      <h2 className="mt-2 text-2xl font-bold text-slate-900">A Practical Workflow for {topic}</h2>
      <p className="mt-4 leading-relaxed text-slate-700">{intro}</p>
      <ol className="mt-6 space-y-4 list-decimal pl-6 marker:font-bold marker:text-indigo-700">
        {steps.map((step) => (
          <li key={step.title} className="pl-1 text-slate-700">
            <strong>{step.title}:</strong> {step.detail}
          </li>
        ))}
      </ol>
      <h3 className="mt-8 text-xl font-bold text-slate-900">Limitations and safeguards</h3>
      <p className="mt-3 leading-relaxed text-slate-700">{limitations}</p>
      <h3 className="mt-7 text-xl font-bold text-slate-900">Before a team adopts the process</h3>
      <ul className="mt-3 space-y-2 list-disc pl-6 text-slate-700">
        {checklist.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <h3 className="mt-7 text-xl font-bold text-slate-900">Applying this guidance on a live project</h3>
      <p className="mt-3 leading-relaxed text-slate-700">{fieldNotes}</p>
      <p className="mt-6 leading-relaxed text-slate-700">
        Run a small pilot with the people who will capture and review the information. Record what worked, where context was missing and which decisions still require a qualified person. This makes the workflow specific to the project rather than relying on a general product claim.
      </p>
    </section>
  );
}
