import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Globe, Plus, Building2, Zap, BrainCircuit } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function SuperAdminWelcomeWidget() {
  const navigate = useNavigate();
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return <div className="h-48 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] animate-pulse border border-[var(--color-border)]" />;
  }

  const { user } = data;

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-secondary)] border border-[var(--color-border)] p-8">
      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[var(--color-accent-blue)]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[var(--color-accent-violet)]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-accent-blue)]/10 text-[var(--color-accent-blue)] text-xs font-bold border border-[var(--color-accent-blue)]/20 mb-4">
            <Globe size={14} /> Global Root Access
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)]">
            EchoAI Platform Operations
          </h1>
          <p className="text-[var(--color-text-muted)] mt-2 max-w-xl text-sm leading-relaxed">
            Welcome back, {user?.name}. You have root control over {data.platformStats?.activeOrganizations} active tenants. Monitor global health, manage central AI provider credentials, and configure dynamic capabilities.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="secondary" icon={<BrainCircuit size={16} />} onClick={() => navigate('/admin/ai-platform')}>
            AI Provider Management
          </Button>
          <Button variant="primary" icon={<Building2 size={16} />}>
            Add Tenant
          </Button>
        </div>
      </div>
    </div>
  );
}
