import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { LifeBuoy, Plus, MessageSquare, AlertCircle } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ClientSupport() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  tickets  } = data;

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1200px] mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <LifeBuoy size={24} className="text-rose-500" /> Support Center
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mt-1">Raise queries, report issues, and request features directly with the project team.</p>
        </div>
        <Button variant="primary" className="bg-rose-500 hover:bg-rose-600 border-none flex items-center gap-2">
          <Plus size={16} /> Create Support Ticket
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* New Ticket Quick Form */}
        <div className="md:col-span-1 p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-4" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="text-base font-bold text-[var(--color-text-primary)]">Quick Submit</h2>
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Issue Type</label>
            <select className="bg-[var(--color-bg-secondary)] border p-2.5 rounded-lg text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent-teal)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
              <option>Requirement Query</option>
              <option>Bug Report</option>
              <option>Feature Request</option>
              <option>Training Request</option>
              <option>General Question</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Priority</label>
            <div className="flex gap-2">
              <button className="flex-1 p-2 rounded border bg-[var(--color-bg-secondary)] text-xs font-bold text-rose-500" style={{ borderColor: 'var(--color-border)' }}>High</button>
              <button className="flex-1 p-2 rounded border border-[var(--color-accent-teal)] bg-[var(--color-accent-teal)]/10 text-xs font-bold text-[var(--color-accent-teal)]">Medium</button>
              <button className="flex-1 p-2 rounded border bg-[var(--color-bg-secondary)] text-xs font-bold text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>Low</button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-wider">Description</label>
            <textarea className="bg-[var(--color-bg-secondary)] border p-3 rounded-lg text-sm text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent-teal)] transition-colors resize-none h-24" style={{ borderColor: 'var(--color-border)' }} placeholder="Describe your issue..."></textarea>
          </div>

          <Button variant="primary" className="w-full bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black mt-2">
            Submit Ticket
          </Button>
        </div>

        {/* Ticket List */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[var(--color-text-primary)]">Your Tickets</h2>
            <div className="flex gap-2 text-xs font-bold text-[var(--color-text-muted)]">
              <span className="cursor-pointer text-[var(--color-text-primary)]">Open (1)</span>
              <span>•</span>
              <span className="cursor-pointer hover:text-[var(--color-text-primary)]">Resolved (1)</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {tickets.map(ticket => (
              <div key={ticket.id} className="p-4 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col gap-3 group hover:border-[var(--color-accent-teal)] transition-colors" style={{ borderColor: 'var(--color-border)' }}>
                
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)]" style={{ borderColor: 'var(--color-border)' }}>{ticket.id}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]" style={{ borderColor: 'var(--color-border)' }}>{ticket.type}</span>
                  </div>
                  <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${ticket.status === 'Open' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'}`}>
                    {ticket.status}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{ticket.title}</h3>

                <div className="flex items-center justify-between mt-2 pt-3 border-t text-[10px] text-[var(--color-text-muted)] font-medium" style={{ borderColor: 'var(--color-border)' }}>
                  <span className="flex items-center gap-1.5"><AlertCircle size={12} className={ticket.priority === 'High' ? 'text-rose-500' : ''}/> {ticket.priority} Priority</span>
                  <span>Assigned to: <span className="text-[var(--color-text-secondary)]">{ticket.assignedTo}</span></span>
                  <span>{ticket.date}</span>
                </div>
                
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
