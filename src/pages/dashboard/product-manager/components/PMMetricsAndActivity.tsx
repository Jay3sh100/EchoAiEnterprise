import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Activity, ShieldAlert, CheckSquare, Clock, ArrowRight, Video, FileText } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMMetricsAndActivity() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  healthSnapshot, riskSummary, activity, recentMeetings, documents  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      
      {/* SECTION 12 & 13: Project Health Snapshot & Risks */}
      <div className="flex flex-col gap-6">
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Activity size={16} /> Health Snapshot
            </h2>
            <span className="text-xl font-bold text-[var(--color-accent-teal)]">88%</span>
          </div>

          <div className="flex flex-col gap-3">
            {Object.entries(healthSnapshot as any).map(([key, score]: [string, any]) => (
              <div key={key} className="w-full">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-semibold capitalize text-[var(--color-text-secondary)]">{key}</span>
                  <span className="text-xs font-bold text-[var(--color-text-primary)]">{score}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000" 
                    style={{ 
                      width: `${score}%`, 
                      background: score >= 90 ? 'var(--color-accent-teal)' : score >= 80 ? 'var(--color-accent-violet)' : 'var(--color-error)'
                    }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <ShieldAlert size={16} /> Risk Summary
            </h2>
            <Button variant="ghost" size="sm">Report Risk</Button>
          </div>

          <div className="flex flex-col gap-3">
            {(riskSummary as any[]).map(risk => (
              <div key={risk.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{risk.title}</h3>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${risk.severity === 'Critical' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {risk.severity}
                  </span>
                </div>
                <div className="flex items-start gap-2 mt-2 text-xs text-[var(--color-text-secondary)]">
                  <span className="font-bold whitespace-nowrap">Mitigation:</span>
                  <span className="italic">{risk.mitigation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 10, 11, 15: Meetings, Documents, Activity */}
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="p-4 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-4 text-[var(--color-text-secondary)]">
              <Video size={16} /> Meetings
            </h2>
            <div className="flex flex-col gap-3">
              {(recentMeetings as any[]).map(mtg => (
                <div key={mtg.id} className="text-xs">
                  <p className="font-bold text-[var(--color-text-primary)] truncate">{mtg.title}</p>
                  <p className="text-[var(--color-text-muted)] mt-0.5">{mtg.date}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="p-4 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-4 text-[var(--color-text-secondary)]">
              <FileText size={16} /> Documents
            </h2>
            <div className="flex flex-col gap-3">
              {(documents as any[]).map(doc => (
                <div key={doc.id} className="text-xs flex justify-between items-start">
                  <div>
                    <p className="font-bold text-[var(--color-text-primary)] truncate max-w-[100px]">{doc.title}</p>
                    <p className="text-[var(--color-text-muted)] mt-0.5">{doc.date}</p>
                  </div>
                  <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${doc.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>{doc.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Clock size={16} /> Activity Timeline
            </h2>
          </div>
          
          <div className="flex flex-col gap-4 relative ml-2">
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-[var(--color-border)]"></div>
            {(activity as any[]).map((act, i) => (
              <div key={i} className="flex items-start gap-4 relative z-10">
                <div className="w-3 h-3 rounded-full border-2 bg-[var(--color-bg-primary)] mt-1 shrink-0" style={{ borderColor: 'var(--color-accent-teal)' }}></div>
                <div>
                  <p className="text-xs font-medium text-[var(--color-text-primary)]">{act.action}</p>
                  <p className="text-[10px] font-bold uppercase tracking-wider mt-1 text-[var(--color-text-muted)]">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
