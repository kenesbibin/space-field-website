import React from 'react';
import type { Metadata } from 'next';
import CallToAction from '@/components/CallToAction';
import { Check, MessageSquare, ArrowRight } from 'lucide-react';
import StructuredData from '@/components/seo/StructuredData';
import { getFaqSchema } from '@/components/seo/FaqSchema';

export const metadata: Metadata = {
  title: 'Pricing — Free Starter & Enterprise Plans',
  description: 'Start with a powerful free tier for individual inspectors. Upgrade to Enterprise for full AI defect detection, SSO, API access, and dedicated support. No hidden fees.',
  alternates: {
    canonical: 'https://spacecapture.ai/pricing',
  },
};

const pricingSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Product',
      name: 'SpaceCapture Enterprise',
      description: 'Full AI-powered field inspection platform with unlimited defect detection, SSO, API access, granular permissions, and dedicated 24/7 support.',
      url: 'https://spacecapture.ai/pricing',
      brand: { '@type': 'Brand', name: 'SpaceCapture' },
      category: 'Construction Management Software',
      image: 'https://spacecapture.ai/images/og-image.jpg',
    },
    {
      '@type': 'Product',
      name: 'SpaceCapture Starter',
      description: 'Free plan for individual inspectors and small subcontractors. Includes visual form builder, 5 active projects, and 500MB storage.',
      url: 'https://spacecapture.ai/pricing',
      brand: { '@type': 'Brand', name: 'SpaceCapture' },
      category: 'Construction Management Software',
      image: 'https://spacecapture.ai/images/og-image.jpg',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: 'https://spacecapture.ai/pricing',
      },
    },
  ],
};

const pricingFaqs = [
    {
        question: 'What is included in the free Starter plan?',
        answer: 'Starter is listed at $0 and includes five active projects, 500MB storage, the basic visual form builder, web and mobile access, and standard community support.',
    },
    {
        question: 'When should a team ask about Enterprise?',
        answer: 'Contact the team when you need capabilities listed on Enterprise such as unlimited projects and storage, AI defect detection, SSO, full API access, granular roles, audit logs, onboarding or dedicated support. Enterprise pricing is custom.',
    },
    {
        question: 'Is the Enterprise price fixed on this page?',
        answer: 'No. Enterprise is shown as custom pricing. Request a walkthrough to discuss the team size, deployment needs and capabilities you require before receiving a quote.',
    },
    {
        question: 'Can I start with Starter and discuss Enterprise later?',
        answer: 'The page lists both a free Starter plan and an Enterprise plan. Teams can begin by trying the Starter workflow, then contact the team to discuss Enterprise requirements when they are ready.',
    },
    {
        question: 'What should I compare before selecting a plan?',
        answer: 'Compare project and storage limits, the number of people who need access, required inspection and AI features, identity and API requirements, support expectations, and deployment needs.',
    },
];

