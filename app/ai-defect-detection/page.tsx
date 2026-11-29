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
import { AlertTriangle, Eye, DollarSign } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Construction AI Defect Detection',
  description: 'Use computer vision to spot construction defects automatically. Our AI Defect Detection software reduces risk and improves quality control efficiency.',
  keywords: ['ai defect detection', 'automated defect recognition', 'construction computer vision', 'automated qa/qc', 'visual inspection ai'],
  alternates: {
    canonical: 'https://spacecapture.ai/ai-defect-detection',
  },
};

const faqs = [
  {
    question: "What types of defects can AI detect?",
    answer: "SpaceCapture's AI can identify a wide range of issues including concrete cracks, water intrusion, missing firestopping, safety hazards like missing guardrails, and PPE compliance."
  },
  {
    question: "How accurate is AI defect detection?",
    answer: "We train our models on millions of construction images, achieving over 90% accuracy in standard conditions. The system continuously learns and improves with your specific project data."
  },
  {
    question: "Do I need special cameras?",
    answer: "No. You can use standard smartphone cameras, 360-degree cameras, or drones. The platform is hardware-agnostic."
  },
  {
    question: "Can I train the AI for custom defects?",
    answer: "Yes, our 'AI Tuning Station' allows you to tag custom objects or defects specific to your project, training the model to recognize specialized installation requirements."
  },
  {
    question: "Does it integrate with Procore or Autodesk?",
    answer: "Yes, detected defects can be automatically pushed as observations or punch list items to major project management platforms via our API integrations."
  },
  {
    question: "Does AI replace the inspector's review?",
    answer: "No. AI flags potential issues in captured imagery so an inspector or quality lead can review the evidence, confirm whether it is a defect, and decide what action to take.",
  },
  {
    question: "What should a team prepare before using defect detection?",
    answer: "Start with clear images of the areas and conditions you want to inspect. Define the defect categories and review process for your project, then have a qualified person confirm flagged items before they become work orders or quality records.",
  },
  {
    question: "Can AI detect a defect that was not captured in a photo?",
    answer: "No. Image analysis can only assess the visual information present in the submitted capture. Teams should plan coverage, take clear images and use other inspection methods where a condition cannot be seen in a photo.",
  },
];

const faqSchema = getFaqSchema(faqs);
const serviceSchema = getServiceSchema({
  name: 'AI Defect Detection Software',
  description:
    'Use computer vision to spot construction defects automatically. Our AI Defect Detection software reduces risk and improves quality control efficiency.',
  url: 'https://spacecapture.ai/ai-defect-detection',
  serviceType: 'AI Defect Detection Software',
  areaServed: 'Worldwide',
});
const breadcrumbSchema = getBreadcrumbListSchema(
  buildBreadcrumbsFromPath('/ai-defect-detection')
);

