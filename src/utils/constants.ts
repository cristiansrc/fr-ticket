// === API Gateway Routes ===
export const API_ROUTES = {
  // Auth (ms-ticket-user)
  AUTH_LOGIN: '/v1/ms-ticket-user/auth/login',
  AUTH_REGISTER: '/v1/ms-ticket-user/auth/register',
  PROFILE_GET: '/v1/ms-ticket-user/me',
  PROFILE_UPDATE: '/v1/ms-ticket-user/me',

  // Events (ms-ticket-management)
  EVENTS_LIST: '/v1/ms-ticket-management/events',
  EVENT_DETAIL: (id: string) => `/v1/ms-ticket-management/events/${id}`,

  // Purchase (ms-ticket-management)
  CHECKOUT: '/v1/ms-ticket-management/purchase/checkout',

  // Tickets (ms-ticket-management)
  USER_TICKETS: '/v1/ms-ticket-management/users/tickets',
  TICKET_QR: (orderId: string) => `/v1/ms-ticket-management/tickets/qr/${orderId}`,
} as const;

// === Document types for registration form ===
export const DOCUMENT_TYPES = [
  { value: 'CC', label: 'Cédula de Ciudadanía' },
  { value: 'CE', label: 'Cédula de Extranjería' },
  { value: 'PASSPORT', label: 'Pasaporte' },
  { value: 'NIT', label: 'NIT' },
] as const;

// === Blockchain status display config ===
export const BLOCKCHAIN_STATUS_CONFIG = {
  PENDING: { label: 'Pendiente', variant: 'warning' as const },
  CONFIRMED: { label: 'Confirmado', variant: 'success' as const },
  FAILED: { label: 'Fallido', variant: 'error' as const },
} as const;

// === Timeouts (ms) ===
export const TIMEOUTS = {
  AUTH: 10000,
  CATALOG: 15000,
  CHECKOUT: 30000,
  TICKETS: 15000,
} as const;

// === QR Refresh ===
export const QR_REFRESH_INTERVAL_MS = 30000; // 30 seconds
