'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useUserTickets } from '@/hooks/useTickets';
import { TicketCard } from '@/components/tickets/TicketCard';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';

export default function MyTicketsPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { tickets, isLoading, error } = useUserTickets();

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login?returnUrl=/my-tickets');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-text mb-6">Mis Boletas</h1>

      {isLoading && (
        <div className="flex justify-center py-20">
          <Spinner size="lg" />
        </div>
      )}

      {error && !isLoading && (
        <Alert type="error" title="Error">
          {error}
        </Alert>
      )}

      {!isLoading && !error && tickets.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-light text-lg">No tienes boletas compradas</p>
          <Button variant="primary" className="mt-4" onClick={() => router.push('/')}>
            Explorar Eventos
          </Button>
        </div>
      )}

      {!isLoading && tickets.length > 0 && (
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <TicketCard key={ticket.order_id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
}
