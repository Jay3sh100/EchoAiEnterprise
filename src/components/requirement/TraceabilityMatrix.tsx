// ── TraceabilityMatrix Component ──────────────────────────────────────────────
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Video,
  ArrowRight,
  ShieldAlert,
  GitBranch,
  LayoutGrid,
  CheckCircle,
  HelpCircle,
  Wrench,
  FileCheck2,
  Bookmark,
} from 'lucide-react';
import type { Requirement } from '../../types/requirements';

interface TraceabilityMatrixProps {
  requirement: Requirement;
}

export default function TraceabilityMatrix({ requirement: req }: TraceabilityMatrixProps) {
  const navigate = useNavigate();
  const data = req.linkedData;

  // Build the list of stages in order
  const stages = [
    {
      label: 'Requirement ID',
      icon: <Bookmark size={13} />,
      items: [{ text: req.id, type: 'requirement', active: true }],
    },
    {
      label: 'Discovered in Meetings',
      icon: <Video size={13} />,
      items: data.meetings?.map((m) => ({ text: m.title, type: 'meeting', id: m.id })) || [],
    },
    {
      label: 'Architectural Decisions',
      icon: <LayoutGrid size={13} />,
      items: data.decisions?.map((d) => ({ text: d, type: 'decision' })) || [],
    },
    {
      label: 'Document Specifications',
      icon: <FileText size={13} />,
      items: data.documents?.map((d) => ({ text: d.title, type: 'document', id: d.id })) || [],
    },
    {
      label: 'Linked User Stories',
      icon: <GitBranch size={13} />,
      items: data.userStories?.map((u) => ({ text: u, type: 'user_story' })) || [],
    },
    {
      label: 'Target Sprint Milestone',
      icon: <HelpCircle size={13} />,
      items: req.sprint ? [{ text: req.sprint, type: 'sprint' }] : [],
    },
    {
      label: 'Development Tasks',
      icon: <Wrench size={13} />,
      items: data.tasks?.map((t) => ({ text: t, type: 'task' })) || [],
    },
    {
      label: 'Configured Test Cases',
      icon: <FileCheck2 size={13} />,
      items: data.testCases?.map((tc) => ({ text: tc, type: 'test_case' })) || [],
    },
    {
      label: 'UAT Verifications',
      icon: <CheckCircle size={13} />,
      items: data.uat?.map((u) => ({ text: u, type: 'uat' })) || [],
    },
    {
      label: 'Deploy Releases',
      icon: <CheckCircle size={13} />,
      items: data.releases?.map((r) => ({ text: r, type: 'release' })) || [],
    },
  ];

  const handleNodeClick = (node: any) => {
    if (node.type === 'meeting' && node.id) {
      navigate(`/projects/${req.projectId}/meetings/${node.id}`);
    } else if (node.type === 'document' && node.id) {
      navigate(`/projects/${req.projectId}/documents/${node.id}`);
    } else {
      alert(`Node details: [${node.type.toUpperCase()}] "${node.text}"`);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            Traceability Matrix Map
          </h3>
          <p className="text-[10px] text-[var(--color-text-muted)] mt-0.5">
            AI monitors missing links and verifies alignment down to testing scripts.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-wider">
          <span className="flex items-center gap-1 text-[var(--color-success)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-success)]" />
            Aligned Link
          </span>
          <span className="flex items-center gap-1 text-[#F59E0B]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
            Missing/Broken Trace
          </span>
        </div>
      </div>

      {/* Grid mapping stages rows */}
      <div className="flex flex-col gap-6 pl-2 relative">
        
        {stages.map((stage, sIdx) => {
          const hasItems = stage.items.length > 0;
          return (
            <div key={sIdx} className="flex flex-col md:flex-row md:items-center gap-4 relative">
              
              {/* Connector Line vertically between stages */}
              {sIdx < stages.length - 1 && (
                <div
                  className="absolute left-6 top-8 w-0.5 bottom-[-24px] z-0"
                  style={{
                    background: 'linear-gradient(180deg, var(--color-border) 0%, transparent 100%)',
                    borderLeft: '1px dashed var(--color-border)',
                  }}
                />
              )}

              {/* Stage label Column */}
              <div className="w-full md:w-52 flex items-center gap-2.5 shrink-0 z-10">
                <div className="w-6 h-6 rounded-full bg-[var(--color-bg-secondary)] border flex items-center justify-center text-[var(--color-text-secondary)] shrink-0" style={{ borderColor: 'var(--color-border)' }}>
                  {stage.icon}
                </div>
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Stage {sIdx + 1}
                  </span>
                  <h4 className="text-xs font-semibold text-[var(--color-text-primary)]">
                    {stage.label}
                  </h4>
                </div>
              </div>

              {/* Connected node list row */}
              <div className="flex-1 flex flex-wrap gap-2.5 items-center z-10">
                {hasItems ? (
                  stage.items.map((item: any, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleNodeClick(item)}
                      className="px-3 py-1.5 rounded border text-[10px] font-mono leading-none font-bold transition-all duration-150 flex items-center gap-1.5 cursor-pointer hover:border-[var(--color-accent-teal)] hover:shadow-lg active:scale-95"
                      style={{
                        background: item.active ? 'rgba(16, 185, 129, 0.05)' : 'var(--color-bg-card)',
                        borderColor: item.active ? 'var(--color-success)' : 'var(--color-border)',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      <span>{item.text}</span>
                      <ArrowRight size={10} className="opacity-40" />
                    </div>
                  ))
                ) : (
                  /* Broken Trace Warning node */
                  <div
                    className="px-3 py-1.5 rounded border border-dashed text-[10px] font-semibold flex items-center gap-1.5 bg-red-500/5 text-[#F59E0B]"
                    style={{ borderColor: 'rgba(245, 158, 11, 0.4)' }}
                  >
                    <ShieldAlert size={12} className="shrink-0" />
                    <span>Broken Traceability — Mapped Node Missing</span>
                  </div>
                )}
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}
