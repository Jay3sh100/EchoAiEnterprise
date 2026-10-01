import { UserCheck, ArrowDown } from 'lucide-react';

export default function ApprovalBuilder() {
  const steps = [
    { role: 'Business Analyst', status: 'Approved', color: 'text-green-400' },
    { role: 'Product Manager', status: 'Pending', color: 'text-yellow-400' },
    { role: 'Client', status: 'Waiting', color: 'text-gray-400' },
    { role: 'Engineering Manager', status: 'Waiting', color: 'text-gray-400' }
  ];

  return (
    <div className="bg-[#111] border border-white/10 rounded-xl p-8 flex flex-col items-center">
      <div className="text-center mb-8">
        <h3 className="font-bold text-white mb-2">Requirement Approval Chain</h3>
        <p className="text-xs text-gray-400">Sequential approval workflow with timeouts.</p>
      </div>

      <div className="flex flex-col items-center gap-2 w-full max-w-sm">
        <div className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg p-4 text-center font-bold text-sm text-gray-300">
          Start: Requirement Created
        </div>

        {steps.map((step, i) => (
          <div key={i} className="flex flex-col items-center w-full">
            <ArrowDown size={16} className="text-gray-500 my-2" />
            <div className="w-full bg-black/40 border border-white/10 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <UserCheck size={16} className={step.color} />
                <span className="text-sm font-bold text-white">{step.role}</span>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-white/5 ${step.color}`}>
                {step.status}
              </span>
            </div>
          </div>
        ))}
        
        <ArrowDown size={16} className="text-gray-500 my-2" />
        <div className="w-full bg-green-500/10 border border-green-500/30 rounded-lg p-4 text-center font-bold text-sm text-green-400">
          End: Approved
        </div>
      </div>
    </div>
  );
}
