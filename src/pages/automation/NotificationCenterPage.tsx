import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import AutomationNav from '../../components/automation/AutomationNav';
import NotificationBuilder from '../../components/automation/NotificationBuilder';
import { getNotificationTemplates } from '../../api/automation';
import type { NotificationTemplate } from '../../types/automation';
import { Bell, Plus } from 'lucide-react';

export default function NotificationCenterPage() {
  const { org: MOCK_ORG } = useAppData();

  const [templates, setTemplates] = useState<NotificationTemplate[]>([]);

  useEffect(() => {
    getNotificationTemplates().then(setTemplates);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <AutomationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-black flex items-center gap-2">
                  <Bell size={24} className="text-yellow-500" /> Notification Center
                </h1>
                <p className="text-sm text-gray-400 mt-2">Configure multi-channel alerts and routing rules.</p>
              </div>
              <button className="flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                <Plus size={16} /> New Template
              </button>
            </div>

            <NotificationBuilder templates={templates} />
          </div>
        </div>
      </div>
    </div>
  );
}
