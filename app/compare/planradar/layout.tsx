import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'SpaceCapture vs PlanRadar: AI Inspection',
  description:
    'Compare SpaceCapture and PlanRadar for site inspections: AI-assisted defect detection and automated reports versus plan-based issue pinning and ticketing.',
  alternates: {
    canonical: 'https://spacecapture.ai/compare/planradar',
  },
};

export default function PlanRadarCompareLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
