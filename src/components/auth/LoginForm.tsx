'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { loginSchema, LoginFormValues } from '@/utils/validators';

interface LoginFormProps {
  onSubmit: (data: LoginFormValues) => Promise<void>;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const handleFormSubmit = async (data: LoginFormValues) => {
    setError(null);
    setIsLoading(true);
    try {
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      {error && (
        <Alert type="error">
          {error}
        </Alert>
      )}

      <Input
        label="Email"
        type="email"
        placeholder="tu@email.com"
        error={errors.username?.message}
        {...register('username')}
      />

      <Input
        label="Contraseña"
        type="password"
        placeholder="Ingresa tu contraseña"
        error={errors.password?.message}
        {...register('password')}
      />

      <Button type="submit" fullWidth isLoading={isLoading}>
        Iniciar Sesión
      </Button>

      <p className="text-center text-sm text-text-light">
        ¿No tienes cuenta?{' '}
        <Link href="/register" className="text-primary hover:text-primary-dark font-medium">
          Registrate
        </Link>
      </p>
    </form>
  );
}
