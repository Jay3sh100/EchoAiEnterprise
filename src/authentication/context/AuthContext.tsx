import React, { createContext, useState, useEffect } from 'react';
import type { AuthUser, AuthOrganization } from '../types/auth';

interface AuthContextValue {
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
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
        setCurrentUser(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse auth user from local storage', e);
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
    return <div className="min-h-screen bg-[#0a0a0a]" />;
  }

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      login,
      logout,
      setOrganization
    }}>
      {children}
    </AuthContext.Provider>
  );
}
