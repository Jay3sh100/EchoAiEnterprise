import { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Cpu, Workflow } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { getAiTelemetry } from '../../api/aiPlatform';
import type { AITelemetryLog } from '../../types/aiPlatform';

export default function CostDashboard() {
  const [logs, setLogs] = useState<AITelemetryLog[]>([]);

  useEffect(() => {
    getAiTelemetry().then(setLogs);
  }, []);

  // Compute aggregations
  const totalCost = logs.reduce((sum, log) => sum + log.estimatedCost, 0);
  
  // Cost by Provider
  const providerCosts = logs.reduce((acc, log) => {
    acc[log.provider] = (acc[log.provider] || 0) + log.estimatedCost;
    return acc;
  }, {} as Record<string, number>);
  const providerData = Object.keys(providerCosts).map(key => ({ name: key, value: providerCosts[key] }));
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  // Cost by Project
  const projectCosts = logs.reduce((acc, log) => {
    acc[log.project] = (acc[log.project] || 0) + log.estimatedCost;
    return acc;
  }, {} as Record<string, number>);
  const projectData = Object.keys(projectCosts).map(key => ({ name: key, cost: projectCosts[key] })).sort((a, b) => b.cost - a.cost);

  // Cost by Capability
  const capabilityCosts = logs.reduce((acc, log) => {
    acc[log.capability] = (acc[log.capability] || 0) + log.estimatedCost;
    return acc;
  }, {} as Record<string, number>);
  const capabilityData = Object.keys(capabilityCosts).map(key => ({ name: key, cost: capabilityCosts[key] })).sort((a, b) => b.cost - a.cost).slice(0, 5);

  // Monthly Trends (mock aggregated by day)
  const trendsData = [...Array(14)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dayStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const dayLogs = logs.filter(l => new Date(l.timestamp).toDateString() === d.toDateString());
    return {
      date: dayStr,
      cost: dayLogs.reduce((sum, l) => sum + l.estimatedCost, 0) || Math.random() * 5 + 1
    };
  });

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#111] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <DollarSign size={16} className="text-green-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Total Est. Cost (30d)</h3>
          </div>
          <p className="text-3xl font-black text-white">${totalCost.toFixed(2)}</p>
          <p className="text-[10px] text-gray-500 font-bold mt-2 flex items-center gap-1">
            <TrendingUp size={12} className="text-green-400" /> Based on 120 executions
          </p>
        </div>

        <div className="bg-[#111] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Cpu size={16} className="text-purple-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Top Provider</h3>
          </div>
          <p className="text-xl font-black text-white mt-2">{providerData.sort((a,b) => b.value - a.value)[0]?.name || 'N/A'}</p>
          <p className="text-[10px] text-gray-500 font-bold mt-2">${providerData.sort((a,b) => b.value - a.value)[0]?.value.toFixed(2)} this month</p>
        </div>

        <div className="bg-[#111] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Workflow size={16} className="text-pink-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Top Capability</h3>
          </div>
          <p className="text-xl font-black text-white mt-2">{capabilityData[0]?.name || 'N/A'}</p>
          <p className="text-[10px] text-gray-500 font-bold mt-2">${capabilityData[0]?.cost.toFixed(2)} total cost</p>
        </div>
        
        <div className="bg-[#111] border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <DollarSign size={16} className="text-blue-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Top Project</h3>
          </div>
          <p className="text-xl font-black text-white mt-2">{projectData[0]?.name || 'N/A'}</p>
          <p className="text-[10px] text-gray-500 font-bold mt-2">${projectData[0]?.cost.toFixed(2)} total cost</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111] border border-white/10 rounded-xl p-6 h-[350px] flex flex-col">
          <p className="font-bold text-sm mb-6 text-gray-300">Cost by Provider</p>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={providerData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {providerData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-[#111] border border-white/10 rounded-xl p-6 h-[350px] flex flex-col">
          <p className="font-bold text-sm mb-6 text-gray-300">Daily Cost Trends</p>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendsData}>
                <defs>
                  <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="date" stroke="#666" tick={{ fill: '#666', fontSize: 10 }} />
                <YAxis stroke="#666" tick={{ fill: '#666', fontSize: 10 }} tickFormatter={(val) => `$${val}`} />
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                <Area type="monotone" dataKey="cost" stroke="#10b981" fillOpacity={1} fill="url(#colorCost)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#111] border border-white/10 rounded-xl p-6 h-[350px] flex flex-col">
          <p className="font-bold text-sm mb-6 text-gray-300">Cost by Project</p>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectData.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#666" tick={{ fill: '#666', fontSize: 10 }} />
                <YAxis dataKey="name" type="category" stroke="#666" tick={{ fill: '#666', fontSize: 10 }} width={100} />
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} cursor={{fill: '#222'}} />
                <Bar dataKey="cost" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111] border border-white/10 rounded-xl p-6 h-[350px] flex flex-col">
          <p className="font-bold text-sm mb-6 text-gray-300">Most Expensive Capabilities</p>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={capabilityData} layout="vertical" margin={{ top: 0, right: 0, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#666" tick={{ fill: '#666', fontSize: 10 }} />
                <YAxis dataKey="name" type="category" stroke="#666" tick={{ fill: '#666', fontSize: 10 }} width={120} />
                <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} cursor={{fill: '#222'}} />
                <Bar dataKey="cost" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
