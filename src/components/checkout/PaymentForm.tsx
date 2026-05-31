'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import { Spinner } from '@/components/ui/Spinner';
import { initMercadoPago, createCardToken } from '@mercadopago/sdk-react';

interface PaymentFormProps {
  payerEmail: string;
  onSubmit: (mpToken: string) => Promise<void>;
  onCancel: () => void;
}

const MONTHS = [
  { value: '01', label: 'Enero' },
  { value: '02', label: 'Febrero' },
  { value: '03', label: 'Marzo' },
  { value: '04', label: 'Abril' },
  { value: '05', label: 'Mayo' },
  { value: '06', label: 'Junio' },
  { value: '07', label: 'Julio' },
  { value: '08', label: 'Agosto' },
  { value: '09', label: 'Septiembre' },
  { value: '10', label: 'Octubre' },
  { value: '11', label: 'Noviembre' },
  { value: '12', label: 'Diciembre' },
];

function getYearOptions(): { value: string; label: string }[] {
  const currentYear = new Date().getFullYear();
  const years: { value: string; label: string }[] = [];
  for (let i = 0; i < 11; i++) {
    const year = currentYear + i;
    years.push({ value: String(year), label: String(year) });
  }
  return years;
}

function isExpiryValid(month: string, year: string): boolean {
  if (!month || !year) return false;
  const now = new Date();
  const expiry = new Date(parseInt(year, 10), parseInt(month, 10), 0);
  return expiry >= now;
}

export function PaymentForm({ payerEmail, onSubmit, onCancel }: PaymentFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isMpReady, setIsMpReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiryMonth, setCardExpiryMonth] = useState('');
  const [cardExpiryYear, setCardExpiryYear] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [installments, setInstallments] = useState('1');

  const yearOptions = useMemo(() => getYearOptions(), []);

  // Initialize Mercado Pago SDK
  useEffect(() => {
    const publicKey = process.env.NEXT_PUBLIC_MP_PUBLIC_KEY;
    if (publicKey) {
      try {
        initMercadoPago(publicKey, { locale: 'es-CO' });
        setIsMpReady(true);
      } catch {
        setError('Error al inicializar Mercado Pago');
      }
    } else {
      setError('Configuración de pago no disponible');
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate expiry date is not in the past
    if (!isExpiryValid(cardExpiryMonth, cardExpiryYear)) {
      setError('La fecha de vencimiento no es válida o ya venció');
      return;
    }

    setIsLoading(true);

    try {
      // Generate real Mercado Pago token via SDK
      const cardToken = await createCardToken({
        cardholderName: cardHolderName,
        identificationType: 'CC',
        identificationNumber: '',
      });

      if (!cardToken?.id) {
        throw new Error('No se pudo generar el token de pago');
      }

      await onSubmit(cardToken.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al procesar el pago');
    } finally {
      setIsLoading(false);
    }
  };

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert type="error">{error}</Alert>
      )}

      {isLoading && (
        <div className="flex justify-center py-4">
          <Spinner size="md" />
        </div>
      )}

      <div className="bg-white rounded-lg border border-border p-6 space-y-4">
        <h3 className="text-lg font-semibold text-text">Detalles de Pago</h3>

        <p className="text-sm text-text-light">
          Email: <span className="font-medium text-text">{payerEmail}</span>
        </p>

        <Input
          label="Nombre en la Tarjeta"
          placeholder="Nombre del titular"
          value={cardHolderName}
          onChange={(e) => setCardHolderName(e.target.value)}
          required
          disabled={isLoading}
        />

        <Input
          label="Número de Tarjeta"
          placeholder="0000 0000 0000 0000"
          value={cardNumber}
          onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
          inputMode="numeric"
          required
          disabled={isLoading}
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-text">Mes</label>
            <select
              value={cardExpiryMonth}
              onChange={(e) => setCardExpiryMonth(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm text-text
                         focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
              disabled={isLoading}
            >
              <option value="">Mes</option>
              {MONTHS.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text">Año</label>
            <select
              value={cardExpiryYear}
              onChange={(e) => setCardExpiryYear(e.target.value)}
              className="w-full rounded border border-border px-3 py-2 text-sm text-text
                         focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
              disabled={isLoading}
            >
              <option value="">Año</option>
              {yearOptions.map((y) => (
                <option key={y.value} value={y.value}>{y.label}</option>
              ))}
            </select>
          </div>
          <Input
            label="CVV"
            placeholder="123"
            value={cardCvv}
            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
            inputMode="numeric"
            required
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-text">Cuotas</label>
          <select
            value={installments}
            onChange={(e) => setInstallments(e.target.value)}
            className="w-full rounded border border-border px-3 py-2 text-sm text-text
                       focus:outline-none focus:ring-2 focus:ring-primary/50"
            disabled={isLoading}
          >
            <option value="1">1 cuota</option>
            <option value="2">2 cuotas</option>
            <option value="3">3 cuotas</option>
            <option value="6">6 cuotas</option>
            <option value="12">12 cuotas</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
          className="flex-1"
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
          disabled={isLoading || !isMpReady}
          className="flex-1"
        >
          {isMpReady ? 'Pagar Ahora' : 'Inicializando...'}
        </Button>
      </div>
    </form>
  );
}
