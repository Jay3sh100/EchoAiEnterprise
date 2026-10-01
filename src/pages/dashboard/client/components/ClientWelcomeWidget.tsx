import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import Button from '../../../../components/ui/Button';

export default function ClientWelcomeWidget() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  user  } = data;

  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 p-8 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-accent-teal)] opacity-5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="relative z-10">
        <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-2">Good Morning, {user.name.split(' ')[0]}</h1>
        <p className="text-[var(--color-text-muted)]">Welcome back to your client portal for <span className="font-semibold text-[var(--color-text-primary)]">{user.company}</span>.</p>
      </div>
      <div className="relative z-10 flex gap-2">
        <Button variant="ghost" className="bg-[var(--color-bg-primary)] border text-[var(--color-text-primary)]" style={{ borderColor: 'var(--color-border)' }}>Project Switcher</Button>
        <Button variant="primary" className="bg-[var(--color-accent-teal)] hover:bg-[var(--color-accent-teal)]/90 border-none text-black">Contact Team</Button>
      </div>
    </div>
  );
}
