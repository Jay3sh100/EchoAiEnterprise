import { BarChart3, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

export default function AnalyticsDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <BarChart3 size={16} className="text-blue-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Total Executions</h3>
        </div>
        <p className="text-3xl font-black text-white">124.5k</p>
        <p className="text-[10px] text-green-400 font-bold mt-2">↑ 12% from last week</p>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <TrendingUp size={16} className="text-green-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Success Rate</h3>
        </div>
        <p className="text-3xl font-black text-white">99.2%</p>
        <p className="text-[10px] text-gray-500 font-bold mt-2">Across 14 workflows</p>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <Clock size={16} className="text-purple-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Time Saved</h3>
        </div>
        <p className="text-3xl font-black text-white">3,240 hrs</p>
        <p className="text-[10px] text-gray-500 font-bold mt-2">Estimated by PIE</p>
      </div>

      <div className="bg-[#111] border border-white/10 rounded-xl p-5">
        <div className="flex items-center gap-2 text-gray-400 mb-2">
          <AlertTriangle size={16} className="text-red-400" />
          <h3 className="text-xs font-bold uppercase tracking-wider">Failures</h3>
        </div>
        <p className="text-3xl font-black text-white">142</p>
        <p className="text-[10px] text-red-400 font-bold mt-2">2 workflows require attention</p>
      </div>
    </div>
  );
}
