import apiClient from './api-client';
import { Event, EventDetail } from '@/types';
import { API_ROUTES } from '@/utils/constants';

export const eventsService = {
  async listEvents(): Promise<Event[]> {
    const response = await apiClient.get<Event[]>(API_ROUTES.EVENTS_LIST);
    return response.data;
  },

  async getEventDetail(eventId: string): Promise<EventDetail> {
    const response = await apiClient.get<EventDetail>(
      API_ROUTES.EVENT_DETAIL(eventId)
    );
    return response.data;
  },
};
