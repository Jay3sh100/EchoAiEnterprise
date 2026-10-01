import { ArrowDown, Box, Cpu, Workflow, Terminal, Network, SearchCode } from 'lucide-react';

export default function RuntimeVisualizer() {
  const pipeline = [
    { name: 'Feature UI', icon: <Box size={20} />, color: 'text-indigo-400', border: 'border-indigo-500/30', bg: 'bg-indigo-500/10' },
    { name: 'Capability Mapper', icon: <Workflow size={20} />, color: 'text-blue-400', border: 'border-blue-500/30', bg: 'bg-blue-500/10' },
    { name: 'Provider Factory', icon: <Cpu size={20} />, color: 'text-purple-400', border: 'border-purple-500/30', bg: 'bg-purple-500/10' },
    { name: 'Telemetry Engine', icon: <Terminal size={20} />, color: 'text-pink-400', border: 'border-pink-500/30', bg: 'bg-pink-500/10' },
    { name: 'Configured Provider', icon: <Network size={20} />, color: 'text-green-400', border: 'border-green-500/30', bg: 'bg-green-500/10' },
    { name: 'PIE Layer', icon: <SearchCode size={20} />, color: 'text-orange-400', border: 'border-orange-500/30', bg: 'bg-orange-500/10' },
  ];

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-8 flex flex-col items-center justify-center py-16">
      <div className="max-w-md w-full relative">
        {/* Draw a subtle background line connecting them */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/5 -translate-x-1/2 z-0" />
        
        {pipeline.map((step, i) => (
          <div key={i} className="relative z-10 flex flex-col items-center">
            <div className={`w-full max-w-[280px] ${step.bg} border ${step.border} rounded-xl p-4 flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer group shadow-lg shadow-black/50`}>
              <div className={`w-10 h-10 rounded-lg bg-black/40 flex items-center justify-center ${step.color}`}>
                {step.icon}
              </div>
              <span className="font-bold text-sm text-white group-hover:text-white transition-colors">
                {step.name}
              </span>
            </div>
            
            {i < pipeline.length - 1 && (
              <div className="h-10 flex items-center justify-center text-gray-600 animate-pulse">
                <ArrowDown size={20} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
