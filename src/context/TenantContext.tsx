import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { Tenant } from '../types/models';

interface TenantContextValue {
  tenant: Tenant | null;
  setTenant: (tenant: Tenant) => void;
}

const TenantContext = createContext<TenantContextValue | undefined>(undefined);

// Example: demo tenant for scaffolding
declare const DEMO_TENANT: Tenant;

export const TenantProvider = ({ children }: { children: ReactNode }) => {
  const [tenant, setTenant] = useState<Tenant | null>(null);

  return (
    <TenantContext.Provider value={{ tenant, setTenant }}>
      {children}
    </TenantContext.Provider>
  );
};

export function useTenant() {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error('useTenant must be used within TenantProvider');
  return ctx;
}
