import React from 'react';
import { CreditCard, Download, ExternalLink, Zap, Users } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import { MOCK_ORG_DATA } from './mockOrganizationData';
import { cn } from '../../utils/helpers';

export default function OrganizationBillingPage() {
  const { billing } = MOCK_ORG_DATA;

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1200px] w-full mx-auto animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <CreditCard size={20} className="text-[var(--color-success)]" />
                Billing & Subscription
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Manage your enterprise plan, payment methods, and invoices.
              </p>
            </div>
            <Button variant="secondary" icon={<ExternalLink size={14} />}>Stripe Portal</Button>
          </div>

          {/* Current Plan Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="md:col-span-2 p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-sm font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mb-1">Current Plan</h2>
                    <div className="text-2xl font-bold text-[var(--color-text-primary)]">{billing.currentPlan}</div>
                  </div>
                  <span className="px-3 py-1 bg-[var(--color-success)]/10 text-[var(--color-success)] rounded-full text-xs font-bold">Active</span>
                </div>
                
                <p className="text-sm text-[var(--color-text-muted)] max-w-md">
                  You are currently on the Enterprise annual billing cycle. Next charge will occur automatically on {billing.renewalDate}.
                </p>
              </div>
              
              <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex gap-4">
                <Button variant="primary">Upgrade Plan</Button>
                <Button variant="ghost">Cancel Subscription</Button>
              </div>
            </div>

            {/* Usage Stats */}
            <div className="flex flex-col gap-4">
              <div className="p-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)]">
                <div className="flex justify-between items-center mb-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                  <span>Seats Used</span>
                  <Users size={16} />
                </div>
                <div className="flex items-end gap-2 mb-2">
                  <span className="text-2xl font-bold font-mono">{billing.users}</span>
                  <span className="text-sm text-[var(--color-text-muted)] mb-1">/ {billing.maxUsers}</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                  <div className="h-full bg-[var(--color-accent-teal)] rounded-full" style={{ width: `${(billing.users / billing.maxUsers) * 100}%` }} />
                </div>
              </div>

              <div className="p-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)]">
                <div className="flex justify-between items-center mb-4 text-sm font-semibold text-[var(--color-text-secondary)]">
                  <span>AI Tokens MTD</span>
                  <Zap size={16} />
                </div>
                <div className="text-2xl font-bold font-mono mb-2">{(billing.aiTokensUsed / 1000000).toFixed(1)}M</div>
                <p className="text-xs text-[var(--color-text-muted)]">Pay-as-you-go billing active</p>
              </div>
            </div>
            
          </div>

          {/* Invoices Table */}
          <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden">
            <div className="p-6 border-b border-[var(--color-border)]">
              <h3 className="text-lg font-bold">Billing History</h3>
            </div>
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--color-bg-secondary)] text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold border-b border-[var(--color-border)]">
                <tr>
                  <th className="px-6 py-4">Invoice ID</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {billing.invoices.map(inv => (
                  <tr key={inv.id} className="hover:bg-[var(--color-bg-card-hover)] transition-colors">
                    <td className="px-6 py-4 font-mono font-medium text-[var(--color-text-primary)]">{inv.id.toUpperCase()}</td>
                    <td className="px-6 py-4 text-[var(--color-text-muted)]">{inv.date}</td>
                    <td className="px-6 py-4 font-mono">${inv.amount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-1 rounded text-xs font-semibold",
                        inv.status === 'Paid' ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]' : 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
                      )}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 rounded hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] hover:text-[#0ea5e9] transition-colors inline-flex">
                        <Download size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </main>
      </div>
    </div>
  );
}
