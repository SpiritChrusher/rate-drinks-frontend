import React, { createContext, useContext, useState, useMemo } from 'react';
import type { JwtPayload } from '../models/JwtPayload';
import type { Drink } from '../models/Drink';

interface AppStateContextType {
  token: string | null;
  setToken: (t: string | null) => void;
  user: JwtPayload | null;
  setUser: (u: JwtPayload | null) => void;
  drinks: Drink[];
  setDrinks: (d: Drink[]) => void;
}

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<JwtPayload | null>(null);
  const [drinks, setDrinks] = useState<Drink[]>([]);

  const value = useMemo(() => ({ token, setToken, user, setUser, drinks, setDrinks }), [token, user, drinks]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
