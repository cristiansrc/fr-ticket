'use client';

import { useState, useCallback } from 'react';
import { CheckoutResponse } from '@/types';
import { purchaseService } from '@/services/purchase.service';

interface UseCheckoutReturn {
  isProcessing: boolean;
  error: string | null;
  result: CheckoutResponse | null;
  processCheckout: (params: {
    eventId: string;
    locationId: string;
    mpToken: string;
    payerEmail: string;
  }) => Promise<CheckoutResponse>;
  reset: () => void;
}

export function useCheckout(): UseCheckoutReturn {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckoutResponse | null>(null);

  const processCheckout = useCallback(
    async ({
      eventId,
      locationId,
      mpToken,
      payerEmail,
    }: {
      eventId: string;
      locationId: string;
      mpToken: string;
      payerEmail: string;
    }): Promise<CheckoutResponse> => {
      setIsProcessing(true);
      setError(null);

      try {
        const response = await purchaseService.checkout({
          event_id: eventId,
          location_id: locationId,
          mp_token: mpToken,
          payer_email: payerEmail,
        });
        setResult(response);
        return response;
      } catch (err: unknown) {
        let message = 'Error al procesar el pago';
        if (err && typeof err === 'object' && 'response' in err) {
          const axiosErr = err as { response?: { status?: number; data?: { message?: string } } };
          if (axiosErr.response?.status === 409) {
            message = 'No hay stock disponible';
          } else if (axiosErr.response?.data?.message) {
            message = axiosErr.response.data.message;
          }
        }
        setError(message);
        throw new Error(message);
      } finally {
        setIsProcessing(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setError(null);
    setResult(null);
    setIsProcessing(false);
  }, []);

  return { isProcessing, error, result, processCheckout, reset };
}
