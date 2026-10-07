import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

import DashboardErrorBoundary from '../../components/common/DashboardErrorBoundary';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, currentUser } = useAuth();
  const location = useLocation();

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If user has no current organization selected and they have multiple orgs, redirect to select-organization
  if (!currentUser.currentOrganization && Array.isArray(currentUser.organizations) && currentUser.organizations.length > 1 && location.pathname !== '/select-organization') {
    return <Navigate to="/select-organization" replace />;
  }

  return (
    <DashboardErrorBoundary>
      {children}
    </DashboardErrorBoundary>
  );
}
