// ── Command Palette ───────────────────────────────────────────────────────────
import { Command } from 'lucide-react';

export default function CommandPalette() {
  const commands = [
    { cmd: '/explain', desc: 'Deep dive into an object or metric.' },
    { cmd: '/report', desc: 'Generate a formatted document.' },
    { cmd: '/risk', desc: 'Identify risks related to a topic.' },
    { cmd: '/meeting', desc: 'Summarize or query transcripts.' },
    { cmd: '/plan', desc: 'Generate a sprint or delivery plan.' },
    { cmd: '/health', desc: 'Query the project health engine.' },
  ];

  return (
    <div className="p-4 bg-[#111] border border-white/10 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <Command size={16} className="text-[#3b82f6]" />
        <h3 className="text-sm font-bold text-white">Slash Commands</h3>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {commands.map(c => (
          <div key={c.cmd} className="p-2 rounded bg-black/40 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-[#3b82f650]">
            <span className="text-xs font-mono font-bold text-[#3b82f6]">{c.cmd}</span>
            <span className="text-[10px] text-gray-500">{c.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
