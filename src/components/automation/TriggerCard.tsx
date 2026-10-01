import { Activity } from 'lucide-react';

interface TriggerCardProps {
  name: string;
  category: string;
}

export default function TriggerCard({ name, category }: TriggerCardProps) {
  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-4 flex items-center justify-between hover:border-purple-500/50 transition-colors cursor-pointer group">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Activity size={18} className="text-purple-400" />
        </div>
        <div>
          <h3 className="font-bold text-sm text-white mb-0.5">{name}</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">{category}</p>
        </div>
      </div>
      <button className="px-3 py-1.5 rounded-full bg-white/5 text-[10px] font-bold text-gray-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
        Use Trigger
      </button>
    </div>
  );
}
