import React, { useState } from 'react';
import { Network, Search, CheckCircle2, XCircle, Link2, MoreVertical } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { MOCK_ORG_DATA } from './mockOrganizationData';
import { cn } from '../../utils/helpers';

export default function OrganizationIntegrationsPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const integrations = MOCK_ORG_DATA.integrations.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' ? true : i.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto animate-fadeIn">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Network size={20} className="text-[#0ea5e9]" />
                Integration Hub
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Connect EchoAI with your existing tools and platforms.
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)]">
            <div className="relative w-full sm:max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder="Search integrations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent-teal)]"
              />
            </div>
            <div className="flex gap-2 w-full sm:w-auto overflow-x-auto hide-scrollbar">
              {['All', 'Connected', 'Disconnected'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-4 py-2 text-xs font-semibold rounded-[var(--radius-md)] transition-colors whitespace-nowrap",
                    filter === f ? "bg-[#0ea5e9] text-white" : "bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {integrations.map(integration => (
              <div key={integration.id} className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-5 hover:border-[var(--color-border-hover)] transition-colors">
                
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border)] flex items-center justify-center shadow-sm">
                      <Link2 size={24} className={integration.status === 'Connected' ? 'text-[#0ea5e9]' : 'text-[var(--color-text-muted)]'} />
                    </div>
                    <div>
                      <h3 className="font-bold text-[var(--color-text-primary)]">{integration.name}</h3>
                      <p className="text-xs text-[var(--color-text-muted)]">{integration.type}</p>
                    </div>
                  </div>
                  <button className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]">
                    <MoreVertical size={16} />
                  </button>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-4">
                  <div className="flex items-center gap-2">
                    {integration.status === 'Connected' ? (
                      <CheckCircle2 size={14} className="text-[var(--color-success)]" />
                    ) : (
                      <XCircle size={14} className="text-[var(--color-text-muted)]" />
                    )}
                    <span className={cn(
                      "text-xs font-semibold",
                      integration.status === 'Connected' ? "text-[var(--color-success)]" : "text-[var(--color-text-muted)]"
                    )}>
                      {integration.status}
                    </span>
                  </div>
                  
                  {integration.status === 'Connected' ? (
                    <button className="text-xs font-semibold text-[var(--color-error)] hover:underline">Disconnect</button>
                  ) : (
                    <button className="text-xs font-semibold text-[#0ea5e9] hover:underline">Connect</button>
                  )}
                </div>
                
                {integration.status === 'Connected' && (
                  <p className="text-[10px] text-[var(--color-text-muted)] mt-[-10px]">Last synced: {integration.lastSync}</p>
                )}
              </div>
            ))}
            
            {integrations.length === 0 && (
              <div className="col-span-full py-12 text-center text-[var(--color-text-muted)]">
                No integrations found.
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
