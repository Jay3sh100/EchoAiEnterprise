import React from 'react';
import { Search, Bell, Activity, Sun, LogOut } from 'lucide-react';
import { useAuth } from '../../authentication/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function AdminNavbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-[#0a101d]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-40">
      
      {/* Global Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
          <input 
            type="text" 
            placeholder="Search organizations, users, invoices, audit logs..." 
            className="w-full bg-[#1e293b]/50 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="px-2 py-0.5 rounded bg-black/40 border border-white/10 text-[10px] text-[#64748b] font-mono">⌘</kbd>
            <kbd className="px-2 py-0.5 rounded bg-black/40 border border-white/10 text-[10px] text-[#64748b] font-mono">K</kbd>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4 ml-6">
        
        {/* Platform Status */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          All Systems Operational
        </div>

        <div className="h-6 w-px bg-white/10 mx-2"></div>

        <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors relative">
          <Bell size={18} />
          <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#0a101d]"></div>
        </button>
        
        <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors">
          <Activity size={18} />
        </button>
        
        <button className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-[#94a3b8] hover:text-white transition-colors">
          <Sun size={18} />
        </button>

        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">Super Admin</p>
            <p className="text-[10px] text-[#64748b] uppercase tracking-wider">System Root</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-blue-600 border-2 border-[#1e293b] flex items-center justify-center text-white font-bold text-sm">
            SA
          </div>
        </div>

        <button 
          onClick={() => { logout(); navigate('/login'); }}
          className="w-9 h-9 rounded-full hover:bg-red-500/10 flex items-center justify-center text-[#94a3b8] hover:text-red-400 transition-colors ml-2"
          title="Sign Out"
        >
          <LogOut size={18} />
        </button>
      </div>

    </header>
  );
}
