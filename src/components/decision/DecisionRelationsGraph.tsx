// ── DecisionRelationsGraph Component ──────────────────────────────────────────
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  FileText,
  Video,
  GitBranch,
  Wrench,
  Users,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import type { Decision } from '../../types/decisions';

interface DecisionRelationsGraphProps {
  decision: Decision;
}

export default function DecisionRelationsGraph({ decision: dec }: DecisionRelationsGraphProps) {
  const navigate = useNavigate();
  const data = dec.linkedData;
  const [filter, setFilter] = useState<'All' | 'Specs' | 'Agile' | 'UAT'>('All');
  const [expanded, setExpanded] = useState(false);

  // Compile relationship nodes list
  const nodes = [
    { label: dec.id, category: 'Specs', type: 'Decision', active: true, desc: dec.title },
    ...(data.meetings?.map((m) => ({ label: m.title, category: 'Specs', type: 'Meeting', id: m.id, desc: 'Meeting source' })) || []),
    ...(data.requirements?.map((r) => ({ label: r.title, category: 'Specs', type: 'Requirement', id: r.id, desc: `Type: ${r.type}` })) || []),
    ...(data.documents?.map((d) => ({ label: d.title, category: 'Specs', type: 'Document', id: d.id, desc: `Doc: ${d.type}` })) || []),
    ...(data.userStories?.map((u) => ({ label: u, category: 'Agile', type: 'Story', desc: 'User story target' })) || []),
    ...(data.tasks?.map((t) => ({ label: t, category: 'Agile', type: 'Task', desc: 'Dev task sprint' })) || []),
    ...(data.testCases?.map((tc) => ({ label: tc, category: 'UAT', type: 'Test Case', desc: 'QA test case' })) || []),
    ...(data.releases?.map((r) => ({ label: r, category: 'UAT', type: 'Release', desc: 'Production release' })) || []),
    ...(data.clients?.map((c) => ({ label: c, category: 'UAT', type: 'Client', desc: 'Client account scope' })) || []),
  ];

  const filteredNodes = nodes.filter((node) => {
    if (filter === 'All') return true;
    return node.category === filter || node.type === 'Decision';
  });

  const getIcon = (type: string) => {
    if (type === 'Meeting') return <Video size={12} className="text-[#F59E0B]" />;
    if (type === 'Requirement') return <Compass size={12} className="text-[#3B82F6]" />;
    if (type === 'Document') return <FileText size={12} className="text-[var(--color-accent-teal)]" />;
    if (type === 'Story') return <GitBranch size={12} className="text-[var(--color-accent-violet)]" />;
    if (type === 'Task') return <Wrench size={12} className="text-[#E11D48]" />;
    if (type === 'Decision') return <ShieldCheck size={12} className="text-[var(--color-success)]" />;
    return <Users size={12} className="text-[var(--color-text-muted)]" />;
  };

  const handleNodeClick = (node: any) => {
    if (node.type === 'Meeting' && node.id) {
      navigate(`/projects/${dec.projectId}/meetings/${node.id}`);
    } else if (node.type === 'Requirement' && node.id) {
      navigate(`/projects/${dec.projectId}/requirements/${node.id}`);
    } else if (node.type === 'Document' && node.id) {
      navigate(`/projects/${dec.projectId}/documents/${node.id}`);
    } else {
      alert(`Linked Node: [${node.type.toUpperCase()}] "${node.label}"`);
    }
  };

  const visibleNodes = expanded ? filteredNodes : filteredNodes.slice(0, 6);

  return (
    <div className="flex flex-col gap-5 w-full">
      
      {/* Header controls filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
            Decision Knowledge Graph Viewer
          </h4>
          <p className="text-[9px] text-[var(--color-text-muted)] mt-0.5">
            Trace connected organizational assets downstream from this decision.
          </p>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(['All', 'Specs', 'Agile', 'UAT'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider border rounded-full transition-colors cursor-pointer"
              style={{
                background: filter === t ? 'var(--color-accent-teal)/10'.replace('/10', '1a') : 'transparent',
                borderColor: filter === t ? 'var(--color-accent-teal)' : 'var(--color-border)',
                color: filter === t ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Relations grid nodes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleNodes.map((node, index) => {
          const isSelf = node.type === 'Decision';
          return (
            <div
              key={index}
              onClick={() => handleNodeClick(node)}
              className="p-4 rounded-[var(--radius-lg)] border flex flex-col gap-2 relative group hover:border-[var(--color-accent-teal)] transition-all cursor-pointer active:scale-95"
              style={{
                background: isSelf ? 'rgba(16, 185, 129, 0.06)' : 'var(--color-bg-card)',
                borderColor: isSelf ? 'var(--color-success)' : 'var(--color-border)',
              }}
            >
              {/* Connector line effect on hover */}
              {!isSelf && (
                <div
                  className="absolute -left-3 top-1/2 w-3 h-0.5 pointer-events-none transition-opacity opacity-0 group-hover:opacity-100 hidden md:block"
                  style={{
                    background: 'var(--color-accent-teal)',
                  }}
                />
              )}

              <div className="flex items-center justify-between gap-2">
                <span className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-muted)' }}>
                  {node.type}
                </span>

                {getIcon(node.type)}
              </div>

              <h5 className="text-xs font-bold leading-snug truncate mt-1" style={{ color: 'var(--color-text-primary)' }}>
                {node.label}
              </h5>

              <p className="text-[9px] text-[var(--color-text-muted)] leading-relaxed">
                {node.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Expand trigger */}
      {filteredNodes.length > 6 && (
        <div className="flex justify-center border-t pt-3 mt-1" style={{ borderColor: 'var(--color-border)' }}>
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-[10px] font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] flex items-center gap-1 hover:underline cursor-pointer"
          >
            {expanded ? 'Show Less Connections' : `View All ${filteredNodes.length} Linked Nodes`}
            <ArrowRight size={11} className={expanded ? 'rotate-90' : ''} />
          </button>
        </div>
      )}

    </div>
  );
}
