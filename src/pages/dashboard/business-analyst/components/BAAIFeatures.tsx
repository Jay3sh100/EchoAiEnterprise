import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Sparkles, BrainCircuit, Activity, Bell, FileText, CheckCircle2, AlertTriangle, Info, PlayCircle } from 'lucide-react';

const QUICK_PROMPTS = [
  "Generate BRD", "Generate FRD", "Generate User Stories", 
  "Generate Acceptance Criteria", "Summarize Meeting", "Explain Requirement", 
  "Find Requirement Gaps", "Prepare Client MOM", "Generate Change Request", 
  "Generate RTM", "Generate Sprint Scope"
];

export default function BAAIFeatures() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  aiActivity, notifications  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
      {/* SECTION 15: AI Copilot Widget */}
      <div className="lg:col-span-2 p-5 rounded-[var(--radius-lg)] border flex flex-col h-full relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/40', background: 'var(--color-bg-card)' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent-violet)]/5 to-transparent pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-4 relative z-10">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-accent-violet)' }}>
            <Sparkles size={16} /> AI Copilot Widget
          </h2>
          <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]">
            Ready
          </span>
        </div>
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="mb-6">
            <h3 className="text-xs font-semibold mb-3" style={{ color: 'var(--color-text-secondary)' }}>Quick Prompts</h3>
            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.map((prompt, i) => (
                <button key={i} className="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] hover:border-[var(--color-accent-violet)] hover:text-[var(--color-accent-violet)] transition-colors text-left flex items-center gap-1.5">
                  <PlayCircle size={12} /> {prompt}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-auto">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Ask AI Copilot to analyze requirements, generate docs, or summarize meetings..." 
                className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-[var(--radius-md)] py-3 pl-10 pr-12 text-sm focus:outline-none focus:border-[var(--color-accent-violet)] transition-colors text-[var(--color-text-primary)]"
              />
              <Sparkles size={16} className="absolute left-3 top-3.5 text-[var(--color-accent-violet)]" />
              <button className="absolute right-2 top-2 p-1.5 rounded bg-[var(--color-accent-violet)] text-white hover:bg-[var(--color-accent-violet)]/90 transition-colors">
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {/* SECTION 16: Recent AI Activity */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Activity size={16} /> Recent AI Activity
            </h2>
          </div>
          
          <div className="flex flex-col gap-4 relative">
            <div className="absolute left-[15px] top-2 bottom-2 w-px bg-[var(--color-border)]"></div>
            {aiActivity.map((act, i) => (
              <div key={i} className="flex items-start gap-3 relative z-10">
                <div className="w-8 h-8 rounded-full border bg-[var(--color-bg-primary)] flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-border)' }}>
                  <BrainCircuit size={14} className="text-[var(--color-accent-violet)]" />
                </div>
                <div className="pt-1.5">
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>{act.text}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 17: Notifications */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Bell size={16} /> Notifications
            </h2>
          </div>
          
          <div className="flex flex-col gap-3">
            {notifications.map((notif, i) => (
              <div key={i} className="p-3 rounded-[var(--radius-md)] border flex gap-3" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
                <div className="shrink-0 mt-0.5">
                  {notif.type === 'success' && <CheckCircle2 size={14} className="text-emerald-500" />}
                  {notif.type === 'info' && <Info size={14} className="text-blue-500" />}
                  {notif.type === 'warning' && <AlertTriangle size={14} className="text-amber-500" />}
                </div>
                <div>
                  <p className="text-xs font-medium" style={{ color: 'var(--color-text-primary)' }}>{notif.text}</p>
                  <p className="text-[10px] mt-1" style={{ color: 'var(--color-text-muted)' }}>{notif.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Just adding a simple arrow right icon since I forgot to import it at the top for the input box
const ArrowRight = ({ size = 24, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
);
