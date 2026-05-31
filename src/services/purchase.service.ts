import apiClient from './api-client';
import { CheckoutRequest, CheckoutResponse } from '@/types';
import { API_ROUTES } from '@/utils/constants';

export const purchaseService = {
  async checkout(data: CheckoutRequest): Promise<CheckoutResponse> {
    const response = await apiClient.post<CheckoutResponse>(
      API_ROUTES.CHECKOUT,
      data,
      { timeout: 30000 } // 30s timeout for checkout
    );
    return response.data;
  },
};