const pricingFaqSchema = {
    '@context': 'https://schema.org',
    ...getFaqSchema(pricingFaqs),
};

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-slate-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }}
            />

            {/* Hero */}
            <section className="bg-slate-900 text-white pt-40 pb-20 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 blur-[100px]"></div>
                <div className="absolute bottom-0 left-0 w-1/3 h-full bg-purple-600/10 blur-[100px]"></div>

                <div className="container mx-auto px-6 text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Simple, Transparent Pricing</h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Start with a powerful free tier. Upgrade as you scale your field operations.
                    </p>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="container mx-auto px-6 -mt-10 relative z-20 mb-20">
                <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">

                    {/* Enterprise Tier (Main Focus) */}
                    <div className="rounded-3xl p-6 md:p-10 border bg-white border-blue-500 shadow-2xl relative order-1 lg:order-1">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide">
                            Most Popular for Teams
                        </div>
                        <div className="mb-8 text-center lg:text-left">
                            <h2 className="text-2xl font-bold uppercase tracking-wider mb-2 text-blue-600">Enterprise</h2>
                            <div className="flex items-baseline gap-1 justify-center lg:justify-start">
                                <span className="text-5xl font-extrabold text-slate-900">Custom</span>
                            </div>
                            <p className="text-slate-500 text-base mt-4">
                                The complete platform for large organizations requiring full automation, security, and dedicated success.
                            </p>
                        </div>

                        <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4 mb-10 list-none p-0 m-0">
                            {[
                                "Mobile App Access (iOS/Android)",
                                "Offline Mode Sync",
                                "Unlimited Photos & Videos",
                                "Custom Visual Form Builder",
                                "Unlimited AI Defect Detection",
                                "Voice-to-Text Logs",
                                "Privacy Shield (Faces/Plates)",
                                "AI Risk Scoring",
                                "Granular Roles & Permissions",
                                "SSO (Okta, Azure AD)",
                                "Full API Access",
                                "Unlimited Audit Logs",
                                "Dedicated 24/7 Support",
                                "Onboarding Training"
                            ].map((feat, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                                    <Check className="w-5 h-5 flex-shrink-0 text-blue-500" />
                                    <span>{feat}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="/request-a-demo"
                                className="flex-1 text-center py-4 rounded-xl font-bold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-lg"
                            >
                                Contact Sales
                            </a>
                            <a
                                href="https://wa.me/17652713686"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center py-4 rounded-xl font-bold bg-[#25D366] text-white hover:bg-[#128C7E] transition-colors shadow-lg flex items-center justify-center gap-2"
                            >
                                <MessageSquare className="w-5 h-5" /> WhatsApp Chat
                            </a>
                        </div>
                    </div>

                    {/* Try For Free Card (Secondary) */}
                    <div className="rounded-3xl p-6 md:p-8 border bg-slate-50 border-slate-200 lg:sticky lg:top-24 order-2 lg:order-2">
                        <div className="mb-6">
                            <h2 className="text-lg font-bold uppercase tracking-wider mb-2 text-slate-500">Starter</h2>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-extrabold text-slate-900">$0</span>
                            </div>
                            <p className="text-slate-500 text-sm mt-4">
                                Perfect for individual inspectors and small subcontractors to get started.
                            </p>
                        </div>

                        <ul className="space-y-4 mb-8">
                            {[
                                "Visual Form Builder (Basic)",
                                "5 Active Projects",
                                "500MB Storage",
                                "Standard Community Support",
                                "Web & Mobile Access"
                            ].map((feat, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                                     <Check className="w-5 h-5 flex-shrink-0 text-slate-500" />
                                    <span>{feat}</span>
                                </li>
                            ))}
                        </ul>

                        <a
                            href="https://app.pmspace.ai/login?type=SpaceCapture&moduleId=7a36674e-f8d6-4962-a0dc-105b50b4849c&invite=guest/login"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center py-3 rounded-xl font-bold bg-white border border-slate-300 text-slate-900 hover:bg-slate-50 transition-colors"
                        >
                            Try For Free
                        </a>
                    </div>
                </div>
            </section>

            <section className="container mx-auto max-w-5xl px-6 pb-16">
                <div className="grid md:grid-cols-2 gap-10">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">Which plan fits your workflow?</h2>
                        <p className="text-slate-600 mt-4 leading-relaxed">
                            Starter gives an individual inspector or small team a place to try mobile inspections, basic forms and reporting within the listed project and storage limits. It is a useful starting point for testing how capture, evidence and report handoff fit one real inspection process.
                        </p>
                        <p className="text-slate-600 mt-4 leading-relaxed">
                            Enterprise is shown with custom pricing for organizations that need the broader feature set, larger-scale project and storage capacity, identity controls, API access or dedicated support. The right quote depends on what the organization needs, so use a walkthrough to clarify requirements before comparing cost.
                        </p>
                        <p className="text-slate-600 mt-4 leading-relaxed">
                            Pricing is only one part of the decision. Also check how inspectors capture work offline, how reviewers find evidence, which exports or integrations are required and what access controls your organization expects.
                        </p>
                        <p className="text-slate-600 mt-4 leading-relaxed">
                            The Starter limits and Enterprise feature list above are the published plan details. If a capability, usage limit or support level is important to your team and is not specified here, confirm it with the SpaceCapture team before making a purchase decision.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-slate-200 bg-white p-7">
                        <h2 className="text-2xl font-bold text-slate-900">Questions to bring to a plan review</h2>
                        <ul className="mt-4 space-y-3 text-slate-600 list-disc pl-5">
                            <li>How many active projects and how much storage will the first workflow use?</li>
                            <li>Do inspectors need to work offline and sync later?</li>
                            <li>Are AI-assisted defect review, SSO, API access or audit logs required?</li>
                            <li>Which people need capture, review, administration or read-only access?</li>
                            <li>What support and onboarding does the team need for rollout?</li>
                        </ul>
                        <p className="text-slate-600 mt-5 leading-relaxed">
                            Use these questions to compare the listed plan scope with your actual inspection process. If a requirement is not clear from the page, ask before committing.
                        </p>
                    </div>
                </div>
            </section>

            <section className="container mx-auto max-w-4xl px-6 pb-20">
                <StructuredData data={pricingFaqSchema} />
                <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Pricing FAQs</h2>
                <div className="space-y-6">
                    {pricingFaqs.map((faq) => (
                        <article key={faq.question} className="rounded-xl border border-slate-200 bg-white p-6">
                            <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
                            <p className="mt-2 leading-relaxed text-slate-600">{faq.answer}</p>
                        </article>
                    ))}
                </div>
            </section>

            {/* Simplified Footer / CTA Section */}
            <section className="container mx-auto px-6 py-20 text-center">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Need a custom walkthrough?</h2>
                <a
                    href="/request-a-demo"
                    className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
                >
                    Request a Personal Demo <ArrowRight className="w-4 h-4" />
                </a>
            </section>

            <CallToAction />
        </div>
    );
}

