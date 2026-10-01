import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BarChart3, BrainCircuit, Download, Share2, Search, FileText } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QAReportsAndInsights() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  aiInsights  } = data;

  return (
    <div className="p-6 flex flex-col lg:flex-row gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      
      {/* Left: AI QA Insights */}
      <div className="lg:w-2/3 flex flex-col gap-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <BrainCircuit size={18} className="text-[var(--color-accent-violet)]" /> AI Quality Insights
        </h2>

        <div className="flex flex-col gap-4">
          {aiInsights.map(insight => (
            <div key={insight.id} className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30' }}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
              
              <div className="flex justify-between items-start mb-3 relative z-10">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{insight.title}</h3>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-[var(--color-accent-violet)] bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]">
                  {insight.confidence}% Confidence
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs relative z-10 mb-4">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Evidence</span>
                  <span className="text-[var(--color-text-secondary)]">{insight.evidence}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Affected Module</span>
                  <span className="text-[var(--color-text-primary)] font-semibold">{insight.module}</span>
                </div>
              </div>

              <div className="mt-auto flex justify-end pt-3 border-t relative z-10" style={{ borderColor: 'var(--color-border)' }}>
                <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none text-xs h-7">
                  {insight.action}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: QA Reports */}
      <div className="lg:w-1/3 flex flex-col gap-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <BarChart3 size={18} /> QA Reports
        </h2>

        <div className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4 h-full" style={{ borderColor: 'var(--color-border)' }}>
          <div className="relative mb-2">
            <input 
              type="text" 
              placeholder="Search reports..." 
              className="w-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-[var(--radius-md)] py-2 pl-8 pr-3 text-xs focus:outline-none focus:border-[var(--color-accent-teal)] transition-colors text-[var(--color-text-primary)]"
            />
            <Search size={14} className="absolute left-2.5 top-2.5 text-[var(--color-text-muted)]" />
          </div>

          <div className="flex flex-col gap-2">
            {[
              'Daily QA Report',
              'Sprint QA Report',
              'Regression Report',
              'Bug Report',
              'Release Readiness',
              'Executive QA Report'
            ].map((report, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)] hover:border-[var(--color-accent-teal)]/30 transition-colors group cursor-pointer" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent-teal)] transition-colors" />
                  <span className="text-xs font-semibold text-[var(--color-text-primary)]">{report}</span>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-[10px]" icon={<Download size={12}/>}></Button>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-[10px]" icon={<Share2 size={12}/>}></Button>
                </div>
              </div>
            ))}
          </div>

          <Button variant="secondary" size="sm" className="mt-auto w-full text-xs">Custom Report Builder</Button>
        </div>
      </div>

    </div>
  );
}
