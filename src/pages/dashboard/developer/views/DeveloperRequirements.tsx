import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { FileCode2, BookOpen, BrainCircuit, Link as LinkIcon, Code } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function DeveloperRequirements() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  requirements  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">My Requirements</h2>
        <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border" style={{ borderColor: 'var(--color-border)' }}>
          Filter Requirements
        </Button>
      </div>

      <div className="flex flex-col gap-8">
        {requirements.map(req => (
          <div key={req.id} className="rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] overflow-hidden flex flex-col" style={{ borderColor: 'var(--color-border)' }}>
            
            {/* Header */}
            <div className="p-5 border-b bg-[var(--color-bg-secondary)] flex flex-col sm:flex-row sm:items-start justify-between gap-4" style={{ borderColor: 'var(--color-border)' }}>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{req.id}</span>
                  <h3 className="text-base font-bold text-[var(--color-text-primary)]">{req.title}</h3>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] max-w-3xl leading-relaxed">
                  {req.businessDesc}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none" icon={<BrainCircuit size={14}/>}>
                  Generate Tech Plan
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="md:col-span-2 flex flex-col gap-6">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 flex items-center gap-2">
                    <Code size={14} /> Functional Requirements
                  </h4>
                  <div className="p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border text-sm text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                    {req.functionalReqs}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 flex items-center gap-2">
                    <CheckCircle2Icon /> Acceptance Criteria
                  </h4>
                  <div className="p-3 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border text-sm text-[var(--color-text-primary)] whitespace-pre-line" style={{ borderColor: 'var(--color-border)' }}>
                    {req.acceptance}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 flex items-center gap-2">
                    <BookOpen size={14} /> Technical Notes
                  </h4>
                  <div className="p-3 rounded-[var(--radius-md)] bg-[var(--color-accent-teal)]/5 border border-[var(--color-accent-teal)]/20 text-sm text-[var(--color-text-primary)]">
                    {req.techNotes}
                  </div>
                </div>
              </div>

              {/* Sidebar Metadata */}
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">User Stories</h4>
                  <div className="flex flex-wrap gap-2">
                    {req.userStories.map(us => (
                      <span key={us} className="text-xs font-semibold px-2 py-1 rounded bg-[var(--color-bg-primary)] border text-[var(--color-accent-teal)] cursor-pointer hover:border-[var(--color-accent-teal)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>{us}</span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Dependencies</h4>
                  <div className="flex flex-wrap gap-2">
                    {req.deps.map(d => (
                      <span key={d} className="text-xs font-medium text-[var(--color-text-secondary)] flex items-center gap-1"><LinkIcon size={12}/> {d}</span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-[var(--radius-md)] bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-3">Linked Docs</h4>
                  <div className="flex flex-col gap-2">
                    {req.docs.map(doc => (
                      <span key={doc} className="text-xs font-medium text-[var(--color-accent-violet)] hover:underline cursor-pointer">{doc}</span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CheckCircle2Icon() {
  return <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
}
