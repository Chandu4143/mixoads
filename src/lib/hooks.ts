import { useQuery } from '@tanstack/react-query';
import {
    fetchCampaigns,
    fetchCampaignInsights,
    fetchCampaignDetails,
    fetchSpecificCampaignInsights,
} from './api';
import { CampaignsResponse, InsightsResponse, Campaign, CampaignInsightsResponse } from '@/types';

export const useCampaigns = () => {
    return useQuery<CampaignsResponse>({
        queryKey: ['campaigns'],
        queryFn: fetchCampaigns,
    });
};

export const useCampaignInsights = () => {
    return useQuery<InsightsResponse>({
        queryKey: ['campaigns', 'insights'],
        queryFn: fetchCampaignInsights,
        refetchInterval: 60000, // Refresh every minute
    });
};

export const useCampaignDetails = (id: string) => {
    return useQuery<{ campaign: Campaign }>({
        queryKey: ['campaigns', id],
        queryFn: () => fetchCampaignDetails(id),
        enabled: !!id,
    });
};

export const useSpecificCampaignInsights = (id: string) => {
    return useQuery<CampaignInsightsResponse>({
        queryKey: ['campaigns', id, 'insights'],
        queryFn: () => fetchSpecificCampaignInsights(id),
        enabled: !!id,
        refetchInterval: 30000, // Refresh every 30 seconds
    });
};
