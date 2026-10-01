import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { BrainCircuit, PlayCircle, Code2, Link as LinkIcon, Database, CheckCircle2 } from 'lucide-react';
import Button from '../../../../components/ui/Button';

const SUGGESTED = [
  "Explain requirement REQ-101 technically",
  "Generate API structure for refunds",
  "Find similar implementation in v2.0",
  "Why was Redis architecture selected?",
  "Generate test scenarios for PAY-204"
];

export default function DeveloperAIAssistant() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;

  return (
    <div className="flex flex-col h-full animate-fadeIn max-w-5xl mx-auto w-full border-x" style={{ borderColor: 'var(--color-border)' }}>
      {/* Header */}
      <div className="p-6 border-b flex items-center justify-between bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--color-accent-violet)]/10 flex items-center justify-center border border-[var(--color-accent-violet)]/30">
            <BrainCircuit size={20} className="text-[var(--color-accent-violet)]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Developer Copilot</h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] uppercase font-bold text-[var(--color-text-muted)] tracking-wider">{user.aiStatus}</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="bg-[var(--color-bg-secondary)] border" style={{ borderColor: 'var(--color-border)' }}>Clear Chat</Button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar relative">
        
        {/* Welcome Message */}
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-[var(--color-accent-violet)]/20 flex items-center justify-center shrink-0">
            <BrainCircuit size={14} className="text-[var(--color-accent-violet)]" />
          </div>
          <div className="flex-1 p-4 rounded-[var(--radius-lg)] rounded-tl-none border bg-[var(--color-bg-card)]" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-sm text-[var(--color-text-primary)] mb-4">
              Hello {user.name.split(' ')[0]}, I'm synced with <strong>{user.project}</strong> ({user.sprint}).<br/>
              How can I help you build today?
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED.map((s, i) => (
                <button key={i} className="text-xs px-3 py-1.5 rounded-full border bg-[var(--color-bg-primary)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-violet)] hover:border-[var(--color-accent-violet)]/50 transition-colors flex items-center gap-1.5" style={{ borderColor: 'var(--color-border)' }}>
                  <PlayCircle size={12} /> {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sample User Query */}
        <div className="flex gap-4 justify-end">
          <div className="flex-1 p-4 rounded-[var(--radius-lg)] rounded-tr-none bg-[var(--color-bg-secondary)] border max-w-2xl" style={{ borderColor: 'var(--color-border)' }}>
            <p className="text-sm text-[var(--color-text-primary)]">
              Explain requirement REQ-101 technically. What exactly do I need to build?
            </p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[var(--color-bg-secondary)] border flex items-center justify-center shrink-0" style={{ borderColor: 'var(--color-border)' }}>
            <span className="text-[10px] font-bold">{user.name[0]}</span>
          </div>
        </div>

        {/* Sample AI Response Structure */}
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-[var(--color-accent-violet)]/20 flex items-center justify-center shrink-0 border border-[var(--color-accent-violet)]/30">
            <BrainCircuit size={14} className="text-[var(--color-accent-violet)]" />
          </div>
          <div className="flex-1 max-w-3xl flex flex-col gap-3">
            <div className="p-4 rounded-[var(--radius-lg)] rounded-tl-none border bg-[var(--color-bg-card)] shadow-lg" style={{ borderColor: 'var(--color-border)' }}>
              
              {/* Answer */}
              <div className="mb-4">
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-violet)] mb-2">Answer</h4>
                <p className="text-sm text-[var(--color-text-primary)] leading-relaxed">
                  For <strong>REQ-101 (Refund API Support)</strong>, you need to build a secure REST endpoint (likely <code>POST /api/v2/refunds</code>) that accepts a <code>transaction_id</code> and <code>amount</code>. It must integrate with the Stripe API using idempotency keys to prevent duplicate refunds during network failures.
                </p>
              </div>

              {/* Reasoning */}
              <div className="mb-4 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">Technical Reasoning</h4>
                <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                  The requirement specifies partial refunds, meaning the <code>amount</code> payload is mandatory and must be validated against the original transaction total. Idempotency is explicitly required in the Technical Notes to satisfy financial security compliance.
                </p>
              </div>

              {/* Related Artifacts Matrix */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t" style={{ borderColor: 'var(--color-border)' }}>
                
                <div className="p-3 rounded border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2 flex items-center gap-1.5"><LinkIcon size={12}/> Related Requirement</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[var(--color-accent-teal)]">REQ-101</span>
                    <span className="text-xs font-medium text-[var(--color-text-secondary)] truncate">Refund API Support</span>
                  </div>
                </div>

                <div className="p-3 rounded border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2 flex items-center gap-1.5"><Database size={12}/> Architecture Doc</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[var(--color-text-secondary)] truncate hover:text-[var(--color-accent-teal)] cursor-pointer">API-Spec-V2 (Stripe Integrations)</span>
                  </div>
                </div>

                <div className="p-3 rounded border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2 flex items-center gap-1.5"><CheckCircle2 size={12}/> Previous Decision</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[var(--color-accent-teal)]">DEC-12</span>
                    <span className="text-xs font-medium text-[var(--color-text-secondary)] truncate">Use Stripe over Braintree</span>
                  </div>
                </div>

                <div className="p-3 rounded border bg-[var(--color-bg-primary)]" style={{ borderColor: 'var(--color-border)' }}>
                  <h5 className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-2 flex items-center gap-1.5"><Code2 size={12}/> Your Task</h5>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[var(--color-accent-teal)]">PAY-204</span>
                    <span className="text-xs font-medium text-[var(--color-text-secondary)] truncate">Implement Refund API</span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Input Area */}
      <div className="p-4 bg-[var(--color-bg-card)] border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="relative max-w-4xl mx-auto">
          <input 
            type="text" 
            placeholder="Ask Copilot about requirements, code, or architecture..." 
            className="w-full bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl py-4 pl-12 pr-16 text-sm focus:outline-none focus:border-[var(--color-accent-violet)] transition-colors text-[var(--color-text-primary)]"
          />
          <BrainCircuit size={20} className="absolute left-4 top-4 text-[var(--color-accent-violet)]" />
          <Button variant="primary" size="sm" className="absolute right-2 top-2 h-9 bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none">
            Send
          </Button>
        </div>
        <p className="text-center text-[10px] text-[var(--color-text-muted)] mt-2">
          EchoAI Copilot connects your tasks to the enterprise intelligence graph.
        </p>
      </div>
    </div>
  );
}