export default function Page() {
  return (
    <SeoLandingPage
      title="Advanced AI Defect Detection for Construction Sites"
      subtitle="Stop relying on human eyes alone. Use production-ready computer vision to identify quality issues, safety hazards, and deviations from plan in real-time."
    >
      {/* Pain Section */}
      <div className="bg-slate-900 rounded-2xl p-8 shadow-xl mb-12">
        <h2 className="text-2xl font-bold text-white mb-6">Why Manual Inspection Falls Short</h2>
        <ul className="space-y-4">
          <li className="flex items-start gap-4">
            <Eye className="h-6 w-6 text-red-500 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Human inspectors miss defects that AI catches instantly</span>
              <span className="text-slate-300 text-sm">Fatigue, distraction, and subjective judgment lead to overlooked defects that computer vision identifies in milliseconds.</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <DollarSign className="h-6 w-6 text-amber-500 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">By the time defects are found, rework costs have already ballooned</span>
              <span className="text-slate-300 text-sm">Late detection turns minor fixes into major expenses — rework can cost 5-20x more when caught after installation.</span>
            </div>
          </li>
          <li className="flex items-start gap-4">
            <AlertTriangle className="h-6 w-6 text-red-400 shrink-0 mt-1" />
            <div>
              <span className="font-bold text-white block">Inconsistent inspection quality across different team members</span>
              <span className="text-slate-300 text-sm">Every inspector applies different standards, creating gaps in quality assurance and unpredictable outcomes.</span>
            </div>
          </li>
        </ul>
      </div>

      {/* Definition Block */}
      <div className="mb-8 rounded-xl bg-indigo-50 p-6 border border-indigo-100">
        <h2 className="text-xl font-bold text-indigo-900 mb-2">What is AI Defect Detection?</h2>
        <p className="text-indigo-800 font-medium leading-relaxed">
          AI Defect Detection uses <Link href="/glossary/computer-vision" className="text-indigo-600 underline">computer vision</Link> and machine learning algorithms to automatically analyze construction site images for quality issues and safety hazards. It replaces manual visual inspections, providing instant, objective analysis to identify errors before they become costly rework.
        </p>
      </div>

       {/* Bullet Summary */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Core Capabilities</h3>
        <ul className="grid md:grid-cols-2 gap-4">
          {[
            "Real-time identification of cracks and leaks",
            "Automated PPE and safety hazard alerts",
            "Hardware-agnostic (Phone, Drone, 360 Camera)",
            "Integration with existing PM software"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-slate-700 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>How <Link href="/glossary/ai-defect-analysis" className="text-indigo-600 underline">AI Defect Detection</Link> Works</h2>
      <ol className="list-decimal pl-6 space-y-4 mb-12 marker:text-indigo-600 marker:font-bold">
        <li className="pl-2">
          <strong>Capture Imagery:</strong> Walk the site capturing video or photos using any standard camera or drone.
        </li>
        <li className="pl-2">
          <strong>Upload & Process:</strong> Upload images to the cloud, and our <Link href="/glossary/computer-vision" className="text-indigo-600 underline">computer vision</Link> engine analyzes every pixel.
        </li>
        <li className="pl-2">
          <strong>Defect Identification:</strong> The AI flags potential anomalies, categorizes them by type, and assigns a severity score.
        </li>
        <li className="pl-2">
          <strong>Review & Action:</strong> QA/QC managers review flagged items and convert confirmed <Link href="/glossary/defect-detection" className="text-indigo-600 underline">defects</Link> into actionable punch list tasks.
        </li>
      </ol>

      <ComparisonTable 
        title="AI Detection vs Manual Inspection"
        features={[
          { feature: "Inspection Speed", spaceCapture: "Instant Analysis", competitors: "Slow Manual Walk" },
          { feature: "Coverage", spaceCapture: "100% of Captured Area", competitors: "Spot Checks Only" },
          { feature: "Objectivity", spaceCapture: "Consistent Criteria", competitors: "Subjective / Varies" },
          { feature: "Data Retrieval", spaceCapture: "Searchable / Tagged", competitors: "Disorganized Files" },
        ]}
      />

      <div className="mb-12">
        <h3>The Future of Quality Control is AI</h3>
        <p>
          Manual visual inspections are prone to human error and fatigue. 
           <strong>SpaceCapture's <Link href="/glossary/ai-defect-analysis" className="text-indigo-600 underline">AI Defect Detection</Link></strong> engine processes site imagery to flag potential issues before they become expensive rework claims. 
          From concrete spalling to missing PPE, our algorithms never blink.
        </p>
         <p>
            Need to spot a specific type of installation error? Our platform allows for custom model tuning to adapt to your specific project needs or specialized equipment.
        </p>
      </div>

      <section className="my-12 rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="!mt-0">What Happens After a Defect Is Flagged?</h2>
        <p>
          A useful detection workflow does not stop at an alert. The image, finding and review decision need to stay connected so a project team can understand what was observed and what happened next. Treat AI output as a review queue: confirm the item, add project context, then route the confirmed issue through the team's existing quality process.
        </p>
        <h3>1. Capture the condition clearly</h3>
        <p>
          Photograph the area from a useful distance and angle, and include enough context to identify its location. If a detail is obscured, capture an additional view rather than asking the model to infer what the image does not show.
        </p>
        <h3>2. Review the suggested category</h3>
        <p>
          Compare the flagged condition with the project's inspection criteria. A computer-vision suggestion is a prompt for human review, not a final engineering judgment. Confirm the category and severity using the team's standards and the complete site context.
        </p>
        <h3>3. Record the decision and follow-up</h3>
        <p>
          Keep the confirmed finding with its image evidence and inspection record. Where corrective work is needed, assign an owner and document the next inspection or closeout step. This makes later review more useful than keeping an AI alert separate from the project record.
        </p>
        <h3>4. Improve the capture and review process</h3>
        <p>
          Review false positives and missed conditions as part of quality assurance. Use those observations to improve image capture guidance, adjust the review checklist and determine whether custom model tuning is appropriate for the project.
        </p>
        <p>
          For the end-to-end inspection workflow, see <Link href="/field-inspection-software" className="text-indigo-600 underline">field inspection software</Link>. To test detection on an image, visit the <Link href="/ai-detection" className="text-indigo-600 underline">AI detection tool</Link>.
        </p>
      </section>

      <section className="my-12 rounded-2xl bg-slate-50 border border-slate-200 p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Illustrative example</p>
        <h2 className="!mt-0">A Worked Example: Reviewing a Concrete Surface</h2>
        <p>
          This scenario describes a possible inspection workflow. It is not a customer case study, does not report measured product performance and should not replace a qualified inspection.
        </p>
        <ol className="list-decimal pl-6 space-y-3 mt-4 marker:text-indigo-600 marker:font-bold">
          <li><strong>Capture the surface:</strong> The inspector takes a clear photo of the concrete area and records its project location and inspection context.</li>
          <li><strong>Review the suggestion:</strong> The AI flags an area that may be a crack. The inspector checks the image, captures a closer view if needed and compares the condition with the project's acceptance criteria.</li>
          <li><strong>Record a decision:</strong> The reviewer confirms, reclassifies or dismisses the suggestion. The finding keeps the relevant photo and review note together.</li>
          <li><strong>Route follow-up:</strong> If the condition needs attention, the team assigns the next action under its quality process and returns to the location for verification when appropriate.</li>
        </ol>
        <p className="mt-4">
          In this workflow, AI helps organize visual review; the inspector remains responsible for confirming the condition and determining the appropriate response.
        </p>
      </section>

      <section className="my-12">
        <h2>Prepare a Consistent Image Review</h2>
        <p>
          The quality of an image-based review depends on what the image shows. Before a site walk, agree on the areas to cover, how inspectors should identify each location, what viewpoints are useful and which conditions require a second image. A consistent capture guide makes it easier for a reviewer to compare observations from one area or inspection to another.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4 marker:text-indigo-600">
          <li>Capture the surrounding area as well as a close view of the condition.</li>
          <li>Keep the project, room, elevation or asset identity with the observation.</li>
          <li>Use the project&apos;s agreed defect categories and severity definitions.</li>
          <li>Record when visibility, access or image quality limits what can be assessed.</li>
          <li>Have a qualified reviewer confirm flagged findings before assigning corrective work.</li>
        </ul>
        <p className="mt-4">
          For the broader process, see <Link href="/field-inspection-software" className="text-indigo-600 underline">field inspection software</Link>. Teams that need to tune recognition for project-specific items can review the <Link href="/lab/ai-tuning" className="text-indigo-600 underline">AI Tuning Station</Link> information.
        </p>
      </section>

      <section className="my-12 rounded-2xl border border-slate-200 bg-white p-8">
        <h2 className="!mt-0">A Short Checklist for Reviewing AI Flags</h2>
        <p>
          Before turning an AI suggestion into a quality record, make the review repeatable. Confirm the image is readable, the project location is known, the suggested category matches the project terminology and the reviewer has enough context to decide what action is appropriate.
        </p>
        <ul className="list-disc pl-6 space-y-2 mt-4 marker:text-indigo-600">
          <li>Is the relevant area visible, in focus and adequately lit?</li>
          <li>Does the image include enough context to identify the surface, component or location?</li>
          <li>Does the suggested category match the team's inspection checklist?</li>
          <li>Does the severity decision follow the project's stated criteria?</li>
          <li>Should the team capture another view or ask a qualified specialist to inspect it?</li>
        </ul>
        <p className="mt-4">
          Record whether the suggestion was confirmed, changed or dismissed, and keep that decision with the capture. The team can then review how its capture practices and inspection criteria work over time. Learn more about <Link href="/glossary/computer-vision" className="text-indigo-600 underline">computer vision</Link> or review <Link href="/field-inspection-software" className="text-indigo-600 underline">the field inspection workflow</Link>.
        </p>
      </section>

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
