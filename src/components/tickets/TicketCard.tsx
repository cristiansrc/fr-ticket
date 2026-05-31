import React from 'react';
import Link from 'next/link';
import { UserTicket } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/utils/formatters';
import { BLOCKCHAIN_STATUS_CONFIG } from '@/utils/constants';

interface TicketCardProps {
  ticket: UserTicket;
}

export function TicketCard({ ticket }: TicketCardProps) {
  const statusConfig = BLOCKCHAIN_STATUS_CONFIG[ticket.blockchain_status];

  return (
    <Link
      href={`/my-tickets/${ticket.order_id}`}
      className="block bg-white rounded-lg border border-border p-5 hover:shadow-md transition-shadow"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex-1 space-y-1">
          <h3 className="font-semibold text-text">{ticket.event_name}</h3>
          <p className="text-sm text-text-light">
            {ticket.venue_name} — {ticket.location_name}
          </p>
          <p className="text-sm text-text-light">{formatDate(ticket.event_date)}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant={statusConfig.variant}>
            {statusConfig.label}
          </Badge>
          {ticket.is_upcoming && (
            <span className="text-xs font-semibold text-primary bg-primary/5 px-2 py-1 rounded">
              Próximo
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
