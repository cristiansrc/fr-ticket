'use client';

import React, { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useUserTickets, useTicketQR } from '@/hooks/useTickets';
import { TicketDetail } from '@/components/tickets/TicketDetail';
import { QRDisplay } from '@/components/tickets/QRDisplay';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const orderId = params.orderId as string;

  const { tickets, isLoading: ticketsLoading } = useUserTickets();
  const { qrData, isLoading: qrLoading, error: qrError, refresh } = useTicketQR(orderId);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push(`/login?returnUrl=/my-tickets/${orderId}`);
    }
  }, [isAuthenticated, orderId, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  const ticket = tickets.find((t) => t.order_id === orderId);

  if (ticketsLoading || qrLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <Alert type="error">Boleta no encontrada</Alert>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-text mb-6">Detalle de Boleta</h1>

      {qrError && (
        <div className="mb-4">
          <Alert type="error">{qrError}</Alert>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ticket && <TicketDetail ticket={ticket} qrData={qrData!} />}

        {qrData && (
          <QRDisplay qrData={qrData} onRefresh={refresh} />
        )}
      </div>
    </div>
  );
}
