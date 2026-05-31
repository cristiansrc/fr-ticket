'use client';

import React, { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { LoginForm } from '@/components/auth/LoginForm';
import { Spinner } from '@/components/ui/Spinner';
import { LoginFormValues } from '@/utils/validators';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated } = useAuth();
  const returnUrl = searchParams.get('returnUrl') || '/';

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleLogin = async (data: LoginFormValues) => {
    await login({ username: data.username, password: data.password });
    router.push(returnUrl);
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-border p-8">
          <h1 className="text-2xl font-bold text-text text-center mb-2">
            Iniciar Sesión
          </h1>
          <p className="text-text-light text-center mb-6 text-sm">
            Ingresa tus credenciales para acceder a tu cuenta
          </p>
          <LoginForm onSubmit={handleLogin} />
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
