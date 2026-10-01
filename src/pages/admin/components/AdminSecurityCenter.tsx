import React from 'react';
import { ShieldAlert, Shield, AlertTriangle } from 'lucide-react';

interface SecurityEvent {
  event: string;
  org: string;
  time: string;
  severity: string;
}

interface AdminSecurityCenterProps {
  data: {
    failedLogins: number;
    blockedUsers: number;
    apiAbuse: number;
    rateLimits: number;
    recentEvents: SecurityEvent[];
  }
}

export default function AdminSecurityCenter({ data }: AdminSecurityCenterProps) {
  return (
    <div className="bg-[#0a101d] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <ShieldAlert size={20} className="text-red-400" />
          <h2 className="text-xl font-bold text-white tracking-tight">Security & Audit</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
          <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Failed Logins</span>
          <span className="text-xl font-black text-amber-400">{data.failedLogins}</span>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
          <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Blocked IPs</span>
          <span className="text-xl font-black text-red-400">{data.blockedUsers}</span>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
          <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">API Abuse</span>
          <span className="text-xl font-black text-red-400">{data.apiAbuse}</span>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
          <span className="text-[10px] text-[#64748b] font-bold uppercase tracking-wider mb-1">Rate Limits Hit</span>
          <span className="text-xl font-black text-blue-400">{data.rateLimits}</span>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        <h3 className="text-sm font-bold text-[#64748b] mb-2 uppercase tracking-wider">Recent Events</h3>
        {data.recentEvents.map((ev, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className={`mt-0.5 ${
              ev.severity === 'High' ? 'text-red-400' :
              ev.severity === 'Medium' ? 'text-amber-400' : 'text-blue-400'
            }`}>
              {ev.severity === 'High' ? <ShieldAlert size={14} /> : 
               ev.severity === 'Medium' ? <AlertTriangle size={14} /> : 
               <Shield size={14} />}
            </div>
            <div>
              <p className="text-sm font-bold text-white leading-tight">{ev.event}</p>
              <p className="text-xs text-[#94a3b8] mt-0.5">{ev.org} • {ev.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
