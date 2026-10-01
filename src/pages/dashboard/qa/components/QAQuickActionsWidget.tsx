import React from 'react';
import { Bug, CheckSquare, BrainCircuit, Activity, PlayCircle } from 'lucide-react';
import Button from '../../../../components/ui/Button';

export default function QAQuickActionsWidget() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="primary" size="sm" className="bg-[var(--color-accent-violet)] hover:bg-[var(--color-accent-violet)]/90 border-none" icon={<BrainCircuit size={14}/>}>Generate Test Cases</Button>
      <Button variant="secondary" size="sm" icon={<Bug size={14}/>}>Create Bug</Button>
      <Button variant="secondary" size="sm" icon={<PlayCircle size={14}/>}>Run Regression</Button>
      <Button variant="secondary" size="sm" icon={<CheckSquare size={14}/>}>Start UAT</Button>
      <Button variant="secondary" size="sm" icon={<Activity size={14}/>}>Generate QA Report</Button>
    </div>
  );
}
