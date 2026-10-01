import React from 'react';
import { useDashboardData } from '../../../../context/DashboardDataContext';
import { TrendingUp, BarChart2, Activity, BrainCircuit, Users, Target, Search } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function ExecutiveForecast() {
  const { data, loading } = useDashboardData();
  if (loading || !data) return <div className="p-8 flex justify-center w-full h-full items-center min-h-[100px]"><div className="w-6 h-6 border-2 border-[var(--color-accent-teal)] rounded-full border-t-transparent animate-spin"></div></div>;
  const {  radar, forecasts  } = data;

  // Extremely basic CSS-based layout to simulate a radar chart layout (octagon placement)
  const getRadarStyle = (index: number, total: number) => {
    const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
    const radius = 120;
    return {
      left: `calc(50% + ${Math.cos(angle) * radius}px)`,
      top: `calc(50% + ${Math.sin(angle) * radius}px)`,
      transform: 'translate(-50%, -50%)'
    };
  };

  return (
    <div className="p-6 flex flex-col gap-8 animate-fadeIn max-w-[1400px] mx-auto w-full">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Forecast Center */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <BrainCircuit size={18} className="text-[var(--color-accent-violet)]" /> AI Forecast Center
          </h2>

          <div className="flex flex-col gap-4">
            {forecasts.map(forecast => (
              <div key={forecast.id} className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] relative overflow-hidden" style={{ borderColor: 'var(--color-accent-violet)/30' }}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-accent-violet)] opacity-10 rounded-full blur-2xl pointer-events-none"></div>
                
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent-violet)]">{forecast.type} Prediction</span>
                    <h3 className="text-base font-bold text-[var(--color-text-primary)]">{forecast.title}</h3>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded border border-[var(--color-accent-violet)] bg-[var(--color-accent-violet)]/10 text-[var(--color-accent-violet)]">
                    {forecast.confidence}% Confidence
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 relative z-10">
                  <div className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Evidence</span>
                    <span className="text-xs font-medium text-[var(--color-text-primary)]">{forecast.evidence}</span>
                  </div>
                  <div className="p-3 rounded-[var(--radius-md)] border bg-[var(--color-bg-secondary)]" style={{ borderColor: 'var(--color-border)' }}>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Expected Outcome</span>
                    <span className="text-xs font-bold text-rose-500">{forecast.expected}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t relative z-10" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] mb-1">Recommended Prevention</span>
                    <span className="text-xs font-semibold text-[var(--color-text-primary)]">{forecast.action}</span>
                  </div>
                  <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none text-xs h-8">
                    Execute Prevention
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Org Health Radar */}
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            <Target size={18} className="text-[var(--color-accent-teal)]" /> Organization Health Radar
          </h2>

          <div className="p-6 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col items-center justify-center h-full relative overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
            
            {/* Visual simulated radar chart wrapper */}
            <div className="relative w-[340px] h-[340px] flex items-center justify-center">
              {/* Background rings */}
              <div className="absolute w-[240px] h-[240px] rounded-full border border-[var(--color-border)] opacity-50"></div>
              <div className="absolute w-[160px] h-[160px] rounded-full border border-[var(--color-border)] opacity-50"></div>
              <div className="absolute w-[80px] h-[80px] rounded-full border border-[var(--color-border)] opacity-50"></div>
              
              <div className="absolute w-2 h-2 rounded-full bg-[var(--color-accent-teal)]"></div>
              
              {/* Metrics */}
              {radar.map((r, i) => (
                <div key={i} className="absolute flex flex-col items-center group cursor-help" style={getRadarStyle(i, radar.length)}>
                  <div className="w-1.5 h-1.5 rounded-full mb-1 transition-transform group-hover:scale-150" style={{ backgroundColor: r.value >= 85 ? 'var(--color-accent-teal)' : r.value >= 75 ? '#f59e0b' : '#f43f5e' }}></div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--color-text-muted)] whitespace-nowrap group-hover:text-[var(--color-text-primary)] transition-colors text-center">
                    {r.metric}<br/>
                    <span className="text-[10px] text-[var(--color-text-primary)]">{r.value}%</span>
                  </span>
                </div>
              ))}

              {/* Fake Polygon */}
              <svg className="absolute w-[240px] h-[240px]" viewBox="0 0 240 240">
                <polygon points="120,20 200,60 220,150 160,220 80,220 20,150 40,60" fill="var(--color-accent-teal)" fillOpacity="0.1" stroke="var(--color-accent-teal)" strokeWidth="1.5" />
              </svg>
            </div>
            
            <p className="text-center text-[10px] text-[var(--color-text-muted)] mt-6 max-w-sm">
              Hover over axes for detailed breakdown. Metrics are continuously updated by PIE based on real-time project telemetry.
            </p>
          </div>
        </div>

      </div>

      {/* Analytics Trend Charts (Mock UI) */}
      <div>
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2 mb-4">
          <BarChart2 size={18} className="text-[var(--color-accent-teal)]" /> Executive Analytics
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Portfolio Health Trend', change: '+4.5% QoQ', data: [40, 45, 60, 50, 75, 80, 85] },
            { title: 'Decision Velocity (Days)', change: '-12% QoQ', data: [12, 11, 14, 9, 8, 7, 5], invert: true },
            { title: 'Knowledge Growth', change: '+24% QoQ', data: [20, 30, 35, 50, 65, 80, 100] }
          ].map((chart, i) => (
            <div key={i} className="p-5 rounded-[var(--radius-lg)] border bg-[var(--color-bg-card)] flex flex-col h-48" style={{ borderColor: 'var(--color-border)' }}>
              <div className="flex justify-between items-start mb-auto">
                <h3 className="text-sm font-bold text-[var(--color-text-primary)]">{chart.title}</h3>
                <span className={`text-[10px] font-bold ${chart.invert ? 'text-emerald-500' : 'text-emerald-500'}`}>{chart.change}</span>
              </div>
              <div className="flex items-end gap-1 h-20 mt-4">
                {chart.data.map((val, idx) => (
                  <div key={idx} className="flex-1 bg-[var(--color-accent-teal)]/20 hover:bg-[var(--color-accent-teal)] transition-colors rounded-t-sm relative group" style={{ height: `${val}%` }}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] px-1.5 py-0.5 rounded text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      {val}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
