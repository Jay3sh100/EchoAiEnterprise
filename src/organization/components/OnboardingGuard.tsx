import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../authentication/hooks/useAuth';

interface OnboardingGuardProps {
  children: React.ReactNode;
}

export default function OnboardingGuard({ children }: OnboardingGuardProps) {
  const { currentUser } = useAuth();
  
  // If not logged in, just render children (ProtectedRoute handles it)
  if (!currentUser) return <>{children}</>;

  const role = currentUser.currentOrganization?.role;
  const isOwner = role === 'Organization Owner' || role === 'Super Admin';
  
  // In a real app this would check the backend. We check local storage.
  const isSetupComplete = localStorage.getItem('echoai_org_setup_complete') === 'true';

  if (isOwner && !isSetupComplete) {
    return <Navigate to="/onboarding" replace />;
  }

  return <>{children}</>;
}
