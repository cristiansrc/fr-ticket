import apiClient from './api-client';
import { LoginRequest, LoginResponse, UserRegistrationRequest, UserResponse } from '@/types';
import { API_ROUTES } from '@/utils/constants';

export const authService = {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>(
      API_ROUTES.AUTH_LOGIN,
      credentials
    );
    return response.data;
  },

  async register(data: UserRegistrationRequest): Promise<void> {
    await apiClient.post(API_ROUTES.AUTH_REGISTER, data);
  },

  async getProfile(): Promise<UserResponse> {
    const response = await apiClient.get<UserResponse>(API_ROUTES.PROFILE_GET);
    return response.data;
  },

  async updateProfile(data: Partial<UserRegistrationRequest>): Promise<UserResponse> {
    const response = await apiClient.put<UserResponse>(API_ROUTES.PROFILE_UPDATE, data);
    return response.data;
  },

  logout(): void {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('refresh_token');
  },
};
