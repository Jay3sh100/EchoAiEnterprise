import { ArrowRight, Link as LinkIcon, AlertTriangle } from 'lucide-react';

export default function MappingCanvas() {
  const mappings = [
    { external: 'Jira Issue (Story)', internal: 'EchoAI Requirement', status: 'Mapped', warning: null },
    { external: 'GitHub Pull Request', internal: 'EchoAI Decision', status: 'Mapped', warning: null },
    { external: 'Slack Thread (Channel)', internal: 'EchoAI Meeting', status: 'Mapped', warning: 'Missing timezone field' },
    { external: 'Confluence Page', internal: 'EchoAI Document', status: 'Pending', warning: null },
  ];

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-8">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-bold text-white text-lg">Visual Data Mapper</h3>
        <button className="px-4 py-2 bg-[#3b82f6] hover:bg-[#2563eb] rounded-lg text-xs font-bold text-white transition-colors">
          Add New Map
        </button>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-6 items-center px-4 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
          <div>External Source</div>
          <div className="w-12 text-center">Map</div>
          <div>PIE Destination</div>
        </div>

        {mappings.map((map, i) => (
          <div key={i} className="grid grid-cols-[1fr_auto_1fr] gap-6 items-center">
            {/* Source */}
            <div className="bg-black/40 border border-white/10 rounded-lg p-4 flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#3b82f6]/10 flex items-center justify-center border border-[#3b82f6]/30">
                <LinkIcon size={14} className="text-[#3b82f6]" />
              </div>
              <span className="font-bold text-sm text-gray-300">{map.external}</span>
            </div>
            
            {/* Connector */}
            <div className="flex flex-col items-center justify-center gap-1">
              <ArrowRight size={20} className={map.status === 'Mapped' ? 'text-green-500' : 'text-gray-600'} />
              <span className={`text-[9px] font-bold uppercase tracking-widest ${map.status === 'Mapped' ? 'text-green-500' : 'text-gray-500'}`}>
                {map.status}
              </span>
            </div>

            {/* Destination */}
            <div className={`bg-black/40 border rounded-lg p-4 flex items-center justify-between ${map.warning ? 'border-orange-500/30' : 'border-white/10'}`}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-purple-500/10 flex items-center justify-center border border-purple-500/30">
                  <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
                </div>
                <span className="font-bold text-sm text-white">{map.internal}</span>
              </div>
              
              {map.warning && (
                <div className="flex items-center gap-1.5 text-orange-400 text-xs font-medium" title={map.warning}>
                  <AlertTriangle size={14} />
                  Warning
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
