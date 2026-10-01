import { Key, Shield, Plus, Copy, RefreshCw } from 'lucide-react';

export default function ApiDashboard() {
  const keys = [
    { name: 'Production Sync Worker', prefix: 'pk_prod_...', created: '2026-01-15', lastUsed: '2 mins ago', status: 'Active' },
    { name: 'Developer Sandbox', prefix: 'pk_test_...', created: '2026-05-10', lastUsed: '14 days ago', status: 'Active' },
    { name: 'Legacy Migration Tool', prefix: 'pk_prod_...', created: '2025-11-01', lastUsed: 'Never', status: 'Revoked' },
  ];

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl overflow-hidden">
      <div className="p-6 border-b border-white/10 flex justify-between items-center">
        <div>
          <h3 className="font-bold text-white flex items-center gap-2">
            <Key size={18} className="text-yellow-400" /> API Keys
          </h3>
          <p className="text-xs text-gray-400 mt-1">Manage secret keys for programmatic access to the EchoAI API.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg text-xs font-bold text-white transition-colors">
          <Plus size={14} /> Generate New Key
        </button>
      </div>

      <div className="p-0">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/20 text-xs text-gray-500 font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-bold">Name</th>
              <th className="px-6 py-4 font-bold">Secret Key</th>
              <th className="px-6 py-4 font-bold">Created</th>
              <th className="px-6 py-4 font-bold">Last Used</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {keys.map((key, i) => (
              <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-6 py-4 font-bold text-gray-300">{key.name}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <code className="text-xs font-mono text-gray-400">{key.prefix}</code>
                    <button className="text-gray-500 hover:text-white" title="Copy Key"><Copy size={12} /></button>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-gray-500">{key.created}</td>
                <td className="px-6 py-4 text-xs text-gray-500">{key.lastUsed}</td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${key.status === 'Active' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    {key.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex justify-end gap-2">
                  <button className="p-1.5 bg-white/5 hover:bg-white/10 rounded text-gray-400" title="Rotate Key"><RefreshCw size={14} /></button>
                  <button className="p-1.5 bg-white/5 hover:bg-red-500/20 rounded text-red-400" title="Revoke"><Shield size={14} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
