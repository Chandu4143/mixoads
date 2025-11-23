'use client';

import { Campaign } from '@/types';
import { cn } from '@/lib/utils';
import { BadgeCheck, PauseCircle, PlayCircle } from 'lucide-react';

export function CampaignHeader({ campaign }: { campaign: Campaign }) {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center space-x-3">
                        <h1 className="text-2xl font-bold text-gray-900">{campaign.name}</h1>
                        <span className={cn(
                            'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                            campaign.status === 'active' ? 'bg-green-100 text-green-800' :
                                campaign.status === 'paused' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                        )}>
                            {campaign.status === 'active' && <PlayCircle className="mr-1 h-3 w-3" />}
                            {campaign.status === 'paused' && <PauseCircle className="mr-1 h-3 w-3" />}
                            {campaign.status === 'completed' && <BadgeCheck className="mr-1 h-3 w-3" />}
                            {campaign.status}
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500">ID: {campaign.id} • Created on {new Date(campaign.created_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500">Total Budget</p>
                    <p className="text-2xl font-bold text-gray-900">${campaign.budget.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Daily: ${campaign.daily_budget.toLocaleString()}</p>
                </div>
            </div>
            <div className="mt-6 flex gap-2">
                {campaign.platforms.map((platform) => (
                    <span key={platform} className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 capitalize">
                        {platform}
                    </span>
                ))}
            </div>
        </div>
    );
}
