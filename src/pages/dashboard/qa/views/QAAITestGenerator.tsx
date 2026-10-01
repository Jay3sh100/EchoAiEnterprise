import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BrainCircuit, Play, FileText, CheckCircle2, Copy, FileOutput } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QAAITestGenerator() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;

  return (
    <div className="p-6 flex flex-col gap-6 animate-fadeIn max-w-7xl mx-auto w-full h-full">
      <div className="flex flex-col md:flex-row gap-6 h-full">
        
        {/* Left: AI Input Form */}
        <div className="md:w-1/3 flex flex-col gap-4 border-r pr-6" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <BrainCircuit size={18} className="text-[var(--color-accent-violet)]" /> AI Test Generator
          </h2>
          
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5 block">Select Requirement</label>
              <select className="w-full bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-2 text-xs text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-violet)]">
                <option>REQ-101 (Refund API)</option>
                <option>REQ-105 (Checkout UI)</option>
                <option>REQ-208 (Stripe Upgrade)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5 block">Test Types</label>
              <div className="grid grid-cols-2 gap-2">
                {['Positive', 'Negative', 'Boundary', 'Edge Cases', 'Performance', 'Security', 'API', 'UI'].map((type, i) => (
                  <label key={i} className="flex items-center gap-2 text-xs text-[var(--color-text-primary)] cursor-pointer">
                    <input type="checkbox" defaultChecked={['Positive', 'Negative', 'Edge Cases', 'API'].includes(type)} className="rounded border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-accent-violet)] focus:ring-[var(--color-accent-violet)]" />
                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1.5 block">Additional Context (Optional)</label>
              <textarea 
                className="w-full h-24 bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-[var(--radius-md)] p-2 text-xs text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-violet)] custom-scrollbar resize-none"
                placeholder="E.g., Include scenarios for network timeout during refund process..."
              ></textarea>
            </div>

            <Button variant="primary" className="w-full bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none mt-2" icon={<BrainCircuit size={14}/>}>
              Generate Tests
            </Button>
          </div>
        </div>

        {/* Right: Output Preview */}
        <div className="md:w-2/3 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--color-text-primary)] flex items-center gap-2">
              <FileText size={16} className="text-[var(--color-text-secondary)]" /> Generated Test Cases
            </h2>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" className="bg-[var(--color-bg-card)] border text-xs" style={{ borderColor: 'var(--color-border)' }} icon={<Copy size={12}/>}>Copy All</Button>
              <Button variant="primary" size="sm" className="bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-xs" icon={<FileOutput size={12}/>}>Export to Library</Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4">
            
            {/* Example Generated Case 1 */}
            <div className="p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start mb-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">TC-AUTO-01: Successful Partial Refund</h3>
                  <div className="flex gap-2 mt-1">
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500">API</span>
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500">Positive</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px]">Edit</Button>
                  <Button variant="primary" size="sm" className="h-6 px-2 text-[10px] bg-emerald-500 hover:bg-emerald-600 border-none text-white" icon={<CheckCircle2 size={10}/>}>Approve</Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs mb-3">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Preconditions</span>
                  <ul className="list-disc pl-4 text-[var(--color-text-secondary)] space-y-0.5">
                    <li>Valid authentication token</li>
                    <li>Transaction ID exists and is settled</li>
                    <li>Refund amount &lt; original total</li>
                  </ul>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Expected Result</span>
                  <ul className="list-disc pl-4 text-[var(--color-text-secondary)] space-y-0.5">
                    <li>HTTP 200 OK</li>
                    <li>Response contains `refund_id`</li>
                    <li>DB status updated to `PARTIAL_REFUND`</li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-[var(--color-bg-secondary)] p-3 rounded-[var(--radius-md)] border text-xs text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Steps</span>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>Send POST to `/api/v2/refunds` with valid `transaction_id`.</li>
                  <li>Set payload `amount` to 50% of original.</li>
                  <li>Include valid `Idempotency-Key` header.</li>
                  <li>Verify response schema and HTTP status.</li>
                </ol>
              </div>
            </div>

            {/* Example Generated Case 2 */}
            <div className="p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start mb-3 border-b pb-3" style={{ borderColor: 'var(--color-border)' }}>
                <div>
                  <h3 className="text-sm font-bold text-[var(--color-text-primary)]">TC-AUTO-02: Idempotency Network Failure</h3>
                  <div className="flex gap-2 mt-1">
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500">API</span>
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500">Negative</span>
                    <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500">Edge Case</span>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px]">Edit</Button>
                  <Button variant="primary" size="sm" className="h-6 px-2 text-[10px] bg-emerald-500 hover:bg-emerald-600 border-none text-white" icon={<CheckCircle2 size={10}/>}>Approve</Button>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-xs mb-3">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Preconditions</span>
                  <ul className="list-disc pl-4 text-[var(--color-text-secondary)] space-y-0.5">
                    <li>Valid authentication token</li>
                    <li>Identical `Idempotency-Key` used twice</li>
                  </ul>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Expected Result</span>
                  <ul className="list-disc pl-4 text-[var(--color-text-secondary)] space-y-0.5">
                    <li>First req: HTTP 200 OK</li>
                    <li>Second req: HTTP 409 Conflict</li>
                    <li>Only ONE refund processed at Stripe</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
