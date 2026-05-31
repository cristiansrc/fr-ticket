'use client';

import { useState, useEffect, useCallback } from 'react';
import { Event, EventDetail } from '@/types';
import { eventsService } from '@/services/events.service';
import { isEventPast } from '@/utils/validators';
import { getApiErrorMessage } from '@/services/api-client';

interface UseEventsReturn {
  events: Event[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useEvents(): UseEventsReturn {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await eventsService.listEvents();
      // Filter to only show PUBLISHED events that haven't passed
      const filtered = data.filter(
        (event) =>
          event.status === 'PUBLISHED' && !isEventPast(event.date)
      );
      // Sort by date descending (most recent first)
      filtered.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      setEvents(filtered);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return { events, isLoading, error, refetch: fetchEvents };
}

interface UseEventDetailReturn {
  event: EventDetail | null;
  isLoading: boolean;
  error: string | null;
}

export function useEventDetail(eventId: string): UseEventDetailReturn {
  const [event, setEvent] = useState<EventDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!eventId) return;

    setIsLoading(true);
    setError(null);

    eventsService
      .getEventDetail(eventId)
      .then((data) => {
        setEvent(data);
      })
      .catch((err) => {
        setError(getApiErrorMessage(err));
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [eventId]);

  return { event, isLoading, error };
}
