// ── Risk Relationship Graph ───────────────────────────────────────────────────
import { useState } from 'react';
import type { RiskGraphData } from '../../types/risks';

interface RiskRelationshipGraphProps {
  data: RiskGraphData;
}

export default function RiskRelationshipGraph({ data }: RiskRelationshipGraphProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const activeEdges = selectedNode
    ? data.edges.filter((e) => e.from === selectedNode || e.to === selectedNode)
    : data.edges;

  const connectedNodes = selectedNode
    ? new Set([selectedNode, ...activeEdges.map((e) => e.from), ...activeEdges.map((e) => e.to)])
    : null;

  return (
    <div className="rounded-xl border p-6" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            Risk Relationships — Knowledge Graph
          </h3>
          <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
            Click any node to explore connections. Click again to deselect.
          </p>
        </div>
        {selectedNode && (
          <button
            type="button"
            onClick={() => setSelectedNode(null)}
            className="text-[11px] px-3 py-1.5 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.06)', color: 'var(--color-text-muted)' }}
          >
            Reset View
          </button>
        )}
      </div>

      <svg viewBox="0 0 800 500" className="w-full" style={{ maxHeight: 440 }}>
        {/* Edges */}
        {activeEdges.map((edge) => {
          const from = data.nodes.find((n) => n.id === edge.from);
          const to = data.nodes.find((n) => n.id === edge.to);
          if (!from || !to) return null;
          const opacity = connectedNodes ? 0.5 : 0.2;
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                stroke="rgba(255,255,255,0.15)"
                strokeWidth={edge.weight}
                opacity={opacity}
              />
              {edge.label && (
                <text
                  x={(from.x + to.x) / 2}
                  y={(from.y + to.y) / 2 - 6}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.25)"
                  fontSize={9}
                  fontWeight={500}
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {data.nodes.map((node) => {
          const isHovered = hoveredNode === node.id;
          const isSelected = selectedNode === node.id;
          const isDimmed = connectedNodes && !connectedNodes.has(node.id);
          const scale = isHovered || isSelected ? 1.15 : 1;
          const opacity = isDimmed ? 0.25 : 1;

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y}) scale(${scale})`}
              style={{ cursor: 'pointer', transition: 'transform 0.2s, opacity 0.2s', opacity }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
            >
              {/* Glow */}
              {(isHovered || isSelected) && (
                <circle r={node.radius + 8} fill={node.color} opacity={0.15} />
              )}
              {/* Circle */}
              <circle r={node.radius} fill={`${node.color}20`} stroke={node.color} strokeWidth={2} />
              {/* Label */}
              <text
                textAnchor="middle"
                dy={node.count !== undefined ? -4 : 2}
                fill={node.color}
                fontSize={11}
                fontWeight={700}
              >
                {node.label}
              </text>
              {/* Count/Score */}
              {node.count !== undefined && (
                <text textAnchor="middle" dy={12} fill="rgba(255,255,255,0.6)" fontSize={10}>
                  {node.count} items
                </text>
              )}
              {node.score !== undefined && !node.count && (
                <text textAnchor="middle" dy={12} fill="rgba(255,255,255,0.6)" fontSize={10}>
                  Score: {node.score}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
