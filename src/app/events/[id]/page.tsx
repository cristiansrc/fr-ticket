'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { EventHero } from '@/components/events/EventHero';
import { EventGallery } from '@/components/events/EventGallery';
import { EventSchedule } from '@/components/events/EventSchedule';
import { LocationSelector } from '@/components/events/LocationSelector';
import { useEventDetail } from '@/hooks/useEvents';
import { useAuth } from '@/contexts/AuthContext';
import { isEventPast } from '@/utils/validators';

export default function EventDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const eventId = params.id as string;
  const { event, isLoading, error } = useEventDetail(eventId);
  const [selected, setSelected] = useState<{ locationId: string; quantity: number } | null>(null);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20">
        <Alert type="error" title="Error">
          {error || 'Evento no encontrado'}
        </Alert>
        <Button variant="secondary" className="mt-4" onClick={() => router.push('/')}>
          Volver al inicio
        </Button>
      </div>
    );
  }

  const eventHasPassed = isEventPast(event.date);
  const canPurchase =
    !eventHasPassed &&
    event.status === 'PUBLISHED' &&
    event.locations.some((loc) => loc.stock > 0);

  const handleBuyClick = () => {
    if (!selected) return;

    // Get selected location data
    const selectedLocation = event.locations.find(l => l.id === selected.locationId);

    if (!isAuthenticated) {
      // Guardar selección en sessionStorage
      if (typeof window !== 'undefined' && selectedLocation) {
        const pendingData = {
          eventId: event.id,
          locationId: selected.locationId,
          quantity: selected.quantity,
          eventName: event.name,
          locationName: selectedLocation.name,
          price: selectedLocation.price,
        };
        sessionStorage.setItem('checkout_pending', JSON.stringify(pendingData));
      }

      // Redirigir a login con returnUrl al checkout
      const returnUrl = `/checkout/new?eventId=${event.id}&locationId=${selected.locationId}&quantity=${selected.quantity}`;
      router.push(`/login?returnUrl=${encodeURIComponent(returnUrl)}`);
      return;
    }

    // Generate temporary order ID and navigate to checkout
    const tempOrderId = `tmp_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const params = new URLSearchParams({
      eventId: event.id,
      locationId: selected.locationId,
      quantity: selected.quantity.toString(),
    });
    router.push(`/checkout/${tempOrderId}?${params.toString()}`);
  };

  return (
    <div>
      {/* Event Hero */}
      <EventHero event={event} />

      {/* Event Past Banner */}
      {eventHasPassed && (
        <div className="bg-warning/10 border-b border-warning/20">
          <div className="max-w-7xl mx-auto px-4 py-3 text-center">
            <p className="text-warning font-semibold">
              Este evento ya se realizó
            </p>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Gallery + Description */}
          <div className="lg:col-span-2 space-y-8">
            <EventGallery images={event.gallery_images || []} />

            {/* Description */}
            <div>
              <h2 className="text-xl font-bold text-text mb-4">About This Event</h2>
              <p className="text-text-light leading-relaxed whitespace-pre-line">
                {event.long_description || event.short_description}
              </p>
            </div>

            {/* Schedule */}
            <EventSchedule />
          </div>

          {/* Right Column - Location Selector + Buy Button */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-40">
              <LocationSelector
                locations={event.locations}
                eventHasPassed={eventHasPassed}
                onSelectionChange={setSelected}
              />

              {/* Buy Button */}
              {eventHasPassed ? (
                <Button
                  variant="secondary"
                  fullWidth
                  disabled
                  className="mt-6"
                >
                  Evento finalizado
                </Button>
              ) : !canPurchase ? (
                <Button
                  variant="secondary"
                  fullWidth
                  disabled
                  className="mt-6"
                >
                  No hay ubicaciones disponibles
                </Button>
              ) : (
                <Button
                  variant="primary"
                  fullWidth
                  size="lg"
                  className="mt-6"
                  disabled={!selected}
                  onClick={handleBuyClick}
                >
                  Comprar Boletas
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
