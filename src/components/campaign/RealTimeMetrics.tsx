'use client';

import { useEffect, useState } from 'react';
import { CampaignInsights } from '@/types';
import { Eye, MousePointer, DollarSign, Target, TrendingUp, Percent } from 'lucide-react';

interface RealTimeMetricsProps {
    campaignId: string;
    initialData?: CampaignInsights;
}

export function RealTimeMetrics({ campaignId, initialData }: RealTimeMetricsProps) {
    const [metrics, setMetrics] = useState<CampaignInsights | undefined>(initialData);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        let eventSource: EventSource | null = null;
        let retryTimeout: NodeJS.Timeout;
        let retryCount = 0;
        const maxRetries = 5;

        const connect = () => {
            if (retryCount >= maxRetries) {
                console.error('Max retries reached for SSE connection');
                setIsConnected(false);
                return;
            }

            eventSource = new EventSource(`https://mixo-fe-backend-task.vercel.app/campaigns/${campaignId}/insights/stream`);

            eventSource.onopen = () => {
                setIsConnected(true);
                retryCount = 0; // Reset retry count on successful connection
            };

            eventSource.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    setMetrics(data);
                } catch (error) {
                    console.error('Error parsing SSE data:', error);
                }
            };

            eventSource.onerror = (error) => {
                console.error('SSE Error:', error);
                eventSource?.close();
                setIsConnected(false);

                // Retry with exponential backoff
                const timeout = Math.min(1000 * Math.pow(2, retryCount), 30000);
                retryCount++;
                console.log(`Retrying SSE connection in ${timeout}ms... (Attempt ${retryCount}/${maxRetries})`);
                retryTimeout = setTimeout(connect, timeout);
            };
        };

        connect();

        return () => {
            if (eventSource) {
                eventSource.close();
            }
            clearTimeout(retryTimeout);
        };
    }, [campaignId]);

    const cards = [
        { name: 'Impressions', value: metrics?.impressions.toLocaleString() || '-', icon: Eye, color: 'text-blue-600', bg: 'bg-blue-50' },
        { name: 'Clicks', value: metrics?.clicks.toLocaleString() || '-', icon: MousePointer, color: 'text-purple-600', bg: 'bg-purple-50' },
        { name: 'Spend', value: metrics?.spend ? `$${metrics.spend.toLocaleString()}` : '-', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
        { name: 'Conversions', value: metrics?.conversions.toLocaleString() || '-', icon: Target, color: 'text-orange-600', bg: 'bg-orange-50' },
        { name: 'CTR', value: metrics?.ctr ? `${metrics.ctr}%` : '-', icon: Percent, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { name: 'CPC', value: metrics?.cpc ? `$${metrics.cpc}` : '-', icon: TrendingUp, color: 'text-pink-600', bg: 'bg-pink-50' },
    ];

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Real-time Performance</h3>
                <span className={`flex items-center text-xs ${isConnected ? 'text-green-600' : 'text-gray-400'}`}>
                    <span className={`mr-1.5 h-2 w-2 rounded-full ${isConnected ? 'bg-green-600 animate-pulse' : 'bg-gray-400'}`}></span>
                    {isConnected ? 'Live Updates' : 'Connecting...'}
                </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((card) => (
                    <div key={card.name} className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow-sm sm:p-6 border border-gray-100">
                        <div className="flex items-center">
                            <div className={`flex-shrink-0 rounded-md ${card.bg} p-3`}>
                                <card.icon className={`h-6 w-6 ${card.color}`} aria-hidden="true" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="truncate text-sm font-medium text-gray-500">{card.name}</dt>
                                    <dd className="mt-1 text-2xl font-semibold text-gray-900">{card.value}</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
