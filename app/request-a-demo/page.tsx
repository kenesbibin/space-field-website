import DemoRequest from '@/components/DemoRequest';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request a Demo',
  description: 'Transform field data into actionable intelligence. Real-time dashboards, custom PDF reporting, and automated analytics for smarter decisions.',
  alternates: {
    canonical: 'https://spacecapture.ai/request-a-demo',
  },
};

import { Suspense } from 'react';

export default function RequestDemoPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Request a SpaceCapture Demo</h1>
          <p className="text-lg text-slate-600 max-w-xl">
            See AI defect detection, offline field inspections and automated reports on your own workflow. Loading the demo request form...
          </p>
        </main>
      }
    >
      <DemoRequest />
    </Suspense>
  );
}


