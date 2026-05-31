import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ApiErrorResponse, ApiErrorDetail } from '@/types';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8180';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // default 15s
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: add Authorization header if token exists
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = sessionStorage.getItem('access_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Lista de paths que requieren autenticación
const AUTH_REQUIRED_PATHS = [
  '/v1/ms-ticket-user/me',
  '/v1/ms-ticket-management/purchase/checkout',
  '/v1/ms-ticket-management/users/tickets',
  '/v1/ms-ticket-management/tickets/qr/',
];

function isAuthRequired(url: string | undefined): boolean {
  if (!url) return false;
  // Usar startsWith para evitar falsos positivos con endpoints futuros
  return AUTH_REQUIRED_PATHS.some(path => url.startsWith(path));
}

// Response interceptor: handle 401 solo para endpoints privados
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.status === 401) {
      if (isAuthRequired(error.config?.url)) {
        // Token expired or invalid for a private endpoint
        if (typeof window !== 'undefined') {
          sessionStorage.removeItem('access_token');
          sessionStorage.removeItem('refresh_token');
          // Redirect to login, preserving current URL as returnUrl
          const currentPath = window.location.pathname + window.location.search;
          window.location.href = `/login?returnUrl=${encodeURIComponent(currentPath)}`;
        }
      }
      // Para endpoints públicos: solo rechazar la promise, el componente maneja el error
    }
    return Promise.reject(error);
  }
);

// Helper to extract error message from API error response
// Soporta ambas estructuras: legacy (ms-ticket-user) y nueva (ms-ticket-management)
export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    const status = error.response?.status;

    // Si hay message en la respuesta, usarlo como base
    if (data?.message) {
      // Para 400 con details como array no vacío: concatenar mensajes de campo
      if (status === 400 && Array.isArray(data.details) && data.details.length > 0) {
        const fieldMessages = (data.details as ApiErrorDetail[])
          .map(d => d.message)
          .filter(Boolean)
          .join(', ');
        if (fieldMessages) return fieldMessages;
      }
      // Para 400 con details como string (legacy): usar el string directamente
      if (status === 400 && typeof data.details === 'string' && data.details) {
        return data.details;
      }
      return data.message;
    }

    // Fallbacks por status code cuando no hay message
    if (status === 401) return 'No se pudo conectar con el servidor';
    if (status === 404) return 'Recurso no encontrado';
    if (status === 409) return data?.message || 'El email ya está registrado';
    if (status && status >= 500) return 'Error del servidor. Intente nuevamente más tarde';
    if (error.code === 'ECONNABORTED') return 'La solicitud tardó demasiado tiempo';
    if (!error.response) return 'Servicio no disponible. Intente nuevamente.';
  }
  return 'Ocurrió un error inesperado';
}

export default apiClient;
