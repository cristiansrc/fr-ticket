'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { registerSchema, RegisterFormValues } from '@/utils/validators';
import { DOCUMENT_TYPES } from '@/utils/constants';

interface RegisterFormProps {
  onSubmit: (data: RegisterFormValues) => Promise<void>;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const handleFormSubmit = async (data: RegisterFormValues) => {
    setError(null);
    setIsLoading(true);
    try {
      await onSubmit(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al registrarse');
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Nombre"
          placeholder="Tu nombre"
          error={errors.first_name?.message}
          {...register('first_name')}
        />
        <Input
          label="Apellido"
          placeholder="Tu apellido"
          error={errors.last_name?.message}
          {...register('last_name')}
        />
      </div>

      <Input
        label="Email"
        type="email"
        placeholder="tu@email.com"
        error={errors.email?.message}
        {...register('email')}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Tipo de Documento"
          placeholder="Selecciona..."
          options={DOCUMENT_TYPES.map((dt) => ({ value: dt.value, label: dt.label }))}
          error={errors.document_type?.message}
          {...register('document_type')}
        />
        <Input
          label="Número de Documento"
          placeholder="1234567890"
          error={errors.document_number?.message}
          {...register('document_number')}
        />
      </div>

      <Input
        label="Contraseña"
        type="password"
        placeholder="Mínimo 8 caracteres"
        error={errors.password?.message}
        {...register('password')}
      />

      <Input
        label="Confirmar Contraseña"
        type="password"
        placeholder="Repite la contraseña"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />

      <Button type="submit" fullWidth isLoading={isLoading}>
        Crear Cuenta
      </Button>

      <p className="text-center text-sm text-text-light">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-primary hover:text-primary-dark font-medium">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
