import React from 'react';
import { BrainCircuit, Sparkles, Zap, MessageSquare, FileText, Compass, Activity } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { MOCK_ORG_DATA } from './mockOrganizationData';

export default function OrganizationAIPage() {
  const ai = MOCK_ORG_DATA.aiIntelligence;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <BrainCircuit size={20} className="text-[var(--color-accent-violet)]" />
                AI Intelligence Control
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Monitor agent utilization, automation impact, and token consumption.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-full)] px-4 py-2">
              <Sparkles size={14} className="text-[var(--color-accent-violet)] animate-pulse" />
              <span className="text-xs font-semibold tracking-wider uppercase text-[var(--color-accent-violet)]">Agents Online</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Impact Metrics */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {[
                { label: 'Meetings Processed', value: ai.meetingsProcessed, icon: <MessageSquare size={16} /> },
                { label: 'Documents Generated', value: ai.documentsGenerated, icon: <FileText size={16} /> },
                { label: 'Requirements Mapped', value: ai.requirementsGenerated, icon: <Compass size={16} /> },
                { label: 'Est. Hours Saved', value: `${ai.hoursSaved}h`, icon: <Zap size={16} /> },
              ].map((stat, i) => (
                <div key={i} className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-2 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-accent-violet)]/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
                  <div className="text-[var(--color-accent-violet)] mb-2 relative z-10">{stat.icon}</div>
                  <span className="text-3xl font-bold font-mono relative z-10">{stat.value}</span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] relative z-10">{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Recent Activity Log */}
            <div className="flex flex-col gap-4">
              <div className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex-1 flex flex-col">
                <h3 className="text-sm font-bold flex items-center gap-2 mb-6">
                  <Activity size={16} className="text-[var(--color-accent-violet)]" />
                  Live Agent Activity
                </h3>
                <div className="flex flex-col gap-5">
                  {ai.recentActivity.map(log => (
                    <div key={log.id} className="flex gap-3">
                      <div className="mt-1 w-2 h-2 rounded-full bg-[var(--color-accent-violet)] shadow-[0_0_8px_var(--color-accent-violet)] shrink-0" />
                      <div>
                        <p className="text-sm text-[var(--color-text-primary)]">{log.text}</p>
                        <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{log.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          <div className="p-6 mt-2 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col md:flex-row items-center justify-between gap-6">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-[var(--color-accent-violet)]/10 flex items-center justify-center">
                 <Zap size={24} className="text-[var(--color-accent-violet)]" />
               </div>
               <div>
                 <h3 className="text-base font-bold">Token Optimization Active</h3>
                 <p className="text-xs text-[var(--color-text-muted)] mt-1">Smart routing is currently saving you approx 24% on inference costs.</p>
               </div>
             </div>
             <div className="text-right">
               <div className="text-2xl font-bold font-mono">${ai.aiCost}</div>
               <div className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">MTD Inference Cost</div>
             </div>
          </div>

        </main>
      </div>
    </div>
  );
}
