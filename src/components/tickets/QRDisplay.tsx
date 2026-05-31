'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { QRResponse } from '@/types';
import { QR_REFRESH_INTERVAL_MS } from '@/utils/constants';

interface QRDisplayProps {
  qrData: QRResponse;
  onRefresh: () => Promise<void>;
}

export function QRDisplay({ qrData, onRefresh }: QRDisplayProps) {
  const [countdown, setCountdown] = useState(QR_REFRESH_INTERVAL_MS / 1000);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const onRefreshRef = useRef(onRefresh);

  // Keep ref synchronized with latest onRefresh (stable, no circular dep)
  useEffect(() => {
    onRefreshRef.current = onRefresh;
  });

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await onRefreshRef.current();
    } finally {
      setIsRefreshing(false);
      setCountdown(QR_REFRESH_INTERVAL_MS / 1000);
    }
  };

  // Stable countdown timer for auto-refresh (empty deps, no callback deps)
  useEffect(() => {
    const interval = setInterval(async () => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Schedule async refresh without awaiting inside setState
          setTimeout(() => {
            onRefreshRef.current().then(() => {
              setCountdown(QR_REFRESH_INTERVAL_MS / 1000);
            });
          }, 0);
          return QR_REFRESH_INTERVAL_MS / 1000;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    if (!qrData.qr_base64) return;

    const link = document.createElement('a');
    link.href = `data:image/png;base64,${qrData.qr_base64}`;
    link.download = `ticket-qr-${qrData.order_id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-lg border border-border p-6">
      <h3 className="text-lg font-semibold text-text mb-4">QR Code</h3>

      <div className="flex flex-col items-center space-y-4">
        {/* QR Image */}
        <div className="relative w-48 h-48 bg-white rounded-lg border border-border p-2">
          {qrData.qr_base64 ? (
            <Image
              src={`data:image/png;base64,${qrData.qr_base64}`}
              alt="Ticket QR Code"
              width={184}
              height={184}
              className={`${isRefreshing ? 'opacity-50' : 'opacity-100'} transition-opacity`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text-light text-sm">
              No QR available
            </div>
          )}
        </div>

        {/* Refresh Countdown */}
        <div className="text-center">
          <p className="text-sm text-text-light">
            Auto-refresh in{' '}
            <span className="font-mono font-semibold text-text">{countdown}s</span>
          </p>
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="mt-2 text-sm text-primary hover:text-primary-dark transition-colors disabled:opacity-50"
          >
            {isRefreshing ? 'Refreshing...' : 'Refresh now'}
          </button>
        </div>

        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="bg-primary text-white px-6 py-2 rounded text-sm font-semibold
                     hover:bg-primary-dark transition-colors"
        >
          Download QR
        </button>
      </div>
    </div>
  );
}
