import React from 'react';
import { UserTicket, QRResponse } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { formatDate } from '@/utils/formatters';
import { BLOCKCHAIN_STATUS_CONFIG } from '@/utils/constants';

interface TicketDetailProps {
  ticket: UserTicket;
  qrData: QRResponse;
}

export function TicketDetail({ ticket, qrData }: TicketDetailProps) {
  const statusConfig = BLOCKCHAIN_STATUS_CONFIG[ticket.blockchain_status];

  return (
    <div className="bg-white rounded-lg border border-border p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text">{ticket.event_name}</h2>
        <Badge variant={statusConfig.variant}>{statusConfig.label}</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-text-light">Venue</p>
          <p className="font-medium text-text">{ticket.venue_name}</p>
        </div>
        <div>
          <p className="text-sm text-text-light">Location</p>
          <p className="font-medium text-text">{ticket.location_name}</p>
        </div>
        <div>
          <p className="text-sm text-text-light">Date</p>
          <p className="font-medium text-text">{formatDate(ticket.event_date)}</p>
        </div>
        <div>
          <p className="text-sm text-text-light">Order ID</p>
          <p className="font-medium text-text font-mono text-sm">{ticket.order_id}</p>
        </div>
      </div>

      {ticket.nft_token_id && (
        <div>
          <p className="text-sm text-text-light">NFT Token ID</p>
          <p className="font-medium text-text font-mono text-sm">{ticket.nft_token_id}</p>
        </div>
      )}
    </div>
  );
}
