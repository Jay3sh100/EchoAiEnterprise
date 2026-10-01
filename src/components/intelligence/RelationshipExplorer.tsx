// ── Relationship Explorer ─────────────────────────────────────────────────────
import { useState } from 'react';
import { ChevronRight, ChevronDown, Link2, Box } from 'lucide-react';
import type { KnowledgeGraphData, KnowledgeNode } from '../../types/intelligence';

interface RelationshipExplorerProps {
  data: KnowledgeGraphData;
  rootNodeId: string;
}

export default function RelationshipExplorer({ data, rootNodeId }: RelationshipExplorerProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set([rootNodeId]));

  const toggleExpand = (id: string) => {
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  };

  const renderNode = (nodeId: string, depth: number = 0, visited: Set<string> = new Set()) => {
    if (visited.has(nodeId)) return null; // prevent infinite loops in cycles
    
    const node = data.nodes.find(n => n.id === nodeId);
    if (!node) return null;

    const isExpanded = expanded.has(nodeId);
    
    // Find children
    const outgoing = data.edges.filter(e => e.source === nodeId);
    const incoming = data.edges.filter(e => e.target === nodeId);
    
    const children = [
      ...outgoing.map(e => ({ id: e.target, rel: e.relation, dir: 'out' })),
      ...incoming.map(e => ({ id: e.source, rel: e.relation, dir: 'in' }))
    ];

    const newVisited = new Set(visited).add(nodeId);

    return (
      <div key={`${nodeId}-${depth}`} className="relative">
        <div 
          className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-white/[0.03] cursor-pointer transition-colors"
          style={{ marginLeft: depth * 24 }}
          onClick={() => toggleExpand(nodeId)}
        >
          {children.length > 0 ? (
            isExpanded ? <ChevronDown size={14} className="opacity-50" /> : <ChevronRight size={14} className="opacity-50" />
          ) : (
            <div className="w-[14px]" />
          )}
          
          <Box size={14} style={{ color: 'var(--color-accent-teal)' }} />
          <span className="text-xs font-semibold" style={{ color: 'var(--color-text-primary)' }}>{node.label}</span>
          <span className="text-[10px] px-1.5 rounded uppercase tracking-wider" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--color-text-muted)' }}>
            {node.type}
          </span>
        </div>

        {isExpanded && children.length > 0 && (
          <div className="mt-1">
            {children.map((child, idx) => {
              const childNode = data.nodes.find(n => n.id === child.id);
              if (!childNode || newVisited.has(child.id)) return null;
              
              return (
                <div key={`${child.id}-${idx}`} className="relative">
                  <div 
                    className="flex items-center gap-2 py-1"
                    style={{ marginLeft: (depth + 1) * 24 - 12, color: 'var(--color-text-muted)' }}
                  >
                    <Link2 size={12} />
                    <span className="text-[10px] italic">{child.dir === 'out' ? child.rel : `is ${child.rel} by`}</span>
                  </div>
                  {renderNode(child.id, depth + 1, newVisited)}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="rounded-xl border p-4 bg-black/20" style={{ borderColor: 'var(--color-border)' }}>
      {renderNode(rootNodeId)}
    </div>
  );
}
