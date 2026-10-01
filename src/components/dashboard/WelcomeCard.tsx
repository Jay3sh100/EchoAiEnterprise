import React from 'react';
import { Calendar, Crown, ShieldCheck } from 'lucide-react';
import { cn } from '../../utils/helpers';

interface WelcomeCardProps {
  ownerName: string;
  orgName: string;
  plan: string;
  renewalDate: string;
}

export default function WelcomeCard({ ownerName, orgName, plan, renewalDate }: WelcomeCardProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-lg)] p-6 border transition-all duration-300 hover:shadow-lg',
        'bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-secondary)]'
      )}
      style={{ borderColor: 'var(--color-border)' }}
    >
      {/* Background decoration */}
      <div 
        className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: 'var(--color-accent-teal)' }}
      />
      
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
            {getGreeting()}, {ownerName}
          </h2>
          <p className="text-sm mt-1 text-[var(--color-text-muted)]">
            Here's what's happening at <span className="font-semibold text-[var(--color-text-secondary)]">{orgName}</span> today.
          </p>
        </div>
        
        <div className="flex gap-4 items-center p-3 rounded-lg bg-[var(--color-bg-primary)] border border-[var(--color-border)] shadow-sm">
          <div className="flex flex-col items-start gap-1 pr-4 border-r border-[var(--color-border)]">
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold flex items-center gap-1">
              <Crown size={12} className="text-[var(--color-accent-violet)]" />
              Current Plan
            </span>
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">{plan}</span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <span className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold flex items-center gap-1">
              <Calendar size={12} className="text-[var(--color-accent-teal)]" />
              Renewal Date
            </span>
            <span className="text-sm font-semibold text-[var(--color-text-primary)]">{renewalDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
