'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { Spinner } from '@/components/ui/Spinner';
import { UpdateProfileRequest } from '@/types';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, updateProfile } = useAuth();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?returnUrl=/profile');
    }
  }, [isAuthenticated, router]);

  if (!user) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const handleUpdateProfile = async (data: {
    first_name: string;
    last_name: string;
    current_password?: string;
    new_password?: string;
  }) => {
    const updateData: UpdateProfileRequest = {
      first_name: data.first_name,
      last_name: data.last_name,
    };

    if (data.current_password && data.new_password) {
      updateData.current_password = data.current_password;
      updateData.new_password = data.new_password;
    }

    await updateProfile(updateData);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-text mb-6">My Profile</h1>
      <ProfileForm user={user} onSubmit={handleUpdateProfile} />
    </div>
  );
}
