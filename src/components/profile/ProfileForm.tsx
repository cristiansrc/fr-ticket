'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { profileSchema, ProfileFormValues } from '@/utils/validators';
import { UserResponse } from '@/types';

interface ProfileFormProps {
  user: UserResponse;
  onSubmit: (data: ProfileFormValues) => Promise<void>;
}

export function ProfileForm({ user, onSubmit }: ProfileFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      first_name: user.first_name,
      last_name: user.last_name,
      current_password: '',
      new_password: '',
      confirm_password: '',
    },
  });

  const handleFormSubmit = async (data: ProfileFormValues) => {
    setError(null);
    setSuccess(null);
    setIsLoading(true);
    try {
      await onSubmit(data);
      setSuccess('Perfil actualizado correctamente');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar perfil');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {error && <Alert type="error">{error}</Alert>}
      {success && <Alert type="success">{success}</Alert>}

      {/* Read-only fields */}
      <div className="bg-bg-light rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-text">Account Information</h3>
        <div>
          <p className="text-sm text-text-light">Email</p>
          <p className="font-medium text-text">{user.email}</p>
        </div>
        <div>
          <p className="text-sm text-text-light">Document</p>
          <p className="font-medium text-text">
            {user.document_type}: {user.document_number}
          </p>
        </div>
      </div>

      {/* Editable fields */}
      <div>
        <h3 className="font-semibold text-text mb-4">Edit Profile</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="First Name"
            error={errors.first_name?.message}
            {...register('first_name')}
          />
          <Input
            label="Last Name"
            error={errors.last_name?.message}
            {...register('last_name')}
          />
        </div>
      </div>

      {/* Change Password Section */}
      <div>
        <h3 className="font-semibold text-text mb-4">Change Password</h3>
        <p className="text-sm text-text-light mb-4">
          Leave blank if you don't want to change your password
        </p>
        <div className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            placeholder="Enter current password"
            error={errors.current_password?.message}
            {...register('current_password')}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="New Password"
              type="password"
              placeholder="Min 8 characters"
              error={errors.new_password?.message}
              {...register('new_password')}
            />
            <Input
              label="Confirm New Password"
              type="password"
              placeholder="Repeat new password"
              error={errors.confirm_password?.message}
              {...register('confirm_password')}
            />
          </div>
        </div>
      </div>

      <Button type="submit" isLoading={isLoading}>
        Save Changes
      </Button>
    </form>
  );
}
