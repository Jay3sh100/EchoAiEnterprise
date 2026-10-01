import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Sparkles, CheckCircle2, ChevronRight, BookOpen } from 'lucide-react';
import Button from './Button';

interface AiNotConfiguredStateProps {
  features?: string[];
  title?: string;
  description?: string;
}

export function AiNotConfiguredState({
  features = [
    'AI Meeting Summary',
    'Transcript Analysis',
    'BRD Generation',
    'User Stories Extraction',
    'Requirement Extraction',
    'Risk Prediction',
    'Automated Decision Tracking'
  ],
  title = 'AI Provider Not Configured',
  description = 'Configure an AI provider to enable this feature and unlock the full potential of EchoAI Enterprise.',
}: AiNotConfiguredStateProps) {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-xl border border-slate-800/60 backdrop-blur-sm min-h-[60vh] text-center">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full w-32 h-32 transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" />
        <div className="relative h-20 w-20 rounded-2xl bg-slate-800 border border-slate-700 shadow-2xl shadow-blue-900/20 flex items-center justify-center">
          <Settings className="w-10 h-10 text-blue-400" />
        </div>
      </div>

      <h2 className="text-2xl font-semibold text-slate-100 mb-3 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-blue-400" />
        {title}
      </h2>
      <p className="text-slate-400 max-w-lg mb-10 text-lg">
        {description}
      </p>

      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 text-left max-w-md w-full mb-10">
        <h3 className="text-sm font-medium text-slate-300 uppercase tracking-wider mb-4">
          Available after configuration
        </h3>
        <ul className="space-y-3">
          {features.slice(0, 5).map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </li>
          ))}
          {features.length > 5 && (
            <li className="flex items-start gap-3 text-slate-500 italic">
              <span className="ml-8">+ {features.length - 5} more capabilities</span>
            </li>
          )}
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Button size="lg" onClick={() => navigate('/settings/ai/providers')} className="group">
          Configure AI Provider
          <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button size="lg" variant="secondary" onClick={() => navigate('/settings/ai')} className="text-slate-300">
          <BookOpen className="w-4 h-4 mr-2" />
          Learn More
        </Button>
      </div>
    </div>
  );
}
