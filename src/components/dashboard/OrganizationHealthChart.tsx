import React from 'react';
import { Activity } from 'lucide-react';
import { cn } from '../../utils/helpers';

export default function OrganizationHealthChart() {
  return (
    <div className="w-full flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div>
          <h3 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Activity size={16} className="text-[var(--color-success)]" />
            Organization Health
          </h3>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Real-time delivery confidence metrics</p>
        </div>
      </div>
      
      <div className="p-6 flex flex-col md:flex-row gap-8 items-center justify-center">
        {/* Placeholder Circular Chart */}
        <div className="relative w-48 h-48 shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="var(--color-bg-secondary)" strokeWidth="12" fill="none" />
            <circle cx="50" cy="50" r="40" stroke="var(--color-success)" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset="50.24" />
            <circle cx="50" cy="50" r="40" stroke="var(--color-warning)" strokeWidth="12" fill="none" strokeDasharray="251.2" strokeDashoffset="200.96" strokeDasharray-offset="200" style={{ strokeDashoffset: '200.96', transformOrigin: 'center', transform: 'rotate(288deg)' }} />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-[var(--color-text-primary)]">89%</span>
            <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)] tracking-wider text-center leading-tight mt-1">Delivery<br/>Confidence</span>
          </div>
        </div>

        {/* Legends */}
        <div className="flex-1 flex flex-col gap-4 w-full">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--color-success)]" />
              <span className="text-[var(--color-text-secondary)]">Projects Healthy</span>
            </div>
            <span className="font-bold text-[var(--color-text-primary)] font-mono">9</span>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--color-warning)]" />
              <span className="text-[var(--color-text-secondary)]">Projects At Risk</span>
            </div>
            <span className="font-bold text-[var(--color-text-primary)] font-mono">4</span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--color-error)]" />
              <span className="text-[var(--color-text-secondary)]">Delayed Projects</span>
            </div>
            <span className="font-bold text-[var(--color-text-primary)] font-mono">2</span>
          </div>

          <div className="h-px bg-[var(--color-border)] w-full my-1" />

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[var(--color-accent-teal)]" />
              <span className="text-[var(--color-text-secondary)]">Upcoming Deadlines</span>
            </div>
            <span className="font-bold text-[var(--color-text-primary)] font-mono">7</span>
          </div>
        </div>
      </div>
    </div>
  );
}
