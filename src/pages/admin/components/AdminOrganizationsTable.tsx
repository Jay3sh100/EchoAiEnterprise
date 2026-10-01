import React from 'react';
import { Building2, MoreHorizontal, ShieldAlert, ArrowRight } from 'lucide-react';

interface Org {
  id: string;
  logo: string;
  name: string;
  owner: string;
  plan: string;
  projects: number;
  users: number;
  aiUsage: string;
  storage: string;
  status: string;
  created: string;
  renewal: string;
  health: string;
}

interface AdminOrganizationsTableProps {
  data: Org[];
}

export default function AdminOrganizationsTable({ data }: AdminOrganizationsTableProps) {
  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl overflow-hidden flex flex-col">
      <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Building2 size={20} className="text-blue-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Organization Overview</h2>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search organizations..." 
            className="flex-1 sm:w-64 bg-[#1e293b]/50 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-blue-500 transition-colors"
          />
          <button className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium text-white transition-colors">
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#0f172a]/50 text-[#64748b] font-medium uppercase tracking-wider text-xs">
            <tr>
              <th className="px-6 py-4 rounded-tl-lg">Organization</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Users</th>
              <th className="px-6 py-4">Storage</th>
              <th className="px-6 py-4">Health</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-[#94a3b8]">
            {data.map((org) => (
              <tr key={org.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shrink-0">
                      {org.logo}
                    </div>
                    <div>
                      <div className="font-bold text-white group-hover:text-blue-400 transition-colors cursor-pointer">{org.name}</div>
                      <div className="text-xs text-[#64748b] mt-0.5">{org.owner}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                    org.plan === 'Enterprise' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' :
                    org.plan === 'Growth' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    'bg-blue-500/10 text-blue-400 border-blue-500/20'
                  }`}>
                    {org.plan}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium">{org.users}</td>
                <td className="px-6 py-4 font-medium">{org.storage}</td>
                <td className="px-6 py-4">
                  <span className={`font-medium ${
                    org.health === 'Excellent' ? 'text-emerald-400' :
                    org.health === 'Healthy' ? 'text-blue-400' :
                    'text-red-400'
                  }`}>
                    {org.health}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${org.status === 'Active' ? 'bg-emerald-400' : 'bg-red-400'}`}></div>
                    <span>{org.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="w-8 h-8 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100" title="Suspend Organization">
                      <ShieldAlert size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-white/5 text-white hover:bg-white/20 flex items-center justify-center transition-colors">
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-white/5 text-center">
        <button className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
          View All Organizations
        </button>
      </div>
    </div>
  );
}
