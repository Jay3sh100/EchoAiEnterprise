import React from 'react';

interface AdminKPICardsProps {
  data: Record<string, string | number>;
}

export default function AdminKPICards({ data }: AdminKPICardsProps) {
  const cards = [
    { label: 'Total Orgs', value: data.totalOrgs, highlight: 'text-white' },
    { label: 'Active Orgs', value: data.activeOrgs, highlight: 'text-emerald-400' },
    { label: 'Paid Orgs', value: data.paidOrgs, highlight: 'text-blue-400' },
    { label: 'Enterprise Orgs', value: data.enterpriseCustomers, highlight: 'text-indigo-400' },
    
    { label: 'MRR', value: data.mrr, highlight: 'text-emerald-400' },
    { label: 'ARR', value: data.arr, highlight: 'text-white' },
    
    { label: 'DAU', value: data.dau, highlight: 'text-white' },
    { label: 'MAU', value: data.mau, highlight: 'text-[#94a3b8]' },
    
    { label: 'AI Requests Today', value: data.aiRequestsToday, highlight: 'text-purple-400' },
    { label: 'AI Tokens Used', value: data.aiTokensUsed, highlight: 'text-purple-300' },
    
    { label: 'API Calls', value: data.apiCalls, highlight: 'text-white' },
    { label: 'Avg Response Time', value: data.avgResponseTime, highlight: data.avgResponseTime.toString().includes('124') ? 'text-emerald-400' : 'text-amber-400' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
      {cards.map((card, idx) => (
        <div key={idx} className="bg-[#0a101d] border border-white/5 rounded-2xl p-4 flex flex-col justify-center hover:bg-white/5 hover:border-white/10 transition-all cursor-default">
          <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-wider mb-1">{card.label}</span>
          <span className={`text-xl font-black tracking-tight ${card.highlight}`}>{card.value}</span>
        </div>
      ))}
    </div>
  );
}
