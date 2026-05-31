import React from 'react';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { EventDetail } from '@/types';
import { formatDate } from '@/utils/formatters';

interface EventHeroProps {
  event: EventDetail;
}

export function EventHero({ event }: EventHeroProps) {
  return (
    <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
      <Image
        src={event.main_image?.url || '/images/placeholder-event.jpg'}
        alt={event.name}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-2">
          {event.name}
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm sm:text-base">
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faMapMarkerAlt} className="w-4" />
            {event.venue_name}
          </span>
          <span className="flex items-center gap-1">
            <FontAwesomeIcon icon={faCalendar} className="w-4" />
            {formatDate(event.date)}
          </span>
        </div>
      </div>
    </div>
  );
}
