// ── Circular Health Meter ─────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import type { HealthGrade } from '../../types/health';

interface CircularHealthMeterProps {
  score: number;
  grade: HealthGrade;
  previousScore?: number;
  size?: number;
  strokeWidth?: number;
  animated?: boolean;
  showLabel?: boolean;
}

const GRADE_COLORS: Record<HealthGrade, { stroke: string; glow: string; text: string; bg: string }> = {
  Excellent: { stroke: '#22c55e', glow: '#22c55e40', text: '#22c55e', bg: '#22c55e15' },
  Healthy:   { stroke: '#14b8a6', glow: '#14b8a640', text: '#14b8a6', bg: '#14b8a615' },
  Warning:   { stroke: '#f59e0b', glow: '#f59e0b40', text: '#f59e0b', bg: '#f59e0b15' },
  Critical:  { stroke: '#ef4444', glow: '#ef444440', text: '#ef4444', bg: '#ef444415' },
};

export default function CircularHealthMeter({
  score,
  grade,
  previousScore,
  size = 180,
  strokeWidth = 14,
  animated = true,
  showLabel = true,
}: CircularHealthMeterProps) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score);
  const colors = GRADE_COLORS[grade];

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = animated ? displayScore / 100 : score / 100;
  const dashOffset = circumference * (1 - progress);

  useEffect(() => {
    if (!animated) return;
    let start: number | null = null;
    const duration = 1200;
    const raf = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const pct = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - pct, 3); // cubic ease-out
      setDisplayScore(Math.round(ease * score));
      if (pct < 1) requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }, [score, animated]);

  const delta = previousScore !== undefined ? score - previousScore : 0;
  const center = size / 2;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Glow effect */}
        <div
          className="absolute inset-0 rounded-full opacity-30 blur-lg"
          style={{ background: colors.glow }}
        />
        <svg width={size} height={size} className="relative z-10 -rotate-90">
          {/* Background track */}
          <circle
            cx={center} cy={center} r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Gradient definition */}
          <defs>
            <linearGradient id={`hm-grad-${grade}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={colors.stroke} stopOpacity="0.7" />
              <stop offset="100%" stopColor={colors.stroke} />
            </linearGradient>
          </defs>
          {/* Progress arc */}
          <circle
            cx={center} cy={center} r={radius}
            fill="none"
            stroke={`url(#hm-grad-${grade})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: animated ? 'none' : 'stroke-dashoffset 0.6s ease' }}
          />
          {/* Tick marks */}
          {[0, 25, 50, 75, 100].map((val) => {
            const angle = (val / 100) * 2 * Math.PI - Math.PI / 2;
            const x1 = center + (radius - strokeWidth / 2 - 4) * Math.cos(angle);
            const y1 = center + (radius - strokeWidth / 2 - 4) * Math.sin(angle);
            const x2 = center + (radius - strokeWidth / 2 - 10) * Math.cos(angle);
            const y2 = center + (radius - strokeWidth / 2 - 10) * Math.sin(angle);
            return <line key={val} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.15)" strokeWidth={2} />;
          })}
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <span
            className="font-black leading-none"
            style={{ fontSize: size * 0.25, color: colors.text }}
          >
            {displayScore}
          </span>
          {showLabel && (
            <span
              className="text-xs font-semibold mt-1 px-2 py-0.5 rounded-full"
              style={{ background: colors.bg, color: colors.text }}
            >
              {grade}
            </span>
          )}
          {previousScore !== undefined && (
            <span
              className="text-xs mt-1 font-medium"
              style={{ color: delta >= 0 ? '#22c55e' : '#ef4444' }}
            >
              {delta >= 0 ? '+' : ''}{delta} pts
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
