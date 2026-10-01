import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../../components/dashboard/Sidebar';
import DashboardHeader from '../../../components/dashboard/DashboardHeader';
import { useAppData } from '../../../hooks/useAppData';

export default function ClientDashboardLayout() {
  const { org } = useAppData();

  return (
    <div
      className="min-h-screen flex"
      style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}
    >
      <Sidebar org={org} />

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={org} />

        <main className="flex-1 overflow-y-auto custom-scrollbar relative bg-[var(--color-bg-primary)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
