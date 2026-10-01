// ── Knowledge Timeline Page ───────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Clock } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import { getIntelligenceTimeline } from '../../api/intelligence';
import type { IntelligenceEvent } from '../../types/intelligence';
import IntelligenceTimelineWidget from '../../components/intelligence/IntelligenceTimelineWidget';

export default function KnowledgeTimelinePage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const [events, setEvents] = useState<IntelligenceEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getIntelligenceTimeline(pid).then((data) => {
      setEvents(data);
      setLoading(false);
    });
  }, [pid]);

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="p-6 space-y-6 max-w-screen-md mx-auto w-full">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <button onClick={() => navigate(`/projects/${pid}/intelligence`)} className="flex items-center gap-1.5 text-xs text-[#14b8a6] hover:underline mb-2">
                <ArrowLeft size={12} /> Back to Dashboard
              </button>
              <h1 className="text-2xl font-black flex items-center gap-2" style={{ color: 'var(--color-text-primary)' }}>
                Knowledge Timeline <Clock size={22} color="#14b8a6" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Chronological evolution of project intelligence across all modules.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-64">
              <RefreshCw size={20} className="animate-spin" style={{ color: 'var(--color-text-muted)' }} />
            </div>
          ) : (
            <IntelligenceTimelineWidget events={events} />
          )}
        </div>
      </div>
    </div>
  );
}
