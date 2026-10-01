import React from 'react';
import { CreditCard, Zap, Database, Users } from 'lucide-react';

interface SubscriptionData {
  plan: string;
  seatsUsed: number;
  seatsTotal: number;
  aiCreditsUsed: string;
  aiCreditsTotal: string;
  storageUsed: number;
  storageTotal: number;
  renewal: string;
  billing: string;
}

interface OrgSubscriptionOverviewProps {
  data: SubscriptionData;
}

export default function OrgSubscriptionOverview({ data }: OrgSubscriptionOverviewProps) {
  const seatsPercent = (data.seatsUsed / data.seatsTotal) * 100;
  const storagePercent = (data.storageUsed / data.storageTotal) * 100;
  const aiPercent = 84.5; // Fixed mock for "845k / 1M"

  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <CreditCard size={20} className="text-[var(--color-accent-teal)]" />
          <h2 className="text-xl font-bold text-white tracking-tight">Subscription & Usage</h2>
        </div>
        <div className="bg-gradient-to-r from-[var(--color-accent-teal)] to-teal-700 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-[0_0_15px_rgba(20,184,166,0.2)]">
          {data.plan} Plan
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 flex-1">
        
        {/* Seats */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[var(--color-text-secondary)] font-bold uppercase tracking-wider text-xs">
            <Users size={16} /> Licensed Seats
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-black text-white leading-none">{data.seatsUsed}</span>
            <span className="text-[var(--color-text-muted)] font-medium mb-1">/ {data.seatsTotal}</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${seatsPercent}%` }}></div>
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">{data.seatsTotal - data.seatsUsed} seats remaining</p>
        </div>

        {/* AI Credits */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[var(--color-text-secondary)] font-bold uppercase tracking-wider text-xs">
            <Zap size={16} className="text-[var(--color-accent-violet)]" /> AI Credits
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-black text-white leading-none">{data.aiCreditsUsed}</span>
            <span className="text-[var(--color-text-muted)] font-medium mb-1">/ {data.aiCreditsTotal}</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-[var(--color-accent-violet)] rounded-full" style={{ width: `${aiPercent}%` }}></div>
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">Resets on {data.renewal}</p>
        </div>

        {/* Storage */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-[var(--color-text-secondary)] font-bold uppercase tracking-wider text-xs">
            <Database size={16} /> Storage Used
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-black text-white leading-none">{data.storageUsed}</span>
            <span className="text-[var(--color-text-muted)] font-medium mb-1">/ {data.storageTotal} GB</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${storagePercent}%` }}></div>
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">{1000 - data.storageUsed} GB remaining</p>
        </div>

      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm">
          <span className="text-[var(--color-text-muted)]">Current Billing: </span>
          <span className="text-white font-bold">{data.billing}</span>
          <span className="text-[var(--color-text-muted)]"> • Renews {data.renewal}</span>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium text-white transition-colors">
            Manage Billing
          </button>
          <button className="flex-1 sm:flex-none px-4 py-2 bg-[var(--color-accent-teal)]/10 text-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)] hover:text-black rounded-lg text-sm font-medium transition-colors">
            Upgrade Plan
          </button>
        </div>
      </div>
    </div>
  );
}
