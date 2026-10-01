// ── Knowledge Graph ─────────────────────────────────────────────────────────
import { useState, useMemo } from 'react';
import type { KnowledgeGraphData, KnowledgeNode } from '../../types/intelligence';

interface KnowledgeGraphProps {
  data: KnowledgeGraphData;
}

const COLOR_MAP: Record<string, string> = {
  core: '#14b8a6',
  meetings: '#3b82f6',
  requirements: '#8b5cf6',
  documents: '#a855f7',
  decisions: '#ec4899',
  risks: '#ef4444',
  people: '#f59e0b',
  tasks: '#6366f1',
  sprints: '#10b981',
  releases: '#0ea5e9',
  customers: '#f43f5e',
};

export default function KnowledgeGraph({ data }: KnowledgeGraphProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // A simple static layout generation for the demo
  const nodesWithPositions = useMemo(() => {
    const width = 800;
    const height = 500;
    const cx = width / 2;
    const cy = height / 2;
    
    return data.nodes.map((node, i) => {
      // Core node in center
      if (node.group === 'core') return { ...node, x: cx, y: cy };
      
      // Distribute others in a circle
      const angle = (i / (data.nodes.length - 1)) * 2 * Math.PI;
      const radius = 180 + Math.random() * 60;
      return {
        ...node,
        x: cx + radius * Math.cos(angle),
        y: cy + radius * Math.sin(angle),
      };
    });
  }, [data.nodes]);

  return (
    <div className="w-full overflow-hidden rounded-xl border relative" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)', height: 500 }}>
      <svg width="100%" height="100%" viewBox="0 0 800 500" className="absolute inset-0">
        <defs>
          <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="16" refY="3" orient="auto">
            <polygon points="0 0, 6 3, 0 6" fill="rgba(255,255,255,0.2)" />
          </marker>
        </defs>
        
        {/* Edges */}
        {data.edges.map((edge) => {
          const source = nodesWithPositions.find(n => n.id === edge.source);
          const target = nodesWithPositions.find(n => n.id === edge.target);
          if (!source || !target) return null;
          
          const isHighlight = hoveredNode === edge.source || hoveredNode === edge.target;
          const opacity = hoveredNode ? (isHighlight ? 1 : 0.1) : 0.4;
          
          return (
            <g key={edge.id} style={{ opacity, transition: 'opacity 0.2s' }}>
              <line
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth={isHighlight ? 2 : 1}
                markerEnd="url(#arrowhead)"
              />
              {isHighlight && (
                <text
                  x={(source.x + target.x) / 2}
                  y={(source.y + target.y) / 2 - 5}
                  fill="var(--color-text-muted)"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {edge.relation}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {nodesWithPositions.map((node) => {
          const color = COLOR_MAP[node.group] || '#9ca3af';
          const isHovered = hoveredNode === node.id;
          const isFaded = hoveredNode && !isHovered && !data.edges.some(e => (e.source === node.id && e.target === hoveredNode) || (e.target === node.id && e.source === hoveredNode));
          
          return (
            <g
              key={node.id}
              transform={`translate(${node.x},${node.y})`}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{ cursor: 'pointer', opacity: isFaded ? 0.2 : 1, transition: 'all 0.2s' }}
            >
              <circle r={isHovered ? 12 : 8} fill={color} />
              <circle r={isHovered ? 18 : 12} fill={color} opacity="0.2" />
              {(isHovered || node.group === 'core') && (
                <text
                  y={25}
                  textAnchor="middle"
                  fill="var(--color-text-primary)"
                  fontSize="11"
                  fontWeight={isHovered ? 'bold' : 'normal'}
                  style={{ pointerEvents: 'none' }}
                >
                  {node.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
