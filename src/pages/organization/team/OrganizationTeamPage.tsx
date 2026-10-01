import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Search, Plus, Filter, MoreVertical, Briefcase, Clock, ShieldCheck } from 'lucide-react';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import Button from '../../../components/ui/Button';
import { MOCK_ORG_DATA } from '../mockOrganizationData';
import { cn } from '../../../utils/helpers';

export default function OrganizationTeamPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  
  const teamMembers = MOCK_ORG_DATA.teamMembers.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase())
  );

  const getAvatarInitials = (name: string) => {
    return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase();
  };

  const getRoleColor = (role: string) => {
    if (role.includes('Executive') || role.includes('Owner')) return 'var(--color-error)';
    if (role.includes('Manager')) return 'var(--color-accent-violet)';
    if (role.includes('Developer') || role.includes('Engineer')) return 'var(--color-accent-teal)';
    if (role.includes('Analyst') || role.includes('Designer')) return '#0ea5e9';
    return 'var(--color-text-muted)';
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      <Sidebar org={MOCK_ORG_DATA.organization} />
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        <DashboardHeader org={MOCK_ORG_DATA.organization} />
        
        <main className="flex-1 p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Users size={20} className="text-[var(--color-accent-violet)]" />
                Team Members
              </h1>
              <p className="text-sm mt-1 text-[var(--color-text-muted)]">
                Manage organization access, roles, and project assignments.
              </p>
            </div>
            <Button
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => navigate('/organization/team/invite')}
            >
              Invite Member
            </Button>
          </div>

          {/* Filters & Controls */}
          <div className="p-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)] flex flex-col xl:flex-row items-center gap-4">
            <div className="relative w-full xl:flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
              <input
                type="text"
                placeholder="Search by name, email, or role..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] outline-none focus:border-[var(--color-accent-teal)] transition-colors"
              />
            </div>

            <div className="flex items-center gap-3 w-full xl:w-auto overflow-x-auto pb-2 xl:pb-0 hide-scrollbar">
              <select className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none min-w-[120px]">
                <option>All Departments</option>
                <option>Engineering</option>
                <option>Product</option>
                <option>Design</option>
              </select>
              <select className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none min-w-[120px]">
                <option>All Roles</option>
                <option>Project Manager</option>
                <option>Developer</option>
              </select>
              <select className="px-3 py-2 text-sm rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] outline-none min-w-[120px]">
                <option>Status</option>
                <option>Online</option>
                <option>Offline</option>
                <option>Away</option>
              </select>
              
              <button className="p-2 rounded border border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:bg-[var(--color-bg-card-hover)] transition-colors text-[var(--color-text-muted)]">
                <Filter size={16} />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-card)]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                <tr>
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4">Role & Dept</th>
                  <th className="px-6 py-4">Projects</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Last Login</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {teamMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-[var(--color-bg-card-hover)] transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs" style={{ background: 'var(--color-bg-secondary)', border: `1px solid ${getRoleColor(member.role)}`, color: getRoleColor(member.role) }}>
                          {getAvatarInitials(member.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-[var(--color-text-primary)]">{member.name}</p>
                          <p className="text-xs text-[var(--color-text-muted)]">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded w-fit" style={{ background: `${getRoleColor(member.role)}20`, color: getRoleColor(member.role) }}>
                          {member.role}
                        </span>
                        <span className="text-[11px] text-[var(--color-text-muted)]">{member.department}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-[var(--color-text-secondary)]">
                      <div className="flex items-center gap-1.5 font-mono">
                        <Briefcase size={14} className="text-[var(--color-text-muted)]" />
                        {member.projects}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          member.status === 'Online' ? 'bg-[var(--color-success)]' :
                          member.status === 'Away' ? 'bg-[var(--color-warning)]' :
                          'bg-[var(--color-text-muted)]'
                        )} />
                        <span className="text-xs text-[var(--color-text-secondary)]">{member.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-xs text-[var(--color-text-muted)] font-mono">
                      {member.lastLogin}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="p-1.5 rounded bg-transparent hover:bg-[var(--color-bg-secondary)] border border-transparent hover:border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {teamMembers.length === 0 && (
              <div className="py-12 text-center text-[var(--color-text-muted)]">
                No team members found matching your criteria.
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}
