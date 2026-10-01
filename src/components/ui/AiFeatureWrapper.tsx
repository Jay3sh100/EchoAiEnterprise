import React from 'react';
import { useAiConfiguration } from '../../hooks/useAiConfiguration';
import { AiNotConfiguredState } from './AiNotConfiguredState';

interface AiFeatureWrapperProps {
  children: React.ReactNode;
  features?: string[];
  title?: string;
  description?: string;
}

export function AiFeatureWrapper({ children, ...props }: AiFeatureWrapperProps) {
  const { isConfigured } = useAiConfiguration();

  if (!isConfigured) {
    return (
      <div className="flex-1 flex p-8 overflow-y-auto custom-scrollbar">
        <AiNotConfiguredState {...props} />
      </div>
    );
  }

  return <>{children}</>;
}
