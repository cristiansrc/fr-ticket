'use client';

import React from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/contexts/AuthContext';

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <>
      <Header
        isAuthenticated={isAuthenticated}
        userName={user ? `${user.first_name} ${user.last_name}` : undefined}
        onLogout={logout}
      />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <LayoutContent>{children}</LayoutContent>
    </AuthProvider>
  );
}
