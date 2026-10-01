// ── Executive Report Generator ────────────────────────────────────────────────
import { FileText, Download, CheckCircle2, ChevronRight, Settings } from 'lucide-react';

interface ReportType {
  id: string;
  name: string;
  desc: string;
}

const REPORTS: ReportType[] = [
  { id: 'r1', name: 'Weekly Executive Report', desc: 'Comprehensive summary of all active projects, risks, and health scores.' },
  { id: 'r2', name: 'Monthly Delivery Report', desc: 'Retrospective on delivered features, velocity, and budget.' },
  { id: 'r3', name: 'Risk & Vulnerability Report', desc: 'Focuses purely on high/critical risks and mitigation plans.' },
  { id: 'r4', name: 'Resource Utilization Report', desc: 'Breakdown of team capacity, burnout risks, and bottlenecks.' },
];

export default function ExecutiveReportGenerator() {
  return (
    <div className="space-y-4">
      {REPORTS.map(rep => (
        <div key={rep.id} className="rounded-xl border p-4 bg-black/20 border-white/10 hover:border-white/30 transition-colors flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#3b82f615] text-[#3b82f6] flex items-center justify-center">
              <FileText size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white mb-1">{rep.name}</h3>
              <p className="text-xs text-gray-400">{rep.desc}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="p-2 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
              <Settings size={14} />
            </button>
            <button className="flex items-center gap-2 px-3 py-2 rounded bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs font-bold transition-colors">
              <Download size={14} /> Generate PDF
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
