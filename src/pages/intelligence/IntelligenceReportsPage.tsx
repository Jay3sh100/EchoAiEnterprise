// ── Intelligence Reports Page ─────────────────────────────────────────────────
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Download } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';

export default function IntelligenceReportsPage() {
  const { org: MOCK_ORG } = useAppData();

  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const pid = projectId ?? 'prj_001';

  const reports = [
    { id: 'rep1', name: 'Executive Intelligence Report', desc: 'High-level summary of knowledge coverage, critical risks, and AI recommendations.' },
    { id: 'rep2', name: 'Knowledge Growth Report', desc: 'Metrics on how the AI graph has expanded over the last 30 days.' },
    { id: 'rep3', name: 'Decision Impact Analysis', desc: 'Cascading effects of architectural decisions on requirements and timeline.' },
    { id: 'rep4', name: 'Release Readiness Forecast', desc: 'AI-driven assessment of beta release confidence based on current sprint data.' },
  ];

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
                Intelligence Reports <FileText size={22} color="#f97316" />
              </h1>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                Generate robust PDF documents synthesizing the AI brain's findings.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reports.map((r) => (
              <div key={r.id} className="rounded-xl border p-5 flex flex-col group hover:bg-white/[0.02] transition-colors" style={{ background: 'var(--color-bg-secondary)', borderColor: 'var(--color-border)' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4" style={{ background: '#f9731620', color: '#f97316' }}>
                  <FileText size={18} />
                </div>
                <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--color-text-primary)' }}>{r.name}</h3>
                <p className="text-xs mb-6 flex-1 leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {r.desc}
                </p>
                <button className="flex items-center justify-center gap-2 text-xs font-semibold px-4 py-2 rounded-lg border w-full transition-colors" style={{ background: 'var(--color-bg-card)', borderColor: 'var(--color-border)', color: 'var(--color-text-primary)' }}>
                  <Download size={14} /> Generate PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
