import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'SpaceCapture vs Fieldwire: AI Inspection',
  description:
    'Compare SpaceCapture and Fieldwire: AI-assisted defect detection and field inspection reports versus construction task management and plan markup.',
  alternates: {
    canonical: 'https://spacecapture.ai/compare/fieldwire',
  },
};

export default function FieldwireCompareLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
