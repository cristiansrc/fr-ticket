import apiClient from './api-client';
import { UserTicket, QRResponse } from '@/types';
import { API_ROUTES } from '@/utils/constants';

export const ticketsService = {
  async getUserTickets(): Promise<UserTicket[]> {
    const response = await apiClient.get<UserTicket[]>(API_ROUTES.USER_TICKETS);
    return response.data;
  },

  async getTicketQR(orderId: string): Promise<QRResponse> {
    const response = await apiClient.get<QRResponse>(
      API_ROUTES.TICKET_QR(orderId)
    );
    return response.data;
  },
};
