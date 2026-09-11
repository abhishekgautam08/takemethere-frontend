'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthUser, LoginCredentials, RegisterCredentials, UserUsage, PurchaseCreditResponse } from '@/types';
import { api, setAuthToken, shouldAttemptAuthCheck } from '@/lib/api';

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  usage: UserUsage | null;
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  refreshUsage: () => Promise<void>;
  purchaseCredit: (credits?: number, paymentMethod?: string) => Promise<PurchaseCreditResponse>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [usage, setUsage] = useState<UserUsage | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchUsageSafe = async () => {
    try {
      const u = await api.getUsage();
      setUsage(u);
    } catch {
      // silent
    }
  };

  const initAuth = async () => {
    try {
      // On first load, we optimistically try /me to check if an httpOnly cookie exists
      if (shouldAttemptAuthCheck()) {
        const me = await api.getMe();
        setUser(me);
        setToken('cookie'); // sentinel value – actual token is in httpOnly cookie
        setAuthToken('cookie');
        await fetchUsageSafe();
      }
    } catch (err) {
      console.warn('Session expired or invalid token:', err);
      setAuthToken(null);
      setUser(null);
      setToken(null);
      setUsage(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    initAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setLoading(true);
    try {
      const res = await api.login(credentials);
      setUser(res.user);
      setToken('cookie');
      setAuthToken('cookie');
      await fetchUsageSafe();
    } finally {
      setLoading(false);
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    setLoading(true);
    try {
      const res = await api.register(credentials);
      setUser(res.user);
      setToken('cookie');
      setAuthToken('cookie');
      await fetchUsageSafe();
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch {
      // silent – clear local state regardless
    }
    setUser(null);
    setToken(null);
    setUsage(null);
    setAuthToken(null);
  };

  const refreshUser = async () => {
    try {
      const me = await api.getMe();
      setUser(me);
      setAuthToken('cookie');
      await fetchUsageSafe();
    } catch {
      logout();
    }
  };

  const refreshUsage = async () => {
    await fetchUsageSafe();
  };

  const purchaseCredit = async (credits: number = 1, paymentMethod: string = 'upi'): Promise<PurchaseCreditResponse> => {
    const res = await api.purchaseCredit({ credits, paymentMethod });
    await refreshUser();
    return res;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        usage,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        refreshUser,
        refreshUsage,
        purchaseCredit,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
