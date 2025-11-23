import axios, { AxiosError } from 'axios';
import { ApiError } from '@/types';

const BASE_URL = 'https://mixo-fe-backend-task.vercel.app';

export const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// basic retry logic for rate limits
apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiError>) => {
        const originalRequest = error.config;

        if (error.response?.status === 429 && originalRequest && !(originalRequest as any)._retry) {
            (originalRequest as any)._retry = true;

            const retryAfter = error.response.data.retry_after || 60;
            console.warn(`Rate limited. Waiting ${retryAfter}s...`);

            // wait it out
            const waitTime = (typeof retryAfter === 'number' ? retryAfter : 60) * 1000;

            await new Promise(resolve => setTimeout(resolve, waitTime));

            return apiClient(originalRequest);
        }

        return Promise.reject(error);
    }
);

export const fetchCampaigns = async () => {
    const { data } = await apiClient.get('/campaigns');
    return data;
};

export const fetchCampaignInsights = async () => {
    const { data } = await apiClient.get('/campaigns/insights');
    return data;
};

export const fetchCampaignDetails = async (id: string) => {
    const { data } = await apiClient.get(`/campaigns/${id}`);
    return data;
};

export const fetchSpecificCampaignInsights = async (id: string) => {
    const { data } = await apiClient.get(`/campaigns/${id}/insights`);
    return data;
};
