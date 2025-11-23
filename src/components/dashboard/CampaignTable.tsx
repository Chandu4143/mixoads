'use client';

import { useState } from 'react';
import { useCampaigns } from '@/lib/hooks';
import Link from 'next/link';
import { Eye, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CampaignTable() {
    const { data, isLoading, error } = useCampaigns();
    const [filter, setFilter] = useState<'all' | 'active' | 'paused' | 'completed'>('all');

    if (isLoading) {
        return (
            <div className="w-full space-y-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-16 w-full animate-pulse rounded-lg bg-white shadow-sm"></div>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex h-64 w-full flex-col items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600">
                <AlertCircle className="mb-2 h-8 w-8" />
                <p className="text-lg font-medium">Failed to load campaigns</p>
                <p className="text-sm">Please try again later.</p>
            </div>
        );
    }

    const campaigns = data?.campaigns || [];
    const filteredCampaigns = filter === 'all'
        ? campaigns
        : campaigns.filter((c) => c.status === filter);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Campaigns</h2>
                <div className="flex space-x-2">
                    {(['all', 'active', 'paused', 'completed'] as const).map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={cn(
                                'rounded-md px-3 py-1.5 text-sm font-medium capitalize transition-colors',
                                filter === status
                                    ? 'bg-blue-100 text-blue-700'
                                    : 'bg-white text-gray-600 hover:bg-gray-50'
                            )}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Platform</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Budget</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                        {filteredCampaigns.map((campaign) => (
                            <tr key={campaign.id} className="hover:bg-gray-50">
                                <td className="whitespace-nowrap px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-gray-900">{campaign.name}</span>
                                        <span className="text-xs text-gray-500">ID: {campaign.id}</span>
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4">
                                    <span className={cn(
                                        'inline-flex rounded-full px-2 text-xs font-semibold leading-5',
                                        campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                                            campaign.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-gray-100 text-gray-800'
                                    )}>
                                        {campaign.status}
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                    <div className="flex gap-1">
                                        {campaign.platforms.map(p => (
                                            <span key={p} className="capitalize">{p}</span>
                                        ))}
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                                    ${campaign.budget.toLocaleString()}
                                </td>
                                <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                                    <Link
                                        href={`/campaigns/${campaign.id}`}
                                        className="inline-flex items-center text-blue-600 hover:text-blue-900"
                                    >
                                        <Eye className="mr-1 h-4 w-4" />
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredCampaigns.length === 0 && (
                    <div className="p-8 text-center text-gray-500">
                        No campaigns found.
                    </div>
                )}
            </div>
        </div>
    );
}
