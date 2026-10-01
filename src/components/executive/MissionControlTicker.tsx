// ── Mission Control Ticker ────────────────────────────────────────────────────
import { useEffect, useState } from 'react';
import { Radio } from 'lucide-react';

interface TickerItem {
  id: string;
  text: string;
  time: string;
}

const MOCK_TICKERS: TickerItem[] = [];

export default function MissionControlTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % MOCK_TICKERS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center bg-black/40 border-y border-white/10 py-1.5 px-4 overflow-hidden">
      <div className="flex items-center gap-2 pr-4 border-r border-white/10 text-red-500 shrink-0">
        <Radio size={12} className="animate-pulse" />
        <span className="text-[10px] font-bold uppercase tracking-widest">Live Feed</span>
      </div>
      <div className="flex-1 overflow-hidden relative h-5 ml-4">
        {MOCK_TICKERS.map((item, i) => (
          <div 
            key={item.id}
            className="absolute top-0 left-0 w-full text-xs text-gray-300 font-mono transition-transform duration-500 ease-in-out flex justify-between pr-4"
            style={{ 
              transform: `translateY(${(i - index) * 100}%)`, 
              opacity: i === index ? 1 : 0 
            }}
          >
            <span>{item.text}</span>
            <span className="text-gray-500">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
