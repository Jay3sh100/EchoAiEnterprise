import { Activity, Clock, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function HealthWidgets() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <Activity size={16} className="text-green-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">API Availability</h3>
        </div>
        <p className="text-3xl font-black text-white">99.99%</p>
        <p className="text-[10px] text-green-400 font-bold mt-2">All systems operational</p>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <Clock size={16} className="text-blue-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Avg Sync Latency</h3>
        </div>
        <p className="text-3xl font-black text-white">124ms</p>
        <p className="text-[10px] text-gray-500 font-bold mt-2">P95: 350ms</p>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <ShieldCheck size={16} className="text-purple-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Webhook Success</h3>
        </div>
        <p className="text-3xl font-black text-white">99.2%</p>
        <p className="text-[10px] text-gray-500 font-bold mt-2">Based on last 24h</p>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <AlertTriangle size={16} className="text-yellow-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Rate Limit Hits</h3>
        </div>
        <p className="text-3xl font-black text-white">14</p>
        <p className="text-[10px] text-yellow-400 font-bold mt-2">Requires attention (Jira API)</p>
      </div>
    </div>
  );
}
