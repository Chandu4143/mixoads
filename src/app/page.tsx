'use client';

import { CampaignTable } from '@/components/dashboard/CampaignTable';

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* might add some stat cards here later, idk yet */}
      </div>
      <CampaignTable />
    </div>
  );
}
