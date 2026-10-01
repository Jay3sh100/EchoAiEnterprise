import React, { createContext, useContext, useState, useEffect } from 'react';
import { DashboardDataService } from '../services/data/DashboardDataService';
import { useAuth } from '../authentication/hooks/useAuth';

interface DashboardDataContextType {
  data: any;
  loading: boolean;
}

const DashboardDataContext = createContext<DashboardDataContextType>({ data: null, loading: true });

export function DashboardDataProvider({ role, children }: { role: string, children: React.ReactNode }) {
  const { currentUser } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    DashboardDataService.getDashboardData(role, currentUser).then(res => {
      setData(res);
      setLoading(false);
    });
  }, [role, currentUser]);

  return <DashboardDataContext.Provider value={{ data, loading }}>{children}</DashboardDataContext.Provider>;
}

export function useDashboardData() {
  return useContext(DashboardDataContext);
}
