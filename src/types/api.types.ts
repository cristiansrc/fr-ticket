// === API Error Response ===
// Soporta ambas estructuras: legacy (ms-ticket-user) y nueva (ms-ticket-management)
export interface ApiErrorResponse {
  timestamp: string;
  status?: number;           // Nuevo (ms-ticket-management)
  error?: string;            // Nuevo (ms-ticket-management)
  code: string | number;     // string (nuevo) o number (legacy)
  message: string;
  path?: string;             // Nuevo (ms-ticket-management)
  trace_id?: string;         // Nuevo (ms-ticket-management)
  details: ApiErrorDetail[] | string; // array (nuevo) o string (legacy)
}

export interface ApiErrorDetail {
  field?: string;
  code?: string;
  message?: string;
  rejected_value?: string;
}
