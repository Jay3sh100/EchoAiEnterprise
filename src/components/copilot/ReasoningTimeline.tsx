// ── Reasoning Timeline ──────────────────────────────────────────────────────
import { CheckCircle2, Link2 } from 'lucide-react';
import type { ReasoningStep } from '../../types/copilot';

interface ReasoningTimelineProps {
  chain: ReasoningStep[];
}

export default function ReasoningTimeline({ chain }: ReasoningTimelineProps) {
  return (
    <div className="space-y-4 py-2">
      <h4 className="text-[10px] font-bold uppercase text-gray-500 flex items-center gap-1.5">
        <Link2 size={12} /> AI Logic Chain
      </h4>
      <div className="relative pl-3 border-l-2 border-white/10 space-y-4">
        {chain.map((step) => (
          <div key={step.step} className="relative">
            <div className="absolute -left-[17px] top-1 w-3 h-3 rounded-full bg-[#111] border-2 border-[#8b5cf6]" />
            <div className="text-xs text-gray-300">
              <span className="font-bold text-[#8b5cf6] mr-2">Step {step.step}:</span>
              {step.assertion}
            </div>
            <div className="mt-1 flex items-center gap-1 text-[9px] font-bold text-[#22c55e]">
              <CheckCircle2 size={10} /> Confidence: {step.confidence}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
