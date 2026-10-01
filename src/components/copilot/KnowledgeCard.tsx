// ── Knowledge Card ────────────────────────────────────────────────────────────
import { FileText, Users, ShieldAlert, Target, MessagesSquare } from 'lucide-react';
import type { RelatedObject } from '../../types/copilot';

interface KnowledgeCardProps {
  object: RelatedObject;
}

const TYPE_CONFIG: Record<string, { icon: React.ElementType, color: string, bg: string }> = {
  Requirement: { icon: Target, color: '#8b5cf6', bg: '#8b5cf620' },
  Risk: { icon: ShieldAlert, color: '#ef4444', bg: '#ef444420' },
  Decision: { icon: ShieldAlert, color: '#22c55e', bg: '#22c55e20' },
  Meeting: { icon: MessagesSquare, color: '#3b82f6', bg: '#3b82f620' },
  Document: { icon: FileText, color: '#a855f7', bg: '#a855f720' },
  Member: { icon: Users, color: '#f59e0b', bg: '#f59e0b20' },
  Sprint: { icon: Target, color: '#10b981', bg: '#10b98120' },
};

export default function KnowledgeCard({ object }: KnowledgeCardProps) {
  const config = TYPE_CONFIG[object.type] || { icon: FileText, color: '#9ca3af', bg: '#9ca3af20' };
  const Icon = config.icon as any;

  return (
    <div className="flex items-center gap-3 p-2.5 rounded-lg border hover:bg-white/[0.04] cursor-pointer transition-colors" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
      <div className="w-8 h-8 rounded-md flex items-center justify-center shrink-0" style={{ background: config.bg, color: config.color }}>
        <Icon size={14} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-xs font-bold text-white truncate">{object.title}</h4>
        <div className="text-[9px] uppercase tracking-wider font-semibold text-gray-500 mt-0.5">
          {object.type} • {object.id}
        </div>
      </div>
    </div>
  );
}
