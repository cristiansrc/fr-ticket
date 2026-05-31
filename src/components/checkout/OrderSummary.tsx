import React from 'react';
import { Event, Location } from '@/types';
import { formatCurrency, formatDate } from '@/utils/formatters';

interface OrderSummaryProps {
  event: Event;
  location: Location;
  quantity: number;
  showTransactionId?: boolean;
  transactionId?: string;
}

export function OrderSummary({
  event,
  location,
  quantity,
  showTransactionId,
  transactionId,
}: OrderSummaryProps) {
  const totalPrice = location.price * quantity;

  return (
    <div className="bg-white rounded-lg border border-border p-6 space-y-4">
      <h3 className="text-lg font-semibold text-text">Order Summary</h3>

      <div className="space-y-3">
        <div>
          <p className="text-sm text-text-light">Event</p>
          <p className="font-medium text-text">{event.name}</p>
        </div>

        <div>
          <p className="text-sm text-text-light">Date</p>
          <p className="font-medium text-text">{formatDate(event.date)}</p>
        </div>

        <div>
          <p className="text-sm text-text-light">Venue</p>
          <p className="font-medium text-text">{event.venue_name}</p>
        </div>

        <div>
          <p className="text-sm text-text-light">Location</p>
          <p className="font-medium text-text">{location.name}</p>
        </div>

        <div>
          <p className="text-sm text-text-light">Quantity</p>
          <p className="font-medium text-text">{quantity}</p>
        </div>

        <div>
          <p className="text-sm text-text-light">Unit Price</p>
          <p className="font-medium text-text">{formatCurrency(location.price)}</p>
        </div>
      </div>

      <hr className="border-border" />

      <div className="flex justify-between items-center">
        <span className="font-semibold text-text">Total</span>
        <span className="text-xl font-bold text-primary">{formatCurrency(totalPrice)}</span>
      </div>

      {showTransactionId && transactionId && (
        <div className="pt-2">
          <p className="text-xs text-text-light">
            Transaction ID: {transactionId}
          </p>
        </div>
      )}
    </div>
  );
}
