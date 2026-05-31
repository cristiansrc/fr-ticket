import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Event } from '@/types';
import { formatDate } from '@/utils/formatters';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <div className="group bg-white rounded-lg shadow-sm border border-border overflow-hidden transition-shadow hover:shadow-md">
      {/* Event Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={event.main_image?.url || '/images/placeholder-event.jpg'}
          alt={event.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Event Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-text mb-1 line-clamp-1">
          {event.name}
        </h3>
        <p className="text-sm text-text-light mb-1">
          {event.venue_name}
        </p>
        <p className="text-sm text-text-light mb-3">
          {formatDate(event.date)}
        </p>
        <p className="text-sm text-text-light mb-4 line-clamp-2">
          {event.short_description}
        </p>
        <Link
          href={`/events/${event.id}`}
          className="inline-block bg-primary text-white px-5 py-2 rounded text-sm font-semibold
                     hover:bg-primary-dark transition-colors"
        >
          Get Ticket
        </Link>
      </div>
    </div>
  );
}
