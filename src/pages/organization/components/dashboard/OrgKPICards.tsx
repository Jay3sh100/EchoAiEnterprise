import React from 'react';

interface OrgKPICardsProps {
  data: Record<string, string | number>;
}

export default function OrgKPICards({ data }: OrgKPICardsProps) {
  const cards = [
    { label: 'Org Health', value: data.health, color: 'text-emerald-400' },
    { label: 'Active Projects', value: data.activeProjects, color: 'text-white' },
    { label: 'Employees', value: data.employees, color: 'text-white' },
    { label: 'Departments', value: data.departments, color: 'text-white' },
    { label: 'Open Risks', value: data.openRisks, color: 'text-amber-400' },
    { label: 'Meetings This Week', value: data.meetingsThisWeek, color: 'text-white' },
    { label: 'Documents Generated', value: data.documentsGenerated, color: 'text-white' },
    { label: 'AI Usage Today', value: data.aiUsageToday, color: 'text-[var(--color-accent-violet)]' },
    { label: 'Storage Used', value: data.storageUsed, color: 'text-white' },
    { label: 'Subscription Plan', value: data.subscriptionPlan, color: 'text-blue-400' },
    { label: 'Upcoming Renewals', value: data.upcomingRenewals, color: 'text-white' },
    { label: 'Delivery Confidence', value: data.deliveryConfidence, color: 'text-[var(--color-accent-teal)]' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-[var(--color-bg-card)] border border-white/5 rounded-2xl p-4 flex flex-col justify-center hover:bg-white/5 transition-colors cursor-default">
          <span className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider mb-2">{card.label}</span>
          <span className={`text-2xl font-black tracking-tight ${card.color}`}>{card.value}</span>
        </div>
      ))}
    </div>
  );
}
