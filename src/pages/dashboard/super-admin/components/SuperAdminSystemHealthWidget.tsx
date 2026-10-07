import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { Activity, Server, Database, BrainCircuit, Globe2, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function SuperAdminSystemHealthWidget() {
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return <div className="h-64 rounded-[var(--radius-lg)] bg-[var(--color-bg-card)] animate-pulse border border-[var(--color-border)]" />;
  }

  const systemHealth = data?.systemHealth || { overall: 'Operational', uptime: '100%', services: [] };
  const recentAlerts = data?.recentAlerts || [];

  const getIcon = (name: string) => {
    if (name.includes('API') || name.includes('WebSocket')) return <Globe2 size={14} />;
    if (name.includes('Database')) return <Database size={14} />;
    if (name.includes('Gateway')) return <BrainCircuit size={14} />;
    return <Server size={14} />;
  };

  return (
    <div className="bg-[var(--color-bg-card)] rounded-[var(--radius-lg)] border border-[var(--color-border)] flex flex-col overflow-hidden">
      <div className="p-5 border-b border-[var(--color-border)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity size={16} className="text-[var(--color-text-primary)]" />
          <h2 className="text-sm font-bold text-[var(--color-text-primary)]">System Health</h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-success)] bg-[var(--color-success)]/10 px-2 py-1 rounded">
          <div className="w-2 h-2 rounded-full bg-[var(--color-success)] animate-pulse" />
          {systemHealth.uptime} Uptime
        </div>
      </div>

      <div className="p-5 flex flex-col gap-4">
        {/* Services List */}
        <div className="flex flex-col gap-3">
          {systemHealth.services.map((service: any, idx: number) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 rounded ${
                  service.status === 'Operational' 
                    ? 'bg-[var(--color-success)]/10 text-[var(--color-success)]' 
                    : 'bg-[var(--color-warning)]/10 text-[var(--color-warning)]'
                }`}>
                  {getIcon(service.name)}
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--color-text-primary)]">{service.name}</div>
                  <div className={`text-[10px] ${
                    service.status === 'Operational' ? 'text-[var(--color-success)]' : 'text-[var(--color-warning)]'
                  }`}>
                    {service.status}
                  </div>
                </div>
              </div>
              <div className="text-xs font-mono text-[var(--color-text-muted)]">
                {service.latency}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      <div className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 p-5">
        <h3 className="text-xs font-bold text-[var(--color-text-secondary)] uppercase tracking-wider mb-3">Recent System Alerts</h3>
        <div className="flex flex-col gap-3">
          {recentAlerts.map((alert: any) => (
            <div key={alert.id} className="flex gap-3">
              <div className="mt-0.5">
                {alert.type === 'warning' && <AlertTriangle size={14} className="text-[var(--color-warning)]" />}
                {alert.type === 'success' && <CheckCircle2 size={14} className="text-[var(--color-success)]" />}
                {alert.type === 'info' && <Globe2 size={14} className="text-[var(--color-accent-blue)]" />}
              </div>
              <div>
                <p className="text-xs text-[var(--color-text-primary)]">{alert.message}</p>
                <p className="text-[10px] text-[var(--color-text-muted)] mt-1">{alert.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
