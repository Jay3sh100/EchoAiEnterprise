// ── Quick Actions Panel ───────────────────────────────────────────────────────
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  UserPlus,
  Video,
  FileText,
  LayoutGrid,
  ArrowRight,
} from 'lucide-react';
import { useAppData } from '../../hooks/useAppData';

const ICON_MAP: Record<string, React.ReactNode> = {
  'qa-project': <FolderKanban size={20} />,
  'qa-invite': <UserPlus size={20} />,
  'qa-meeting': <Video size={20} />,
  'qa-document': <FileText size={20} />,
  'qa-workspace': <LayoutGrid size={20} />,
};

export default function QuickActions() {
  const { quickActions: MOCK_QUICK_ACTIONS } = useAppData();

  const navigate = useNavigate();

  return (
    <section aria-labelledby="quick-actions-heading">
      <div className="flex items-center justify-between mb-4">
        <h2
          id="quick-actions-heading"
          className="text-sm font-semibold"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Quick Actions
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
        {MOCK_QUICK_ACTIONS.map((action) => (
          <button
            key={action.id}
            id={action.id}
            type="button"
            onClick={() => navigate(action.href)}
            className="group relative flex flex-col gap-3 p-4 rounded-[var(--radius-md)] border text-left cursor-pointer transition-all duration-200 hover:translate-y-[-2px]"
            style={{
              background: 'var(--color-bg-card)',
              borderColor: 'var(--color-border)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = action.color + '55';
              (e.currentTarget as HTMLElement).style.background = action.color + '08';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border)';
              (e.currentTarget as HTMLElement).style.background = 'var(--color-bg-card)';
            }}
          >
            {/* Corner glow */}
            <div
              className="absolute -top-4 -right-4 w-16 h-16 rounded-full opacity-0 group-hover:opacity-[0.12] blur-xl transition-opacity duration-300"
              style={{ background: action.color }}
              aria-hidden="true"
            />

            {/* Icon */}
            <div
              className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
              style={{ background: action.color + '18', color: action.color }}
            >
              {ICON_MAP[action.id]}
            </div>

            {/* Text */}
            <div className="flex-1">
              <p
                className="text-sm font-semibold leading-tight"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {action.label}
              </p>
              <p className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--color-text-muted)' }}>
                {action.description}
              </p>
            </div>

            {/* Arrow */}
            <ArrowRight
              size={13}
              className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-60 transition-all duration-200 group-hover:translate-x-0.5"
              style={{ color: action.color }}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
