'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { Alert } from '@/components/ui/Alert';
import { RegisterFormValues } from '@/utils/validators';
import { getApiErrorMessage } from '@/services/api-client';

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated } = useAuth();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleRegister = async (data: RegisterFormValues) => {
    try {
      await register({
        email: data.email,
        password: data.password,
        first_name: data.first_name,
        last_name: data.last_name,
        document_type: data.document_type,
        document_number: data.document_number,
      });
      setSuccessMessage('Registro exitoso, inicia sesión');
      setTimeout(() => {
        router.push('/login');
      }, 1500);
    } catch (err) {
      throw new Error(getApiErrorMessage(err));
    }
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-lg shadow-sm border border-border p-8">
          {successMessage && (
            <div className="mb-4">
              <Alert type="success">{successMessage}</Alert>
            </div>
          )}
          <h1 className="text-2xl font-bold text-text text-center mb-2">
            Crear Cuenta
          </h1>
          <p className="text-text-light text-center mb-6 text-sm">
            Regístrate para comprar boletas
          </p>
          <RegisterForm onSubmit={handleRegister} />
        </div>
      </div>
    </div>
  );
}
