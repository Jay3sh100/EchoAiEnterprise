// ── Health Knowledge Graph ─────────────────────────────────────────────────────
import { useState } from 'react';
import type { HealthGraphData, HealthGraphNode } from '../../types/health';

interface HealthKnowledgeGraphProps {
  data: HealthGraphData;
}

function gradeColor(score?: number): string {
  if (!score) return '#6b7280';
  if (score >= 85) return '#22c55e';
  if (score >= 70) return '#14b8a6';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
}

export default function HealthKnowledgeGraph({ data }: HealthKnowledgeGraphProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const W = 800;
  const H = 500;

  return (
    <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--color-bg-secondary)', borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="px-4 pt-4 pb-2">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          Project Health Knowledge Graph
        </h3>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
          Hover any node to see its details. Score-colored edges show health dependency strength.
        </p>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ maxHeight: 480 }}
      >
        {/* Gradient definitions */}
        <defs>
          {data.nodes.map((n) => (
            <radialGradient key={n.id} id={`grad-${n.id}`} cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor={n.color} stopOpacity="0.5" />
              <stop offset="100%" stopColor={n.color} stopOpacity="0.1" />
            </radialGradient>
          ))}
        </defs>

        {/* Edges */}
        {data.edges.map((edge, i) => {
          const fromNode = data.nodes.find((n) => n.id === edge.from);
          const toNode = data.nodes.find((n) => n.id === edge.to);
          if (!fromNode || !toNode) return null;
          const isHighlighted = hovered === edge.from || hovered === edge.to;
          return (
            <line
              key={i}
              x1={fromNode.x} y1={fromNode.y}
              x2={toNode.x} y2={toNode.y}
              stroke={isHighlighted ? fromNode.color : 'rgba(255,255,255,0.08)'}
              strokeWidth={isHighlighted ? edge.weight * 1.5 : edge.weight * 0.8}
              strokeLinecap="round"
              opacity={isHighlighted ? 0.8 : 0.4}
              style={{ transition: 'all 0.2s' }}
            />
          );
        })}

        {/* Nodes */}
        {data.nodes.map((node: HealthGraphNode) => {
          const isHovered = hovered === node.id;
          const displayScore = node.score !== undefined ? node.score : null;
          const nColor = displayScore !== null ? gradeColor(displayScore) : node.color;
          return (
            <g
              key={node.id}
              transform={`translate(${node.x},${node.y})`}
              className="cursor-pointer"
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Glow */}
              {isHovered && (
                <circle
                  r={node.radius + 12}
                  fill={node.color}
                  opacity={0.12}
                />
              )}
              {/* Outer ring */}
              <circle
                r={node.radius + 3}
                fill="none"
                stroke={node.color}
                strokeWidth={isHovered ? 2 : 1}
                opacity={isHovered ? 0.6 : 0.2}
                style={{ transition: 'all 0.2s' }}
              />
              {/* Fill */}
              <circle
                r={node.radius}
                fill={`url(#grad-${node.id})`}
                stroke={nColor}
                strokeWidth={isHovered ? 2 : 1.5}
                opacity={1}
                style={{ transition: 'all 0.2s' }}
              />
              {/* Score or count */}
              {displayScore !== null && (
                <text
                  textAnchor="middle"
                  dy="-4"
                  fill={nColor}
                  fontSize={node.radius > 40 ? 20 : 14}
                  fontWeight="900"
                >
                  {displayScore}
                </text>
              )}
              {node.count !== undefined && displayScore === null && (
                <text textAnchor="middle" dy="-4" fill={node.color} fontSize={12} fontWeight="700">
                  {node.count}
                </text>
              )}
              {/* Label */}
              <text
                textAnchor="middle"
                dy={displayScore !== null ? 14 : 6}
                fill="rgba(255,255,255,0.75)"
                fontSize={node.radius > 40 ? 10 : 9}
                fontWeight="500"
              >
                {node.label}
              </text>
              {node.status && (
                <text textAnchor="middle" dy={displayScore !== null ? 26 : 18} fill={node.color} fontSize={8} fontWeight="600">
                  {node.status}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="px-4 pb-4 flex flex-wrap gap-4">
        {[
          { color: '#22c55e', label: 'Excellent (85–100)' },
          { color: '#14b8a6', label: 'Healthy (70–84)' },
          { color: '#f59e0b', label: 'Warning (50–69)' },
          { color: '#ef4444', label: 'Critical (<50)' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: l.color }} />
            <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
