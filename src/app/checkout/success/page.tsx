'use client';

import React, { Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Spinner } from '@/components/ui/Spinner';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const eventName = searchParams.get('eventName') || 'Evento';
  const venueName = searchParams.get('venueName') || '';
  const locationName = searchParams.get('locationName') || '';
  const quantity = searchParams.get('quantity') || '1';
  const transactionId = searchParams.get('transactionId') || '';

  return (
    <div className="min-h-[calc(100vh-300px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-lg text-center">
        <div className="bg-white rounded-lg shadow-sm border border-border p-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faCheckCircle} className="text-success text-3xl" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-text mb-2">
            Compra Exitosa
          </h1>
          <p className="text-text-light mb-6">
            Tu compra ha sido procesada correctamente
          </p>

          <div className="bg-bg-light rounded-lg p-4 mb-6 text-left space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-text-light">Evento:</span>
              <span className="text-sm font-medium text-text">{eventName}</span>
            </div>
            {venueName && (
              <div className="flex justify-between">
                <span className="text-sm text-text-light">Lugar:</span>
                <span className="text-sm font-medium text-text">{venueName}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-sm text-text-light">Ubicación:</span>
              <span className="text-sm font-medium text-text">{locationName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-text-light">Cantidad:</span>
              <span className="text-sm font-medium text-text">{quantity}</span>
            </div>
            {transactionId && (
              <div className="flex justify-between">
                <span className="text-sm text-text-light">Transacción:</span>
                <span className="text-sm font-medium text-text font-mono text-xs">
                  {transactionId.slice(0, 8)}...
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="primary"
              onClick={() => router.push('/my-tickets')}
            >
              Ver mis Boletas
            </Button>
            <Button
              variant="secondary"
              onClick={() => router.push('/')}
            >
              Volver al inicio
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-20">
        <Spinner size="lg" />
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
