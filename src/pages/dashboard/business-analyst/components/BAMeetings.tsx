import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Video, Users, FileText, CheckCircle2, PlayCircle, Clock, BrainCircuit, Mic } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function BAMeetings() {
  const navigate = useNavigate();
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const { schedule, recentMeetings } = data;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      {/* SECTION 3: Today's Schedule */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>Today's Schedule</h2>
          <div className="flex items-center gap-2">
            <Button variant="primary" size="sm" className="bg-rose-600 hover:bg-rose-700 text-white border-none text-xs" icon={<Mic size={14} />} onClick={() => navigate('/projects/prj_001/meetings/mtg_101/recording')}>Start Recording</Button>
            <Button variant="ghost" size="sm" icon={<Video size={14} />} onClick={() => navigate('/projects/prj_001/meetings/create')}>Create</Button>
          </div>
        </div>
        
        <div className="flex flex-col gap-3 flex-1">
          {schedule.map(meeting => (
            <div key={meeting.id} className="p-4 rounded-[var(--radius-md)] border flex items-center gap-4 transition-colors hover:bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)', opacity: meeting.status === 'completed' ? 0.6 : 1 }}>
              <div className="flex flex-col items-center justify-center min-w-[70px] border-r pr-4" style={{ borderColor: 'var(--color-border)' }}>
                <span className="text-xs font-bold text-[var(--color-accent-teal)]">{meeting.time.split(' ')[0]}</span>
                <span className="text-[10px] font-medium text-[var(--color-text-muted)]">{meeting.time.split(' ')[1]}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)', textDecoration: meeting.status === 'completed' ? 'line-through' : 'none' }}>{meeting.title}</h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-[var(--color-text-muted)]">
                  <span className="flex items-center gap-1"><Users size={12} /> {meeting.participants}</span>
                  <span className="truncate max-w-[150px] sm:max-w-xs">{meeting.agenda}</span>
                </div>
              </div>
              <div>
                {meeting.status === 'completed' ? (
                  <Button variant="ghost" size="sm" className="text-xs text-[var(--color-accent-teal)]" onClick={() => navigate('/projects/prj_001/meetings/mtg_101/recording')}>Audio</Button>
                ) : (
                  <Button variant="primary" size="sm" onClick={() => navigate('/projects/prj_001/meetings/mtg_101/recording')}>Join</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 4: Recent Meetings */}
      <div className="p-5 rounded-[var(--radius-lg)] border flex flex-col h-full" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-card)' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-secondary)' }}>Recent Meetings</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/projects/prj_001/meetings')}>View All</Button>
        </div>
        
        <div className="flex flex-col gap-4 flex-1">
          {recentMeetings.map(rm => (
            <div key={rm.id} className="p-4 rounded-[var(--radius-md)] border flex flex-col gap-3" style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg-secondary)' }}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">{rm.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-[var(--color-text-muted)]">
                    <span>{rm.client}</span>
                    <span>•</span>
                    <span>{rm.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {rm.duration}</span>
                  </div>
                </div>
                <div className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)] border border-[var(--color-accent-violet)]/20">
                  {rm.transcriptStatus}
                </div>
              </div>
              
              <div className="p-3 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-xs text-[var(--color-text-secondary)] flex items-start gap-2">
                <BrainCircuit size={14} className="text-[var(--color-accent-violet)] shrink-0 mt-0.5" />
                <span className="italic">"{rm.aiSummary}"</span>
              </div>
              
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-2">
                  {rm.documents.map((doc, idx) => (
                    <span key={idx} className="flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-secondary)]">
                      <FileText size={10} className="text-[var(--color-accent-teal)]" />
                      {doc}
                    </span>
                  ))}
                </div>
                <Button variant="ghost" size="sm" icon={<PlayCircle size={14} />} onClick={() => navigate('/projects/prj_001/meetings/mtg_101/recording')}>Open STT</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
