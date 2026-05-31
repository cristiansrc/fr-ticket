'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useEventDetail } from '@/hooks/useEvents';
import { useCheckout } from '@/hooks/useCheckout';
import { CheckoutSteps } from '@/components/checkout/CheckoutSteps';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { PaymentForm } from '@/components/checkout/PaymentForm';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Location } from '@/types';
import { isEventPast } from '@/utils/validators';

interface CheckoutPendingData {
  eventId: string;
  locationId: string;
  quantity: number;
  eventName: string;
  locationName: string;
  price: number;
}

function CheckoutContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isAuthenticated } = useAuth();
  const { processCheckout, isProcessing, error } = useCheckout();
  const orderId = params.orderId as string;

  const [validationError, setValidationError] = useState<string | null>(null);

  // Leer params de URL o de sessionStorage como fallback
  const [eventId, setEventId] = useState('');
  const [locationId, setLocationId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [pendingData, setPendingData] = useState<CheckoutPendingData | null>(null);

  // Restaurar datos al montar: URL params > sessionStorage > error
  useEffect(() => {
    const urlEventId = searchParams.get('eventId') || '';
    const urlLocationId = searchParams.get('locationId') || '';
    const urlQuantity = parseInt(searchParams.get('quantity') || '0', 10);

    if (urlEventId && urlLocationId && urlQuantity > 0) {
      // Prioridad 1: URL query params
      setEventId(urlEventId);
      setLocationId(urlLocationId);
      setQuantity(urlQuantity);
    } else if (typeof window !== 'undefined') {
      // Prioridad 2: sessionStorage
      try {
        const stored = sessionStorage.getItem('checkout_pending');
        if (stored) {
          const parsed: CheckoutPendingData = JSON.parse(stored);
          if (parsed.eventId && parsed.locationId && parsed.quantity > 0) {
            setEventId(parsed.eventId);
            setLocationId(parsed.locationId);
            setQuantity(parsed.quantity);
            setPendingData(parsed);
          }
        }
      } catch {
        // JSON inválido: ignorar y tratar como sin datos
      }
    }
  }, [searchParams]);

  const { event, isLoading: eventLoading, error: eventError } = useEventDetail(eventId);
  const [location, setLocation] = useState<Location | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      const returnUrl = eventId ? `/events/${eventId}` : '/';
      router.push(`/login?returnUrl=${encodeURIComponent(returnUrl)}`);
    }
  }, [isAuthenticated, eventId, router]);

  // Set selected location
  useEffect(() => {
    if (event) {
      const loc = event.locations.find((l) => l.id === locationId);
      setLocation(loc || null);
    }
  }, [event, locationId]);

  // Checkout sin datos: mostrar error y redirigir
  useEffect(() => {
    if (!eventLoading && !eventId) {
      // No hay eventId en URL params ni en sessionStorage
      setValidationError('Selección de compra no encontrada. Por favor selecciona un evento e intenta de nuevo.');
      const timer = setTimeout(() => {
        router.push('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [eventLoading, eventId, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  if (eventLoading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    );
  }

  // Mostrar error de checkout sin datos
  if (!eventId) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Alert type="error">{validationError || 'Selección de compra no encontrada. Por favor selecciona un evento e intenta de nuevo.'}</Alert>
      </div>
    );
  }

  if (eventError || !event) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Alert type="error">Evento no encontrado</Alert>
      </div>
    );
  }

  if (!location) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20">
        <Alert type="error">Ubicación no encontrada</Alert>
      </div>
    );
  }

  const handlePaymentSubmit = async (mpToken: string) => {
    setValidationError(null);

    // AC-5.10: Validate event has not passed
    if (isEventPast(event.date)) {
      setValidationError('Este evento ya se realizo');
      return;
    }

    // AC-5.11: Validate location has stock
    if (location.stock <= 0) {
      setValidationError('Ubicacion agotada');
      return;
    }

    const result = await processCheckout({
      eventId: event.id,
      locationId: location.id,
      mpToken,
      payerEmail: user?.email || '',
    });

    // Limpiar sessionStorage en pago exitoso
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('checkout_pending');
    }

    const params = new URLSearchParams({
      eventName: event.name,
      venueName: event.venue_name,
      locationName: location.name,
      quantity: quantity.toString(),
      transactionId: result.transaction_id,
    });
    router.push(`/checkout/success?${params.toString()}`);
  };

  const handleCancel = () => {
    // Limpiar sessionStorage en cancelación
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('checkout_pending');
    }
    router.push(`/events/${eventId}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <CheckoutSteps currentStep="payment" />

      <h1 className="text-2xl font-bold text-text mb-6">
        {orderId === 'new' ? 'Complete Your Purchase' : `Order #${orderId.slice(0, 8)}`}
      </h1>

      {(error || validationError) && (
        <div className="mb-4">
          <Alert type="error">{validationError || error}</Alert>
        </div>
      )}

      <div className="space-y-6">
        <OrderSummary
          event={event}
          location={location}
          quantity={quantity}
        />

        <PaymentForm
          payerEmail={user?.email || ''}
          onSubmit={handlePaymentSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

export default function CheckoutOrderPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
