import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { MoreHorizontal, Search, ShieldCheck, ShieldAlert } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function SuperAdminOrgsTableWidget() {
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return <div className="h-96 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] animate-pulse border border-[var(--color-border)]" />;
  }

  const organizations = data?.organizations || [];

  return (
    <div className="bg-[var(--color-bg-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] overflow-hidden flex flex-col">
      <div className="p-5 border-b border-[var(--color-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--color-bg-secondary)]/50">
        <div>
          <h2 className="text-sm font-bold text-[var(--color-text-primary)]">Tenant Organizations</h2>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">Manage billing, access, and configuration for all tenants.</p>
        </div>
        
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input 
            type="text" 
            placeholder="Search organizations..." 
            className="pl-9 pr-4 py-2 w-full sm:w-64 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] focus:outline-none focus:border-[var(--color-accent-blue)]"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)]">
            <tr>
              <th className="px-6 py-4">Organization</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Active Users</th>
              <th className="px-6 py-4">MRR</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {organizations.map((org: any) => (
              <tr key={org.id} className="hover:bg-[var(--color-bg-secondary)]/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[var(--color-bg-primary)] border border-[var(--color-border)] flex items-center justify-center font-bold text-xs text-[var(--color-accent-blue)]">
                      {org.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-bold text-[var(--color-text-primary)]">{org.name}</div>
                      <div className="text-xs text-[var(--color-text-muted)]">Joined {org.joinDate}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 text-xs rounded-full border border-[var(--color-border)] bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
                    {org.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    {org.status === 'Active' ? (
                      <ShieldCheck size={14} className="text-[var(--color-success)]" />
                    ) : (
                      <ShieldAlert size={14} className="text-[var(--color-warning)]" />
                    )}
                    <span className={org.status === 'Active' ? 'text-[var(--color-success)]' : 'text-[var(--color-warning)]'}>
                      {org.status}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-[var(--color-text-primary)] font-medium">
                  {org.users.toLocaleString()}
                </td>
                <td className="px-6 py-4 text-[var(--color-text-primary)] font-medium">
                  {org.mrr}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[var(--color-text-muted)] hover:text-[var(--color-accent-blue)] transition-colors p-1 opacity-0 group-hover:opacity-100">
                    <MoreHorizontal size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 flex justify-center">
        <Button variant="ghost">View All Organizations</Button>
      </div>
    </div>
  );
}
