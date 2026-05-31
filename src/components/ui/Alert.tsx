'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCheckCircle,
  faExclamationCircle,
  faInfoCircle,
  faExclamationTriangle,
} from '@fortawesome/free-solid-svg-icons';

type AlertType = 'success' | 'error' | 'info' | 'warning';

interface AlertProps {
  type?: AlertType;
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

const alertConfig: Record<AlertType, { bg: string; border: string; text: string; icon: typeof faCheckCircle }> = {
  success: {
    bg: 'bg-green-50',
    border: 'border-success',
    text: 'text-success',
    icon: faCheckCircle,
  },
  error: {
    bg: 'bg-red-50',
    border: 'border-error',
    text: 'text-error',
    icon: faExclamationCircle,
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-500',
    text: 'text-blue-700',
    icon: faInfoCircle,
  },
  warning: {
    bg: 'bg-yellow-50',
    border: 'border-warning',
    text: 'text-warning',
    icon: faExclamationTriangle,
  },
};

export function Alert({
  type = 'info',
  title,
  children,
  onClose,
  className = '',
}: AlertProps) {
  const config = alertConfig[type];

  return (
    <div
      className={`
        flex items-start gap-3 rounded border-l-4 p-4
        ${config.bg} ${config.border}
        ${className}
      `}
      role="alert"
    >
      <FontAwesomeIcon
        icon={config.icon}
        className={`mt-0.5 ${config.text}`}
      />
      <div className="flex-1">
        {title && (
          <p className={`font-semibold ${config.text}`}>{title}</p>
        )}
        <div className={`text-sm ${type === 'info' ? 'text-blue-700' : ''}`}>
          {children}
        </div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-text-light hover:text-text transition-colors"
          aria-label="Cerrar"
        >
          ✕
        </button>
      )}
    </div>
  );
}
