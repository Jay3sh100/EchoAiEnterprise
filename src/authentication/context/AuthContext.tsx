import React, { createContext, useState, useEffect } from 'react';
import type { AuthUser, AuthOrganization } from '../types/auth';
import { resolveUserRole, NormalizedRole } from '../../config/roles.config';

interface AuthContextValue {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  activeRole: NormalizedRole;
  login: (user: AuthUser) => void;
  logout: () => void;
  setOrganization: (org: AuthOrganization) => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('echoai_auth_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          setCurrentUser(parsed);
        }
      } catch (e) {
        console.error('Failed to parse auth user from local storage', e);
        localStorage.removeItem('echoai_auth_user');
      }
    }
    setIsLoaded(true);
  }, []);

  const login = (user: AuthUser) => {
    setCurrentUser(user);
    localStorage.setItem('echoai_auth_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('echoai_auth_user');
  };

  const setOrganization = (org: AuthOrganization) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, currentOrganization: org };
    setCurrentUser(updatedUser);
    localStorage.setItem('echoai_auth_user', JSON.stringify(updatedUser));
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#050B14] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#00E5FF] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-semibold text-slate-400">Authenticating Workspace...</span>
        </div>
      </div>
    );
  }

  const activeRole = resolveUserRole(currentUser);

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      isAuthLoading: !isLoaded,
      activeRole,
      login,
      logout,
      setOrganization
    }}>
      {children}
    </AuthContext.Provider>
  );
}
