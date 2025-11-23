'use client';

import { useParams } from 'next/navigation';
import { useCampaignDetails, useSpecificCampaignInsights } from '@/lib/hooks';
import { CampaignHeader } from '@/components/campaign/CampaignHeader';
import { RealTimeMetrics } from '@/components/campaign/RealTimeMetrics';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CampaignPage() {
    const params = useParams();
    const id = params.id as string;
    const { data: campaignData, isLoading: isLoadingCampaign, error: campaignError } = useCampaignDetails(id);
    const { data: insightsData } = useSpecificCampaignInsights(id);

    if (isLoadingCampaign) {
        return <div className="flex h-full items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div></div>;
    }

    if (campaignError || !campaignData) {
        return (
            <div className="flex flex-col items-center justify-center space-y-4 pt-20">
                <h2 className="text-xl font-semibold text-gray-900">Campaign not found</h2>
                <Link href="/" className="text-blue-600 hover:text-blue-800">
                    Return to Dashboard
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <Link href="/" className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-900">
                    <ArrowLeft className="mr-1 h-4 w-4" />
                    Back to Campaigns
                </Link>
                <CampaignHeader campaign={campaignData.campaign} />
            </div>

            <RealTimeMetrics campaignId={id} initialData={insightsData?.insights} />
        </div>
    );
}
