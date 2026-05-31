'use client';

import React, { useState } from 'react';
import { Location } from '@/types';
import { formatCurrency } from '@/utils/formatters';

interface LocationSelectorProps {
  locations: Location[];
  eventHasPassed: boolean;
  onSelectionChange: (selected: { locationId: string; quantity: number } | null) => void;
}

export function LocationSelector({
  locations,
  eventHasPassed,
  onSelectionChange,
}: LocationSelectorProps) {
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const selectedLocation = locations.find((l) => l.id === selectedLocationId);
  const totalPrice = selectedLocation ? selectedLocation.price * quantity : 0;

  const handleLocationSelect = (locationId: string) => {
    if (eventHasPassed) return;
    setSelectedLocationId(locationId);
    setQuantity(1);
    onSelectionChange({ locationId, quantity: 1 });
  };

  const handleQuantityChange = (newQty: number) => {
    if (!selectedLocation) return;
    const clamped = Math.max(1, Math.min(newQty, selectedLocation.stock));
    setQuantity(clamped);
    if (selectedLocationId) {
      onSelectionChange({ locationId: selectedLocationId, quantity: clamped });
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-text">Seleccionar Ubicación</h3>

      <div className="space-y-2">
        {locations.map((location) => {
          const isSoldOut = location.stock === 0;
          const isSelected = selectedLocationId === location.id;

          return (
            <button
              key={location.id}
              onClick={() => handleLocationSelect(location.id)}
              disabled={eventHasPassed || isSoldOut}
              className={`
                w-full flex items-center justify-between p-4 rounded-lg border text-left transition-all
                ${isSelected
                  ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                  : isSoldOut || eventHasPassed
                    ? 'border-border bg-gray-50 opacity-60 cursor-not-allowed'
                    : 'border-border hover:border-primary/50 hover:bg-gray-50'
                }
              `}
            >
              <div>
                <span className={`font-medium ${isSelected ? 'text-primary' : 'text-text'}`}>
                  {location.name}
                </span>
                {isSoldOut && (
                  <span className="ml-2 text-xs font-semibold text-error bg-red-50 px-2 py-0.5 rounded">
                    Agotado
                  </span>
                )}
              </div>
              <span className="font-semibold text-text">
                {formatCurrency(location.price)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Quantity Selector */}
      {selectedLocation && selectedLocation.stock > 0 && !eventHasPassed && (
        <div className="flex items-center gap-4 p-4 bg-bg-light rounded-lg">
          <label className="text-sm font-medium text-text">Cantidad:</label>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="w-8 h-8 rounded border border-border flex items-center justify-center
                         hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Disminuir cantidad"
            >
              -
            </button>
            <span className="w-10 text-center font-semibold">{quantity}</span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= selectedLocation.stock}
              className="w-8 h-8 rounded border border-border flex items-center justify-center
                         hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Aumentar cantidad"
            >
              +
            </button>
          </div>
          <span className="ml-auto text-sm text-text-light">
            Stock: {selectedLocation.stock}
          </span>
        </div>
      )}

      {/* Total Price */}
      {selectedLocation && quantity > 0 && !eventHasPassed && (
        <div className="flex justify-between items-center p-4 bg-dark text-white rounded-lg">
          <span className="font-semibold">Total:</span>
          <span className="text-xl font-bold">{formatCurrency(totalPrice)}</span>
        </div>
      )}
    </div>
  );
}
