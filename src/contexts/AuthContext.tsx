'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  UserResponse,
  LoginRequest,
  UserRegistrationRequest,
  UpdateProfileRequest,
} from '@/types';
import { authService } from '@/services/auth.service';
import { profileService } from '@/services/profile.service';

interface AuthContextType {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: UserRegistrationRequest) => Promise<void>;
  logout: () => void;
  updateProfile: (data: UpdateProfileRequest) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Restore session on mount
  useEffect(() => {
    const savedToken = sessionStorage.getItem('access_token');
    if (savedToken) {
      setToken(savedToken);
      // Fetch user profile to validate token and restore user data
      profileService
        .getProfile()
        .then((userData) => setUser(userData))
        .catch(() => {
          // Token invalid, clear session
          sessionStorage.removeItem('access_token');
          sessionStorage.removeItem('refresh_token');
          setToken(null);
        });
    }
  }, []);

  const login = useCallback(async (credentials: LoginRequest) => {
    const data = await authService.login(credentials);

    sessionStorage.setItem('access_token', data.access_token);
    if (data.refresh_token) {
      sessionStorage.setItem('refresh_token', data.refresh_token);
    }
    setToken(data.access_token);

    // Fetch user profile after login
    const profileData = await profileService.getProfile();
    setUser(profileData);
  }, []);

  const register = useCallback(async (data: UserRegistrationRequest) => {
    await authService.register(data);
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setToken(null);
    setUser(null);
    window.location.href = '/';
  }, []);

  const updateProfile = useCallback(async (profileData: UpdateProfileRequest) => {
    const updatedUser = await profileService.updateProfile(profileData);
    setUser(updatedUser);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
}
