export interface CompanyDetails {
  companyName: string;
  industry: string;
  companySize: string;
  country: string;
  timezone: string;
  website: string;
  description?: string;
}

export interface WorkspaceSetup {
  defaultWorkspaceName: string;
  departmentName?: string;
  projectPrefix: string;
}

export interface OrganizationPreferences {
  preferredMethodology: 'Agile' | 'Scrum' | 'Kanban' | 'Waterfall';
  defaultSprintLength: '1 Week' | '2 Weeks' | '3 Weeks' | '4 Weeks';
  workingDays: 'Monday-Friday' | 'Monday-Saturday';
  meetingDuration: string;
  aiLanguage: string;
}

export interface OnboardingState {
  company: CompanyDetails;
  workspace: WorkspaceSetup;
  preferences: OrganizationPreferences;
}
