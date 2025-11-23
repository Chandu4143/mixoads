'use client';

import { CampaignTable } from '@/components/dashboard/CampaignTable';

export default function CampaignsPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">All Campaigns</h1>
            <CampaignTable />
        </div>
    );
}
