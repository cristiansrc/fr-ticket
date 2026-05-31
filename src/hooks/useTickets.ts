'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserTicket, QRResponse } from '@/types';
import { ticketsService } from '@/services/tickets.service';

interface UseUserTicketsReturn {
  tickets: UserTicket[];
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useUserTickets(): UseUserTicketsReturn {
  const [tickets, setTickets] = useState<UserTicket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTickets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await ticketsService.getUserTickets();
      // Sort: upcoming first, then by date
      const sorted = [...data].sort((a, b) => {
        if (a.is_upcoming && !b.is_upcoming) return -1;
        if (!a.is_upcoming && b.is_upcoming) return 1;
        return new Date(b.event_date).getTime() - new Date(a.event_date).getTime();
      });
      setTickets(sorted);
    } catch (err) {
      setError('No se pudieron cargar tus boletas');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  return { tickets, isLoading, error, refetch: fetchTickets };
}

interface UseTicketQRReturn {
  qrData: QRResponse | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

export function useTicketQR(orderId: string): UseTicketQRReturn {
  const [qrData, setQrData] = useState<QRResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchQR = useCallback(async () => {
    if (!orderId) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await ticketsService.getTicketQR(orderId);
      setQrData(data);
    } catch (err) {
      setError('No se pudo cargar el QR');
    } finally {
      setIsLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    fetchQR();
  }, [fetchQR]);

  return { qrData, isLoading, error, refresh: fetchQR };
}
