// ── KnowledgeGraph Component ──────────────────────────────────────────────────
import { useState } from 'react';
import {
  Sparkles,
  GitBranch,
  Video,
  FileText,
  AlertTriangle,
  Compass,
  ArrowRight,
} from 'lucide-react';
import type { Requirement } from '../../types/requirements';

interface KnowledgeGraphProps {
  requirement: Requirement;
}

export default function KnowledgeGraph({ requirement: req }: KnowledgeGraphProps) {
  const [filterType, setFilterType] = useState<'All' | 'Specs' | 'Risks' | 'Dependencies' | 'Agile'>('All');
  const [expanded, setExpanded] = useState(false);

  const data = req.linkedData;

  // Compile relationship nodes
  const nodes = [
    { label: req.title, category: 'Requirement', type: 'Self', details: req.description },
    ...(data.meetings?.map((m) => ({ label: m.title, category: 'Specs', type: 'Meeting', details: `Date: ${new Date(m.date).toLocaleDateString()}` })) || []),
    ...(data.documents?.map((d) => ({ label: d.title, category: 'Specs', type: 'Document', details: `Doc Type: ${d.type}` })) || []),
    ...(data.decisions?.map((d) => ({ label: d, category: 'Specs', type: 'Decision', details: 'Architectural Choice' })) || []),
    ...(data.risks?.map((r) => ({ label: r, category: 'Risks', type: 'Risk', details: 'Critical Project Alert' })) || []),
    ...(data.dependencies?.map((d) => ({ label: d.title, category: 'Dependencies', type: `Dependency (${d.relationType})`, details: 'Link dependencies block' })) || []),
    ...(data.userStories?.map((u) => ({ label: u, category: 'Agile', type: 'User Story', details: 'Agile Feature stories map' })) || []),
    ...(data.tasks?.map((t) => ({ label: t, category: 'Agile', type: 'Task', details: 'Development assignment' })) || []),
    ...(data.testCases?.map((tc) => ({ label: tc, category: 'Agile', type: 'Test Case', details: 'Verification check' })) || []),
    ...(data.uat?.map((u) => ({ label: u, category: 'Agile', type: 'UAT', details: 'User validation sign' })) || []),
    ...(data.releases?.map((r) => ({ label: r, category: 'Agile', type: 'Release', details: 'Production Target release' })) || []),
  ];

  const filteredNodes = nodes.filter((node) => {
    if (filterType === 'All') return true;
    return node.category === filterType || node.type === 'Self';
  });

  const getIcon = (type: string) => {
    if (type === 'Meeting') return <Video size={12} className="text-[#F59E0B]" />;
    if (type === 'Document') return <FileText size={12} className="text-[#3B82F6]" />;
    if (type === 'Risk') return <AlertTriangle size={12} className="text-[var(--color-error)]" />;
    if (type === 'Self') return <Sparkles size={12} className="text-[var(--color-accent-teal)]" />;
    return <GitBranch size={12} className="text-[var(--color-accent-violet)]" />;
  };

  const getBg = (type: string) => {
    if (type === 'Self') return 'rgba(16, 185, 129, 0.08)';
    if (type === 'Risk') return 'rgba(239, 68, 68, 0.05)';
    return 'var(--color-bg-card)';
  };

  const borderColors = (type: string) => {
    if (type === 'Self') return 'var(--color-success)';
    if (type === 'Risk') return 'var(--color-error)';
    return 'var(--color-border)';
  };

  const visibleNodes = expanded ? filteredNodes : filteredNodes.slice(0, 6);

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* Header filter options */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-1.5">
          <Compass size={14} className="text-[var(--color-accent-teal)]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-primary)]">
            Interactive Knowledge Graph
          </h4>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(['All', 'Specs', 'Risks', 'Dependencies', 'Agile'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilterType(t)}
              className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider border rounded-full transition-colors cursor-pointer"
              style={{
                background: filterType === t ? 'var(--color-accent-teal)/10'.replace('/10', '1a') : 'transparent',
                borderColor: filterType === t ? 'var(--color-accent-teal)' : 'var(--color-border)',
                color: filterType === t ? 'var(--color-accent-teal)' : 'var(--color-text-muted)',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grid relationship nodes mapping */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleNodes.map((node, index) => {
          const isSelf = node.type === 'Self';
          return (
            <div
              key={index}
              className="p-4 rounded-[var(--radius-lg)] border flex flex-col gap-2 relative group hover:border-[var(--color-accent-teal)] transition-all"
              style={{
                background: getBg(node.type),
                borderColor: borderColors(node.type),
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
                {node.details}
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
