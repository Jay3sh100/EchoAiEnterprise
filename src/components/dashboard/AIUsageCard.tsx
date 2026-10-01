import React from 'react';
import { Sparkles, FileText, Video, ClipboardList, Coins, Banknote, Clock } from 'lucide-react';

interface AIUsage {
  documentsGenerated: number;
  meetingsProcessed: number;
  requirementsGenerated: number;
  tokensUsed: number;
  estimatedCost: number;
  savedHours: number;
}

interface AIUsageCardProps {
  usage: AIUsage;
}

export default function AIUsageCard({ usage }: AIUsageCardProps) {
  const formatNumber = (num: number) => new Intl.NumberFormat('en-US').format(num);

  const metrics = [
    { label: 'Documents Generated', value: formatNumber(usage.documentsGenerated), icon: <FileText size={16} />, color: 'text-[var(--color-accent-teal)]', bg: 'bg-[var(--color-accent-teal)]/10' },
    { label: 'Meetings Processed', value: formatNumber(usage.meetingsProcessed), icon: <Video size={16} />, color: 'text-[var(--color-accent-violet)]', bg: 'bg-[var(--color-accent-violet)]/10' },
    { label: 'Requirements Generated', value: formatNumber(usage.requirementsGenerated), icon: <ClipboardList size={16} />, color: 'text-[var(--color-success)]', bg: 'bg-[var(--color-success)]/10' },
    { label: 'AI Tokens Used', value: formatNumber(usage.tokensUsed), icon: <Coins size={16} />, color: 'text-[var(--color-warning)]', bg: 'bg-[var(--color-warning)]/10' },
    { label: 'Estimated Cost', value: `$${usage.estimatedCost.toFixed(2)}`, icon: <Banknote size={16} />, color: 'text-[var(--color-error)]', bg: 'bg-[var(--color-error)]/10' },
    { label: 'Hours Saved', value: `${formatNumber(usage.savedHours)} hrs`, icon: <Clock size={16} />, color: 'text-[#3b82f6]', bg: 'bg-[#3b82f6]/10' },
  ];

  return (
    <div className="w-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Sparkles size={16} className="text-[var(--color-accent-violet)]" />
            AI Usage Overview
          </h3>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Platform-wide AI generation metrics</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-[var(--color-border)] p-px">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-[var(--color-bg-card)] p-5 hover:bg-[var(--color-bg-card-hover)] transition-colors flex flex-col gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${metric.bg} ${metric.color}`}>
              {metric.icon}
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-[var(--color-text-muted)] mb-1">{metric.label}</p>
              <p className="text-xl font-bold font-mono text-[var(--color-text-primary)]">{metric.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
