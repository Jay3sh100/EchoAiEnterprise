import React from 'react';
import { BarChart3 } from 'lucide-react';

interface AnalyticsData {
  projectsByStatus: { active: number, completed: number, onHold: number, planning: number };
  aiTrend: number[];
  meetingTrend: number[];
  riskTrend: number[];
}

interface OrgAnalyticsProps {
  data: AnalyticsData;
}

export default function OrgAnalytics({ data }: OrgAnalyticsProps) {
  // Simple mock sparkline renderer
  const renderSparkline = (dataPoints: number[], color: string, fillOpacity: string) => {
    const max = Math.max(...dataPoints);
    const min = Math.min(...dataPoints);
    const range = max - min || 1;
    const height = 40;
    const width = 100;
    const step = width / (dataPoints.length - 1);
    
    const points = dataPoints.map((val, i) => {
      const x = i * step;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');

    return (
      <svg width="100%" height="100%" viewBox="0 -5 100 50" preserveAspectRatio="none" className="overflow-visible">
        <path d={`M 0,${height} L ${points} L 100,${height} Z`} fill={color} fillOpacity={fillOpacity} />
        <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  };

  return (
    <div className="bg-[var(--color-bg-card)] border border-white/5 rounded-3xl p-6">
      <div className="flex items-center gap-3 mb-6">
        <BarChart3 size={20} className="text-[var(--color-accent-teal)]" />
        <h2 className="text-xl font-bold text-white tracking-tight">Organization Analytics</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Project Status */}
        <div className="bg-black/20 border border-white/5 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-[var(--color-text-secondary)] mb-4">Projects by Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400"></div>Active</span>
              <span className="font-bold text-white">{data.projectsByStatus.active}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400"></div>Completed</span>
              <span className="font-bold text-white">{data.projectsByStatus.completed}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-amber-400"></div>Planning</span>
              <span className="font-bold text-white">{data.projectsByStatus.planning}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-400"></div>On Hold</span>
              <span className="font-bold text-white">{data.projectsByStatus.onHold}</span>
            </div>
          </div>
        </div>

        {/* AI Trend */}
        <div className="bg-black/20 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-secondary)] mb-1">AI Usage Trend</h3>
            <p className="text-2xl font-black text-[var(--color-accent-violet)]">+18% <span className="text-sm font-medium text-[var(--color-text-muted)]">vs last month</span></p>
          </div>
          <div className="h-16 w-full mt-4 relative">
            {renderSparkline(data.aiTrend, 'var(--color-accent-violet)', '0.1')}
          </div>
        </div>

        {/* Meeting Trend */}
        <div className="bg-black/20 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-secondary)] mb-1">Meeting Time Trend</h3>
            <p className="text-2xl font-black text-emerald-400">-5% <span className="text-sm font-medium text-[var(--color-text-muted)]">vs last month</span></p>
          </div>
          <div className="h-16 w-full mt-4 relative">
            {renderSparkline(data.meetingTrend, '#34d399', '0.1')}
          </div>
        </div>

        {/* Risk Trend */}
        <div className="bg-black/20 border border-white/5 rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[var(--color-text-secondary)] mb-1">Open Risk Trend</h3>
            <p className="text-2xl font-black text-blue-400">-12% <span className="text-sm font-medium text-[var(--color-text-muted)]">vs last month</span></p>
          </div>
          <div className="h-16 w-full mt-4 relative">
            {renderSparkline(data.riskTrend, '#60a5fa', '0.1')}
          </div>
        </div>

      </div>
    </div>
  );
}
