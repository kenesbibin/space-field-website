import { Metadata } from 'next';

import { PersonaTemplate } from '@/components/templates/PersonaTemplate';
import { PERSONAS_DATA } from '@/lib/seo-data';

export const metadata: Metadata = {
  title: 'Construction Software for General Contractors',
  description: 'Construction software for general contractors to coordinate field teams, subcontractor work, safety records and project closeout in one app.',
  alternates: {
    canonical: 'https://spacecapture.ai/who-we-serve/general-contractors',
  },
};

export default function GeneralContractorsPage() {
  const data = PERSONAS_DATA['general-contractors'];

  return (
    <main className="bg-white min-h-screen pt-4"> 
      <div className="max-w-7xl mx-auto px-4 mb-8">

      </div>
      <PersonaTemplate data={data} />
    </main>
  );
}
