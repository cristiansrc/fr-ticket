'use client';

import React from 'react';
import { EventCard } from '@/components/events/EventCard';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { useEvents } from '@/hooks/useEvents';

export default function HomePage() {
  const { events, isLoading, error } = useEvents();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Make Your Dream Come True
          </h1>
          <p className="text-lg text-white/70 mb-8">
            Meet your favorite artists, sport teams and parties
          </p>
        </div>
      </section>

      {/* Events Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text uppercase">Upcoming Events</h2>
          <p className="text-text-light mt-1">Discover the best events in your city</p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <Alert type="error" title="Error">
            {error}
          </Alert>
        )}

        {/* Empty State */}
        {!isLoading && !error && events.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-light text-lg">
              No hay eventos disponibles
            </p>
            <p className="text-text-light text-sm mt-2">
              Pronto tendremos nuevos eventos para ti
            </p>
          </div>
        )}

        {/* Events Grid */}
        {!isLoading && events.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
