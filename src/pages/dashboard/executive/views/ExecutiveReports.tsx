import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { FileText, Download, Share2, Mail, File, CheckCircle2, ChevronRight, Activity, Zap, TrendingUp, Filter } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ExecutiveReports() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;

  const reports = [
    { title: 'Weekly Executive Report', desc: 'High-level summary of portfolio progress, critical risks, and AI recommendations for the current week.', type: 'Weekly', icon: <Activity size={24} className="text-[var(--color-accent-teal)]" /> },
    { title: 'Monthly Portfolio Report', desc: 'Comprehensive analysis of project delivery, budget burn rate, and resource allocation across the org.', type: 'Monthly', icon: <TrendingUp size={24} className="text-blue-500" /> },
    { title: 'Quarterly Delivery Report', desc: 'Strategic review of Q-over-Q performance, ROI on AI adoption, and major milestones achieved.', type: 'Quarterly', icon: <Zap size={24} className="text-amber-500" /> },
    { title: 'Organization Health Report', desc: 'Deep dive into code quality, requirement stability, and overall team collaboration metrics.', type: 'Ad-hoc', icon: <CheckCircle2 size={24} className="text-emerald-500" /> },
    { title: 'Risk Summary & Forecast', desc: 'Forward-looking AI predictions on potential delays, escalations, and budget overruns.', type: 'Ad-hoc', icon: <FileText size={24} className="text-[var(--color-accent-violet)]" /> }
  ];

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1400px] mx-auto w-full">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <FileText size={18} className="text-[var(--color-accent-teal)]" /> Executive Reporting
          </h2>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">
            Generate pixel-perfect, board-ready reports instantly using the Project Intelligence Engine.
          </p>
        </div>
        <Button variant="ghost" className="bg-[var(--color-bg-card)] border text-[var(--color-text-primary)] flex items-center gap-2" style={{ borderColor: 'var(--color-border)' }}>
          <Filter size={16} /> Filter Reports
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Col: Report Generator list */}
        <div className="xl:col-span-2 flex flex-col gap-4">
          {reports.map((report, i) => (
            <div key={i} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[var(--color-accent-teal)]/50 transition-colors group cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-secondary)] flex items-center justify-center shrink-0 border" style={{ borderColor: 'var(--color-border)' }}>
                  {report.icon}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-base font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-teal)] transition-colors">{report.title}</h3>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] px-2 py-0.5 rounded border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                      {report.type}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-text-secondary)]">{report.desc}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 md:w-auto w-full">
                <Button variant="ghost" size="sm" className="flex-1 md:flex-none border text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                  Preview
                </Button>
                <Button variant="primary" size="sm" className="flex-1 md:flex-none bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black">
                  Generate
                </Button>
              </div>

            </div>
          ))}
        </div>

        {/* Right Col: Quick Export & Recent */}
        <div className="flex flex-col gap-6">
          
          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-6" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Quick Export Config</h3>
            
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-[var(--color-text-primary)]">Format</span>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center gap-2 p-3 rounded-md border-2 border-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/5 text-xs font-bold text-[var(--color-accent-teal)]">
                  <File size={16} /> PDF Document
                </button>
                <button className="flex items-center justify-center gap-2 p-3 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-xs font-bold text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
                  <FileText size={16} /> Word DOCX
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-[var(--color-text-primary)]">Distribution</span>
              <div className="flex flex-col gap-2">
                <Button variant="ghost" className="w-full justify-start border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }} icon={<Download size={16} />}>
                  Download Locally
                </Button>
                <Button variant="ghost" className="w-full justify-start border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }} icon={<Mail size={16} />}>
                  Email to Board of Directors
                </Button>
                <Button variant="ghost" className="w-full justify-start border bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }} icon={<Share2 size={16} />}>
                  Generate Share Link
                </Button>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">Recently Generated</h3>
            
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between p-3 rounded border bg-[var(--color-bg-secondary)] group cursor-pointer hover:border-[var(--color-accent-teal)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex items-center gap-3">
                    <FileText size={14} className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-teal)]" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-[var(--color-text-primary)]">Weekly Exec Report v{i}</span>
                      <span className="text-[9px] text-[var(--color-text-muted)]">Generated by AI • {i} days ago</span>
                    </div>
                  </div>
                  <Download size={14} className="text-[var(--color-text-muted)] group-hover:text-[var(--color-text-primary)]" />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
