import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Users, BrainCircuit, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMCustomerVoice() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  customerVoice  } = data;

  return (
    <div className="flex flex-col gap-6 animate-fadeIn">
      {/* SECTION 7: Customer Voice */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col lg:flex-row gap-6" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        
        <div className="lg:w-1/2 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Users size={16} /> Top Customer Requests
            </h2>
          </div>
          
          <div className="flex flex-col gap-3">
            {customerVoice.topRequests.map(req => (
              <div key={req.id} className="p-3 rounded-[var(--radius-md)] border flex items-center justify-between bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{req.feature}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs">
                    <span className="font-bold text-[var(--color-text-secondary)]">{req.votes} Votes</span>
                    <span className={`font-bold flex items-center gap-0.5 ${req.trend.startsWith('+') ? 'text-emerald-500' : req.trend.startsWith('-') ? 'text-rose-500' : 'text-slate-500'}`}>
                      {req.trend.startsWith('+') ? <TrendingUp size={12}/> : req.trend.startsWith('-') ? <TrendingDown size={12}/> : <Minus size={12}/>}
                      {req.trend} this month
                    </span>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${req.sentiment === 'Positive' ? 'bg-emerald-500/10 text-emerald-500' : req.sentiment === 'Negative' ? 'bg-rose-500/10 text-rose-500' : 'bg-slate-500/10 text-slate-500'}`}>
                  {req.sentiment}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <BrainCircuit size={16} /> AI Clustered Feedback
            </h2>
            <Button variant="ghost" size="sm">View All Feedback</Button>
          </div>
          
          <div className="flex-1 p-4 rounded-[var(--radius-md)] border border-indigo-500/30 bg-indigo-500/5 flex flex-col justify-center relative overflow-hidden">
            <BrainCircuit size={48} className="absolute -bottom-4 -right-4 text-indigo-500/10" />
            <p className="text-sm font-medium text-[var(--color-text-primary)] leading-relaxed relative z-10 italic">
              "{customerVoice.aiClustered}"
            </p>
            <div className="mt-4 flex gap-2 relative z-10">
              <Button variant="primary" size="sm" className="bg-indigo-600 hover:bg-indigo-500 border-none text-white">Create Feature</Button>
              <Button variant="ghost" size="sm" className="text-indigo-400 hover:bg-indigo-500/10">Analyze Sentiment</Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
