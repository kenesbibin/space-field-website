import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Building2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Industries Served',
  description: 'Explore how SpaceCapture supports field inspections and operations across construction, energy, property, and other industries.',
  alternates: {
    canonical: 'https://spacecapture.ai/industries',
  },
};

const INDUSTRIES = [
  {
    name: 'Construction',
    href: '/industries/construction',
    description: 'Coordinate field inspections, site documentation, safety, and quality workflows across construction projects.',
  },
  {
    name: 'Oil & Gas',
    href: '/industries/oil-and-gas',
    description: 'Support field inspection and asset-management workflows in oil and gas operations.',
  },
  {
    name: 'Insurance',
    href: '/industries/insurance',
    description: 'Organize field inspection and documentation workflows for claims and risk assessment.',
  },
  {
    name: 'Real Estate',
    href: '/industries/real-estate',
    description: 'Capture property conditions and inspection information in a consistent field workflow.',
  },
  {
    name: 'Facility Management',
    href: '/industries/facility-management',
    description: 'Manage recurring facility inspections, observations, and follow-up actions.',
  },
  {
    name: 'Telecommunications',
    href: '/industries/telecom',
    description: 'Document field inspections and maintenance work across telecommunications assets.',
  },
  {
    name: 'Manufacturing',
    href: '/industries/manufacturing',
    description: 'Standardize inspection records and operational checks for manufacturing teams.',
  },
  {
    name: 'Utilities',
    href: '/industries/utilities',
    description: 'Capture field observations and inspection records across utility operations.',
  },
  {
    name: 'HVAC & Plumbing',
    href: '/industries/hvac',
    description: 'Keep field service inspections and job documentation organized for HVAC and plumbing work.',
  },
  {
    name: 'Logistics',
    href: '/industries/logistics',
    description: 'Coordinate field checks and operational reporting across logistics activities.',
  },
];

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-slate-50 pb-20 pt-32 text-slate-900">
      <section className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
            <Building2 className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">Field inspection solutions by industry</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            SpaceCapture helps teams capture field information, standardize inspections, and follow up on work. Explore the industry pages to see relevant workflows and use cases.
          </p>
        </div>

        <nav aria-label="Industries" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry.href}
              href={industry.href}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-700">{industry.name}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{industry.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
                Explore {industry.name} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
