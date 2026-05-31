// === Date Formatting ===

/**
 * Format an ISO date string to a readable date format.
 * Example: "2026-06-15T20:00:00Z" → "15 de junio, 2026"
 */
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Format an ISO date string to a short date format.
 * Example: "2026-06-15T20:00:00Z" → "15/06/2026"
 */
export function formatDateShort(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

/**
 * Format an ISO date string to show date and time.
 * Example: "2026-06-15T20:00:00Z" → "15 jun 2026, 20:00"
 */
export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// === Currency Formatting ===

/**
 * Format a number as COP currency.
 * Example: 150000 → "$150.000"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
