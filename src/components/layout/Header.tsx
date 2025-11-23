'use client';

import { useCampaignInsights } from '@/lib/hooks';
import { TrendingUp, DollarSign, Activity, Menu } from 'lucide-react';

interface HeaderProps {
    onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
    const { data, isLoading, error } = useCampaignInsights();

    if (isLoading) return <div className="h-16 w-full animate-pulse bg-white border-b border-gray-200"></div>;
    if (error) return <div className="h-16 w-full bg-red-50 border-b border-red-200 flex items-center px-8 text-red-600">Error loading stats</div>;

    const stats = data?.insights;

    return (
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-8">
            <div className="flex items-center">
                <button
                    type="button"
                    className="mr-4 text-gray-500 hover:text-gray-700 md:hidden"
                    onClick={onMenuClick}
                >
                    <Menu className="h-6 w-6" />
                </button>
                <h2 className="text-lg font-semibold text-gray-900">Dashboard Overview</h2>
            </div>
            <div className="hidden md:flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                    <Activity className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-500">Active:</span>
                    <span className="text-sm font-medium text-gray-900">{stats?.active_campaigns || 0}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-500">Impressions:</span>
                    <span className="text-sm font-medium text-gray-900">{stats?.total_impressions.toLocaleString() || 0}</span>
                </div>
                <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-500">Spend:</span>
                    <span className="text-sm font-medium text-gray-900">${stats?.total_spend.toLocaleString() || 0}</span>
                </div>
            </div>
        </header>
    );
}
