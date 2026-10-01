import { useEffect, useState } from 'react';
import Sidebar from '../../components/dashboard/Sidebar';
import DashboardHeader from '../../components/dashboard/DashboardHeader';
import { useAppData } from '../../hooks/useAppData';
import IntegrationNav from '../../components/integration/IntegrationNav';
import WebhookBuilder from '../../components/integration/WebhookBuilder';
import { getWebhooks } from '../../api/integration';
import type { Webhook } from '../../types/integration';
import { Webhook as WebhookIcon } from 'lucide-react';

export default function WebhookCenterPage() {
  const { org: MOCK_ORG } = useAppData();

  const [webhooks, setWebhooks] = useState<Webhook[]>([]);

  useEffect(() => {
    getWebhooks().then(setWebhooks);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#0a0a0a] text-white">
      <Sidebar org={MOCK_ORG} />
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <DashboardHeader org={MOCK_ORG} />
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <IntegrationNav />
          
          <div className="p-6 max-w-[1200px] mx-auto w-full">
            <div className="mb-8">
              <h1 className="text-2xl font-black flex items-center gap-2">
                <WebhookIcon size={24} className="text-purple-500" /> Webhook Center
              </h1>
              <p className="text-sm text-gray-400 mt-2">Manage incoming and outgoing HTTP callbacks and secrets.</p>
            </div>

            <WebhookBuilder webhooks={webhooks} />
          </div>
        </div>
      </div>
    </div>
  );
}
