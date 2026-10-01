import React from 'react';
import { LayoutGrid, Plus, MoreVertical, Users, FolderKanban } from 'lucide-react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import Button from '../../components/ui/Button';
import { MOCK_ORG_DATA } from './mockOrganizationData';

export default function OrganizationWorkspacesPage() {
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
                <LayoutGrid size={20} className="text-[#0ea5e9]" />
                Workspaces
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Manage departmental workspaces and their configurations.
              </p>
            </div>
            <Button variant="primary" icon={<Plus size={16} />}>Create Workspace</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {MOCK_ORG_DATA.workspaces.map(ws => (
              <div key={ws.id} className="p-6 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col gap-4 group hover:border-[var(--color-accent-teal)] transition-colors cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#0ea5e9] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex justify-between items-start">
                  <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] flex items-center justify-center">
                    <LayoutGrid size={18} className="text-[#0ea5e9]" />
                  </div>
                  <button className="p-1 rounded hover:bg-[var(--color-bg-secondary)] text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical size={16} />
                  </button>
                </div>
                
                <div>
                  <h3 className="text-base font-bold group-hover:text-[#0ea5e9] transition-colors">{ws.name}</h3>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">Lead by {ws.owner}</p>
                </div>
                
                <div className="flex items-center gap-4 mt-2 text-xs font-mono text-[var(--color-text-secondary)]">
                  <div className="flex items-center gap-1.5 bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                    <Users size={12} /> {ws.members}
                  </div>
                  <div className="flex items-center gap-1.5 bg-[var(--color-bg-secondary)] px-2 py-1 rounded">
                    <FolderKanban size={12} /> {ws.projects}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
