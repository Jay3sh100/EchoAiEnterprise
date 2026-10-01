import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { FileText, Download, Share2, Video, Activity, Target, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function PMActivityAndReports() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  meetingsAndDecisions, activityFeed  } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      {/* SECTION 9: MEETING & DECISION SUMMARY */}
      <div className="flex flex-col gap-6">
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <Video size={16} /> Meeting & Decision Summary
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Recent Meetings</h3>
              <div className="flex flex-col gap-2">
                {meetingsAndDecisions.meetings.map(mtg => (
                  <div key={mtg.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] flex flex-col gap-1.5" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-[var(--color-text-primary)] truncate">{mtg.name}</span>
                      <span className="text-[10px] text-[var(--color-text-muted)]">{mtg.date}</span>
                    </div>
                    <p className="text-xs text-[var(--color-text-secondary)] italic leading-snug">"{mtg.summary}"</p>
                    <div className="flex justify-between items-center mt-1 text-[10px] font-bold uppercase text-[var(--color-text-muted)]">
                      <span>{mtg.participants} Participants</span>
                      <span className="text-[var(--color-accent-teal)]">{mtg.actionItems} Action Items</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2">Key Decisions</h3>
              <div className="flex flex-col gap-2">
                {meetingsAndDecisions.decisions.map(dec => (
                  <div key={dec.id} className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-primary)] flex justify-between items-center" style={{ borderColor: 'var(--color-border)' }}>
                    <div className="flex-1 truncate pr-4">
                      <p className="text-xs font-semibold text-[var(--color-text-primary)] truncate">{dec.title}</p>
                      <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">Owner: {dec.owner}</p>
                    </div>
                    <span className={`shrink-0 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${dec.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                      {dec.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 12: REPORT CENTER */}
        <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col flex-1" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
              <FileText size={16} /> Report Center
            </h2>
            <Button variant="primary" size="sm" icon={<BrainCircuit size={14} />} className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none">
              Generate Report
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {['Weekly Status', 'Client Report', 'Sprint Report', 'Risk Report'].map((type, i) => (
              <div key={i} className="p-3 rounded border bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-teal)]/30 transition-colors cursor-pointer group" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-xs font-semibold text-[var(--color-text-primary)] block mb-2">{type}</span>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] opacity-50 group-hover:opacity-100" icon={<Download size={10} />}>PDF</Button>
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] opacity-50 group-hover:opacity-100" icon={<Share2 size={10} />}>Share</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 10: PROJECT ACTIVITY FEED */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: 'var(--color-text-secondary)' }}>
            <Activity size={16} /> Project Activity
          </h2>
          <Button variant="ghost" size="sm">View Full Log</Button>
        </div>

        <div className="flex flex-col gap-6 relative ml-4 flex-1">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--color-border)]"></div>
          {activityFeed.map((act) => (
            <div key={act.id} className="flex items-start gap-4 relative z-10">
              <div className="w-4 h-4 rounded-full border-[3px] bg-[var(--color-bg-primary)] mt-1 shrink-0" style={{ borderColor: 'var(--color-accent-teal)' }}></div>
              <div>
                <p className="text-xs leading-snug">
                  <span className="font-bold text-[var(--color-text-primary)]">{act.user}</span>{' '}
                  <span className="text-[var(--color-text-muted)]">{act.action}</span>{' '}
                  <span className="font-medium text-[var(--color-text-secondary)]">{act.object}</span>
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider mt-1.5 text-[var(--color-text-muted)]">{act.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
