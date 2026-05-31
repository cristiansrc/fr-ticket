import apiClient from './api-client';
import { UserResponse, UpdateProfileRequest } from '@/types';
import { API_ROUTES } from '@/utils/constants';

export const profileService = {
  async getProfile(): Promise<UserResponse> {
    const response = await apiClient.get<UserResponse>(API_ROUTES.PROFILE_GET);
    return response.data;
  },

  async updateProfile(data: UpdateProfileRequest): Promise<UserResponse> {
    const response = await apiClient.put<UserResponse>(
      API_ROUTES.PROFILE_UPDATE,
      data
    );
    return response.data;
  },
};
