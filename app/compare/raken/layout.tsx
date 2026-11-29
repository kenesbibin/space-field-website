import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'SpaceCapture vs Raken: AI Daily Reports',
  description:
    'Compare SpaceCapture and Raken for construction daily reports: AI-generated reports from field captures versus manual daily logs and time tracking.',
  alternates: {
    canonical: 'https://spacecapture.ai/compare/raken',
  },
};

export default function RakenCompareLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return children;
}
