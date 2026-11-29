import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SeoLandingPage } from '@/components/seo/SeoLandingPage';
import { ComparisonTable } from '@/components/seo/ComparisonTable';
import { FaqSection } from '@/components/seo/FaqSection';

export const metadata: Metadata = {
  title: 'AI Detection API for Developers',
  description: 'Add construction vision to your app with REST endpoints for defects, PPE, equipment, and safety analysis. Review supported use cases and integration questions.',
  keywords: ['ai detection api', 'computer vision api', 'construction api', 'image recognition api', 'developer tools'],
  alternates: {
    canonical: 'https://spacecapture.ai/alternatives/ai-detection-api',
  },
};

export default function Page() {
  const faqs = [
    {
      question: "What is the AI Detection API?",
      answer: "The AI Detection API allows developers to integrate SpaceCapture's construction-specific computer vision models into their own applications via standard REST endpoints."
    },
    {
      question: "What objects can the API identify?",
      answer: "The API can detect construction equipment (excavators, cranes), workers, PPE (helmets, vests), materials, and common defects like cracks, efflorescence, and water damage."
    },
    {
      question: "Is the API documentation public?",
      answer: "Yes, we provide comprehensive API documentation, Swagger/OpenAPI specs, and code examples in Python, JavaScript, and cURL to help you get started quickly."
    },
    {
      question: "What is the pricing model?",
      answer: "We offer a tiered pricing model based on the number of API calls or images processed per month. A free tier is available for testing and development."
    },
    {
      question: "Does it support video processing?",
      answer: "Yes, the API accepts both static images and video streams for frame-by-frame analysis, suitable for security monitoring or continuous progress tracking."
    }
  ];

  return (
    <SeoLandingPage
      title="Powerful AI Detection API for Developers"
      subtitle="Build the next generation of construction tech. Integrate our battle-tested computer vision models directly into your applications with a simple, robust REST API."
    >
      {/* Definition Block */}
      <div className="mb-8 rounded-xl bg-indigo-50 p-6 border border-indigo-100">
        <h2 className="text-xl font-bold text-indigo-900 mb-2">What is an AI Detection API?</h2>
        <p className="text-indigo-800 font-medium leading-relaxed">
          An AI Detection API is a programmable interface that allows software applications to send images or video to a cloud-based AI engine for analysis. It returns structured data identifying objects, defects, or safety violations, enabling developers to build smart features without developing their own machine learning models.
        </p>
      </div>

      {/* Bullet Summary */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">API Features</h3>
        <ul className="grid md:grid-cols-2 gap-4">
          {[
            "Pre-trained on millions of construction images",
            "RESTful architecture with JSON responses",
            "Real-time processing for instant feedback",
            "Scalable infrastructure for high volume"
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-indigo-500" />
              <span className="text-slate-700 font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <h2>How to Integrate Our API</h2>
      <ol className="list-decimal pl-6 space-y-4 mb-12 marker:text-indigo-600 marker:font-bold">
        <li className="pl-2">
          <strong>Get API Key:</strong> Sign up for a developer account to receive your secure API access token.
        </li>
        <li className="pl-2">
          <strong>Send Request:</strong> POST an image or video URL to our analysis endpoint using your preferred language (Python, JS, etc.).
        </li>
        <li className="pl-2">
          <strong>Receive JSON:</strong> The API returns a JSON response containing bounding boxes, class labels, and confidence scores.
        </li>
        <li className="pl-2">
          <strong>Implement Logic:</strong> Use the response data to trigger alerts, tag content, or automate workflows in your app.
        </li>
      </ol>

      <ComparisonTable 
        title="SpaceCapture API vs Building from Scratch"
        features={[
          { feature: "Time manage Market", spaceCapture: "Immediate", competitors: "Measurements / Years" },
          { feature: "Model Accuracy", spaceCapture: "High (Industry Specific)", competitors: "Low (General Purpose)" },
          { feature: "Maintenance Cost", spaceCapture: "Included", competitors: "High (Dev Team)" },
          { feature: "Scalability", spaceCapture: "Enterprise Grade", competitors: "Requires Infra Ops" },
        ]}
      />

      <div className="mb-12">
        <h3>Accelerate Your Development</h3>
         <p>
        Building computer vision models from scratch requires massive datasets and years of R&D. 

      <section className="my-12 rounded-2xl border border-slate-200 bg-slate-50 p-8">
        <h2 className="!mt-0">Plan an API Evaluation Before You Integrate</h2>
        <p>
          A computer-vision API should be evaluated against the workflow your application must support. Write down what sends the image, what information the response needs to contain and which application action follows a detection. This keeps the test focused on integration requirements rather than a single impressive demonstration.
        </p>
        <h3>Check input, response and failure handling</h3>
        <p>
          Confirm the supported image or video formats, size limits, authentication method, response schema and request limits with the provider. Test invalid files, timeouts, empty results and low-confidence outputs. Decide how your interface will explain a failed or uncertain analysis and how a user can retry or request a human review.
        </p>
        <h3>Set data and security requirements</h3>
        <p>
          Determine where source images are stored, whether they are retained by the provider, who can access results and how deletion requests work. Use approved test material during development. Before processing sensitive project images, complete your organization's vendor, privacy and security review and confirm the applicable contract terms.
        </p>
        <h3>Validate the result in your own interface</h3>
        <p>
          Compare the returned labels, locations and confidence information with a set of representative test images. Have domain reviewers assess whether the response is useful and what review remains necessary. The model response is not a building-code determination, safety approval or engineering conclusion; design the application to make that clear to end users.
        </p>
        <p>
          A practical pilot records latency, error handling, response consistency and the work required to integrate results into an existing inspection process. Confirm current documentation, service levels, pricing and support directly with the provider before planning a production rollout.
        </p>
      </section>
        With the <strong>SpaceCapture AI API</strong>, you can access industry-leading detection capabilities instantly. 
        Focus on building your core product while we handle the heavy lifting of image analysis.
      </p>
      </div>

      <section className="my-12 rounded-2xl border border-slate-200 bg-slate-50 p-7 md:p-9">
        <h2 className="!mt-0">An Integration Checklist for an Image-Analysis API</h2>
        <p>
          Before selecting any computer-vision API, write down the application workflow it must support. Identify the image source, expected file formats, request volume, response fields and what the user should see when a request fails or returns an uncertain result. This turns a product demonstration into a testable integration requirement.
        </p>
        <h3>Trace one request through your application</h3>
        <p>
          Map how an image is captured, authorized, uploaded, analyzed, stored and displayed. Decide which service owns the original image, how long it is retained and how a user can trace a returned detection to its source. Use synthetic or approved test images during development and avoid sending sensitive site data until data-handling requirements are confirmed.
        </p>
        <h3>Design for timeouts and uncertain output</h3>
        <p>
          Network calls can time out, images can be invalid and a model can return an incomplete or low-confidence result. Define retry limits, user messaging, logging and a human-review path before production. An API response is not a building-code determination or engineering sign-off; keep the authorized reviewer in the decision process.
        </p>
        <h3>Validate the commercial and operational requirements</h3>
        <p>
          Confirm the current API documentation, authentication method, rate limits, supported input types, response schema, versioning policy, availability commitments, data retention and pricing directly with the provider. Build a small test using representative images and compare the returned structure against your application’s acceptance criteria before committing to a wider integration.
        </p>
        <p>
          For related product context, review the <Link href="/ai-defect-detection" className="text-indigo-600 underline">AI defect detection workflow</Link> and the <Link href="/integrations" className="text-indigo-600 underline">integration overview</Link>.
        </p>
      </section>

      <FaqSection items={faqs} />
    </SeoLandingPage>
  );
}
