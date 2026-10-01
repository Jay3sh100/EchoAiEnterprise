import { useState, useEffect } from 'react';
import { ValidationEngine } from '../services/ai/ValidationEngine';

export function useAiConfiguration() {
  const [isConfigured, setIsConfigured] = useState<boolean>(true);

  useEffect(() => {
    // In a real application, this would fetch from a backend or subscribe to a global store
    const checkConfig = () => {
      setIsConfigured(ValidationEngine.isAnyProviderConfigured());
    };
    
    checkConfig();
    
    // For demo purposes, we can simulate an event listener if the config changes
    const interval = setInterval(checkConfig, 2000);
    return () => clearInterval(interval);
  }, []);

  return { isConfigured };
}
