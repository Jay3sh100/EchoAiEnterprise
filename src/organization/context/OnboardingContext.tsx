import React, { createContext, useContext, useState } from 'react';
import type { OnboardingState, CompanyDetails, WorkspaceSetup, OrganizationPreferences } from '../types/onboarding';

interface OnboardingContextValue {
  data: OnboardingState;
  updateCompany: (company: CompanyDetails) => void;
  updateWorkspace: (workspace: WorkspaceSetup) => void;
  updatePreferences: (preferences: OrganizationPreferences) => void;
  completeSetup: () => void;
}

const defaultState: OnboardingState = {
  company: {
    companyName: '',
    industry: '',
    companySize: '',
    country: '',
    timezone: '',
    website: '',
    description: ''
  },
  workspace: {
    defaultWorkspaceName: '',
    departmentName: '',
    projectPrefix: ''
  },
  preferences: {
    preferredMethodology: 'Agile',
    defaultSprintLength: '2 Weeks',
    workingDays: 'Monday-Friday',
    meetingDuration: '30 Minutes',
    aiLanguage: 'English'
  }
};

const OnboardingContext = createContext<OnboardingContextValue | undefined>(undefined);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<OnboardingState>(defaultState);

  const updateCompany = (company: CompanyDetails) => setData(prev => ({ ...prev, company }));
  const updateWorkspace = (workspace: WorkspaceSetup) => setData(prev => ({ ...prev, workspace }));
  const updatePreferences = (preferences: OrganizationPreferences) => setData(prev => ({ ...prev, preferences }));

  const completeSetup = () => {
    // Save to mock backend / local storage
    localStorage.setItem('echoai_org_setup_complete', 'true');
    localStorage.setItem('echoai_mock_org_data', JSON.stringify(data));
  };

  return (
    <OnboardingContext.Provider value={{
      data,
      updateCompany,
      updateWorkspace,
      updatePreferences,
      completeSetup
    }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error('useOnboarding must be used within an OnboardingProvider');
  }
  return context;
}
