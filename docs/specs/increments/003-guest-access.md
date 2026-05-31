# Increment 003: Public Portal - Guest Access (Sin Login para Explorar)

**Status:** `validated-not-executed`
**Created:** 2026-05-30
**Parent:** Increment 001-public-portal-phase1 (validated-not-executed) + Increment 002 (closed)
**Impact:** Modifica el comportamiento de autenticación del portal para permitir acceso completo sin login a las secciones públicas (catálogo, detalle de eventos). Solo requiere autenticación al momento de comprar boletas.

---

## 1. Objetivo

Permitir que cualquier usuario pueda:
- Acceder al portal (`/`) sin autenticación
- Explorar el catálogo de eventos disponibles sin login
- Ver el detalle completo de cualquier evento sin login
- Ver ubicaciones, precios y stock sin login

Requerir autenticación **únicamente** para:
- Iniciar el proceso de checkout (comprar boletas)
- Acceder a `/profile`
- Acceder a `/my-tickets`

**Problema actual:** El interceptor de respuesta de axios en `api-client.ts` redirige automáticamente a `/login` cuando **cualquier** request HTTP recibe un `401`, incluyendo los endpoints públicos del catálogo (`GET /events`, `GET /events/{id}`). Si el Gateway rechaza requests sin token con `401`, el usuario es expulsado del portal inmediatamente al entrar.

---

## 2. Análisis del Comportamiento Actual

### 2.1 Lo que YA funciona correctamente

| Ruta | Auth Requerida | Implementación Actual | Estado |
|------|---------------|----------------------|--------|
| `/` (Home) | No | `useEvents()` llama a `GET /events` sin auth | ✅ Correcto |
| `/events/[id]` | No | `useEventDetail()` llama a `GET /events/{id}` sin auth. Botón comprar verifica auth pero returnUrl apunta a `/events/[id]` en vez de a checkout | ⚠️ Parcial — R-004 debe corregir returnUrl |
| `/login` | No | Página pública | ✅ Correcto |
| `/register` | No | Página pública | ✅ Correcto |
| `/checkout/[orderId]` | Sí | Redirige a `/login` si no hay token | ✅ Correcto |
| `/profile` | Sí | Redirect explícito implementado en 002 (vía useEffect) | ✅ Correcto |
| `/my-tickets` | Sí | Redirect explícito implementado en 002 (vía useEffect) | ✅ Correcto |
| `/my-tickets/[orderId]` | Sí | Redirect explícito implementado en 002 (vía useEffect) | ✅ Correcto |

### 2.2 Problema identificado

**Interceptor global de 401 en `api-client.ts` (líneas 29-43):**

```typescript
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('access_token');
        sessionStorage.removeItem('refresh_token');
        // Redirect to login, preserving current URL as returnUrl
        const currentPath = window.location.pathname + window.location.search;
        window.location.href = `/login?returnUrl=${encodeURIComponent(currentPath)}`;
      }
    }
    return Promise.reject(error);
  }
);
```

**Problema:** Este interceptor es **global** y se ejecuta para TODAS las requests, incluyendo las públicas. Si el Gateway devuelve `401` para `GET /events` (porque no hay token), el usuario es redirigido a `/login` inmediatamente, sin poder ver el catálogo.

### 2.3 Escenarios posibles

| Escenario | Comportamiento actual | Comportamiento esperado |
|-----------|----------------------|------------------------|
| Gateway devuelve `401` para `GET /events` sin token | Redirige a `/login` inmediatamente | Debe mostrar catálogo vacío o error amigable, NO redirigir |
| Gateway acepta `GET /events` sin token (200) | Funciona correctamente | Funciona correctamente |
| Gateway devuelve `401` para `GET /events/{id}` sin token | Redirige a `/login` inmediatamente | Debe mostrar error en la página, NO redirigir |
| Token expirado durante checkout | Redirige a `/login` con returnUrl | Correcto — debe redirigir |
| Token expirado durante navegación a `/profile` | Redirige a `/login` con returnUrl | Correcto — debe redirigir |

---

## 3. Solución Propuesta

### 3.1 Estrategia: Interceptor condicional por endpoint

Modificar el interceptor de respuesta para que **solo redirija a login por 401** cuando la request sea para un endpoint que **requiere autenticación**. Para endpoints públicos, el 401 se maneja como un error normal y se rechaza la promise sin redirigir.

### 3.2 Clasificación de Endpoints

| Categoría | Endpoints | Comportamiento ante 401 |
|-----------|-----------|------------------------|
| **Públicos** | `GET /v1/ms-ticket-management/events`<br>`GET /v1/ms-ticket-management/events/{id}` | Rechazar promise, NO redirigir. El componente UI muestra error amigable. |
| **Públicos (Auth)** | `POST /v1/ms-ticket-user/auth/login`<br>`POST /v1/ms-ticket-user/auth/register` | Rechazar promise, NO redirigir. El formulario muestra error. |
| **Privados** | `GET /v1/ms-ticket-user/me`<br>`PUT /v1/ms-ticket-user/me`<br>`POST /v1/ms-ticket-management/purchase/checkout`<br>`GET /v1/ms-ticket-management/users/tickets`<br>`GET /v1/ms-ticket-management/tickets/qr/{orderId}` | Redirigir a `/login` con returnUrl. |

### 3.3 Implementación del Interceptor

El interceptor debe inspeccionar `config.url` para determinar si el endpoint es público o privado:

```typescript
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
  // Ejemplo: includes('/me') coincidiría con '/me/profile-image' (futuro endpoint)
  // startsWith es más preciso ya que todos los paths comparten prefijo /v1/
  return AUTH_REQUIRED_PATHS.some(path => url.startsWith(path));
}
```

**Nota:** `config.url` será la ruta relativa (ej: `/v1/ms-ticket-management/events`) porque `baseURL` está configurado en el axios instance. No incluir el dominio ni el puerto en la comparación.

### 3.4 Protección de Rutas Privadas en Frontend

Las rutas `/profile`, `/my-tickets` y `/my-tickets/[orderId]` deben redirigir a `/login` **antes** de hacer cualquier request, no esperar a recibir un 401.

**Patrón de protección en cada página protegida:**

```typescript
// En page.tsx de rutas protegidas
const { isAuthenticated } = useAuth();
const router = useRouter();

useEffect(() => {
  if (!isAuthenticated) {
    router.push(`/login?returnUrl=${encodeURIComponent(window.location.pathname)}`);
  }
}, [isAuthenticated, router]);

if (!isAuthenticated) {
  return <Spinner />; // o null mientras redirige
}
```

---

## 4. Requisitos Detallados

### 4.1 R-001: Interceptor de 401 condicional

| Campo | Valor |
|-------|-------|
| **ID** | R-001 |
| **Severidad** | `blocker` |
| **Archivo afectado** | `src/services/api-client.ts` |
| **Tipo** | `design-decision` |

**Problema:** El interceptor global redirige a login para TODOS los 401, incluyendo endpoints públicos.

**Cambio requerido:**
1. Definir constante `AUTH_REQUIRED_PATHS` con los paths que requieren autenticación
2. Crear función `isAuthRequired(url: string): boolean`
3. Modificar el interceptor de respuesta para que solo redirija a `/login` cuando `isAuthRequired(config.url)` sea `true`
4. Para endpoints públicos con 401, rechazar la promise normalmente (el componente UI maneja el error)

**Acceptance Criteria:**
- AC-001.1: `GET /events` sin token que devuelve 401 NO redirige a login; el componente muestra error amigable
- AC-001.2: `GET /events/{id}` sin token que devuelve 401 NO redirige a login; la página muestra error
- AC-001.3: `GET /me` con token expirado (401) SÍ redirige a `/login` con returnUrl
- AC-001.4: `POST /checkout` con token expirado (401) SÍ redirige a `/login` con returnUrl
- AC-001.5: `GET /users/tickets` con token expirado (401) SÍ redirige a `/login` con returnUrl

### 4.2 R-002: Protección explícita de rutas privadas (YA IMPLEMENTADO en 002)

| Campo | Valor |
|-------|-------|
| **ID** | R-002 |
| **Severidad** | `blocker` → `verified` |
| **Archivos afectados** | `src/app/profile/page.tsx`, `src/app/my-tickets/page.tsx`, `src/app/my-tickets/[orderId]/page.tsx` |
| **Tipo** | `design-decision` → `already-implemented` |

**Estado actual:** La protección explícita de rutas privadas ya fue implementada durante el incremento 002 (remediación). Los tres archivos tienen redirect vía `useEffect` verificando `isAuthenticated`:

- `src/app/profile/page.tsx` L15-19: Redirect a `/login?returnUrl=/profile`
- `src/app/my-tickets/page.tsx` L18-22: Redirect a `/login?returnUrl=/my-tickets`
- `src/app/my-tickets/[orderId]/page.tsx` L22-26: Redirect a `/login?returnUrl=/my-tickets/{orderId}`

**No requiere cambios adicionales en este incremento.** Los ACs se mantienen como criterios de verificación.

**Acceptance Criteria (verificación, no implementación):**
- AC-002.1: Acceder a `/profile` sin token redirige inmediatamente a `/login`
- AC-002.2: Acceder a `/my-tickets` sin token redirige inmediatamente a `/login`
- AC-002.3: Acceder a `/my-tickets/[orderId]` sin token redirige inmediatamente a `/login`
- AC-002.4: Después de login exitoso, el returnUrl funciona correctamente

### 4.3 R-003: Manejo de error amigable para catálogo sin acceso

| Campo | Valor |
|-------|-------|
| **ID** | R-003 |
| **Severidad** | `high` |
| **Archivos afectados** | `src/hooks/useEvents.ts`, `src/app/page.tsx`, `src/app/events/[id]/page.tsx` |
| **Tipo** | `design-decision` |

**Problema:** Si el Gateway devuelve 401 para endpoints públicos, el hook `useEvents` muestra "No se pudieron cargar los eventos" que es genérico.

**Cambio requerido:**
1. Importar `getApiErrorMessage` desde `@/services/api-client` en `useEvents.ts`
2. Reemplazar el catch genérico `setError('No se pudieron cargar los eventos')` por:
   ```typescript
   setError(getApiErrorMessage(err));
   ```
3. El helper `getApiErrorMessage` ya maneja: 401 → "Email o contraseña incorrectos", 404 → "Recurso no encontrado", ECONNABORTED → timeout, sin respuesta → "Servicio no disponible"
4. Para el caso específico de 401 en endpoints públicos (catálogo), el interceptor ya NO redirige (ver R-001), por lo que el error se propaga al hook y `getApiErrorMessage` devuelve el mensaje apropiado
5. No exponer detalles técnicos del error

**Acceptance Criteria:**
- AC-003.1: Error 401 en catálogo muestra mensaje amigable sin redirigir
- AC-003.2: Error de red en catálogo muestra mensaje amigable sin redirigir
- AC-003.3: Error 500 en catálogo muestra mensaje amigable sin redirigir

### 4.4 R-004: Checkout - Redirigir a login antes de navegar

| Campo | Valor |
|-------|-------|
| **ID** | R-004 |
| **Severidad** | `high` |
| **Archivos afectados** | `src/app/events/[id]/page.tsx` (botón comprar), `src/components/events/LocationSelector.tsx` |
| **Tipo** | `design-decision` |

**Problema:** El flujo actual permite navegar a `/checkout/[orderId]` y luego redirige a login desde ahí. Es mejor verificar auth antes de navegar.

**Cambio requerido:**
1. En el botón "Comprar Boletas" del detalle de evento, verificar `isAuthenticated` antes de navegar
2. Si no hay sesión, redirigir a `/login?returnUrl=/events/[id]` con la selección de ubicación preservada en sessionStorage
3. Si hay sesión, navegar normalmente a checkout
4. Traducir textos de `src/components/events/LocationSelector.tsx`:
   - `"Select Location"` → `"Seleccionar Ubicación"`
   - `"Quantity:"` → `"Cantidad:"`

**Acceptance Criteria:**
- AC-004.1: Click en "Comprar Boletas" sin sesión guarda selección en sessionStorage y redirige a `/login` con `returnUrl=/checkout/new?eventId=X&locationId=Y&quantity=Z`
- AC-004.2: Después de login exitoso, el returnUrl lleva DIRECTO al checkout (NO de vuelta al detalle del evento)
- AC-004.3: La selección de ubicación/cantidad se preserva y el checkout la restaura automáticamente
- AC-004.4: Click en "Comprar Boletas" con sesión navega directamente a checkout sin pasar por login
- AC-004.5: Si el usuario cancela el login, puede volver al detalle del evento con su selección intacta (sessionStorage). **Para fase 1, el botón de retroceso del navegador es suficiente.** No se requiere botón "Cancelar" adicional en la página de login. La selección se mantiene en sessionStorage mientras el tab esté abierto.
- AC-004.6: LocationSelector muestra textos en español: "Seleccionar Ubicación" y "Cantidad:"

### 4.5 R-005: Sincronizar ApiErrorResponse del frontend con OpenAPI de ms-ticket-management (transición)

| Campo | Valor |
|-------|-------|
| **ID** | R-005 |
| **Severidad** | `blocker` |
| **Archivos afectados** | `src/types/api.types.ts`, `src/services/api-client.ts` |
| **Tipo** | `contract-drift` (desviación de contrato) |
| **Fuente autoritativa** | `projects/ms-ticket-management/src/main/resources/openapi.yaml` — schemas `ApiErrorResponse` y `ApiErrorDetail` |

**Problema:** El tipo `ApiErrorResponse` del frontend está desactualizado respecto al OpenAPI de `ms-ticket-management`. El backend fue actualizado para devolver respuestas de error estandarizadas, pero el frontend aún usa la estructura antigua.

**Contexto de transición:** Solo `ms-ticket-management` tiene la nueva estructura. `ms-ticket-user` y otros servicios aún usan la estructura antigua. El frontend debe ser **resiliente a ambas estructuras** hasta que todos los servicios se estandaricen en futuras iteraciones.

**Estructura antigua (ms-ticket-user y otros servicios):**
```typescript
interface ApiErrorResponseLegacy {
  code: number;
  message: string;
  timestamp: string;
  details: string;
}
```

**Estructura nueva (ms-ticket-management):**
```typescript
interface ApiErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  code: string;
  message: string;
  path: string;
  trace_id: string;
  details: ApiErrorDetail[];
}

interface ApiErrorDetail {
  field?: string;
  code?: string;
  message?: string;
  rejected_value?: string;
}
```

**Cambio requerido:**

1. **Actualizar `src/types/api.types.ts`:** Definir la nueva estructura completa (`ApiErrorResponse` + `ApiErrorDetail`). Mantener compatibilidad con la estructura antigua usando un tipo union o campos opcionales:
   ```typescript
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
   ```

2. **Actualizar `getApiErrorMessage` en `src/services/api-client.ts`:** La función debe manejar ambas estructuras:
   - `data?.message` existe en ambas → caso base funciona
   - Para 400 con `details` como array no vacío: concatenar `details.map(d => d.message).join(', ')`
   - Para 400 con `details` como string (legacy): usar el string directamente
    - Para 401 en endpoints públicos: usar `data?.message` o fallback "No se pudo conectar con el servidor". El fallback actual "Email o contraseña incorrectos" es engañoso para 401 en endpoints públicos y debe reemplazarse.
   - Para 409: usar `data?.message` (ej: "No hay stock disponible")
   - Para 500: mensaje genérico "Error del servidor. Intente nuevamente más tarde"

3. **Verificar compatibilidad:** Ningún componente del frontend accede directamente a `error.code` como número ni a `error.details` como string. Si algún componente lo hace, debe actualizarse para usar `typeof` check o type guard.

**Acceptance Criteria:**
- AC-005.1: `ApiErrorResponse` soporta ambas estructuras (legacy y nueva) sin errores de tipo
- AC-005.2: `ApiErrorDetail` existe como interfaz exportada en `api.types.ts`
- AC-005.3: `getApiErrorMessage` extrae correctamente `message` de ambas estructuras
- AC-005.4: Errores 400 con `details` como array muestran mensajes de campo concatenados
- AC-005.5: Errores 400 con `details` como string (legacy) muestran el string directamente
- AC-005.6: Errores 409 de ms-ticket-management muestran el mensaje del backend
- AC-005.7: TypeScript compila sin errores de tipo tras el cambio
- AC-005.8: Login/registro (ms-ticket-user) siguen funcionando con estructura legacy

---

## 5. Flujos de Usuario Actualizados

### 5.1 Flujo: Explorar Catálogo (Sin Login) — NUEVO

```
1. Usuario navega a / (sin sesión)
2. GET /v1/ms-ticket-management/events (sin auth header)
3a. Si 200: mostrar eventos publicados
3b. Si 401: mostrar error amigable "No se pudo conectar con el servidor"
3c. Si 500: mostrar error amigable "Error del servidor"
4. Usuario hace click en un evento
5. Navega a /events/[id]
6. GET /v1/ms-ticket-management/events/{id} (sin auth header)
7a. Si 200: mostrar detalle completo
7b. Si 401: mostrar error amigable en la página
```

### 5.2 Flujo: Comprar Boletas (Con Login) — ACTUALIZADO

```
1. Usuario en /events/[id] selecciona ubicación y cantidad
2. Click en "Comprar Boletas"
3. ¿Usuario tiene sesión activa?
   - NO:
     a. Guardar selección en sessionStorage con clave `checkout_pending`
        Formato: { eventId, locationId, quantity, eventName, locationName, price }
     b. Redirigir a /login?returnUrl=/checkout/new?eventId=X&locationId=Y&quantity=Z
   - SI: Navegar directamente a /checkout/new?eventId=X&locationId=Y&quantity=Z
4. Después de login exitoso:
   - El componente de login lee el returnUrl
   - Navega DIRECTO a /checkout/new con los parámetros de la selección
   - El checkout restaura los datos y muestra el resumen de orden
5. Proceso de checkout normal (pago con Mercado Pago)
6. Confirmación → /checkout/success
```

**Nota clave:** El usuario NUNCA vuelve al detalle del evento después de login. Va directo al checkout con su selección intacta.

### 5.3 Limpieza de sessionStorage (checkout_pending)

La clave `checkout_pending` en sessionStorage debe limpiarse en los siguientes puntos:

1. **Pago exitoso:** Después de que `handlePaymentSubmit` recibe respuesta 200 del checkout y antes de redirigir a `/checkout/success`
2. **Cancelación del checkout:** Cuando el usuario hace click en "Cancelar" en el PaymentForm (onCancel → vuelve al detalle del evento)
3. **Checkout sin datos:** Si el usuario navega directamente a `/checkout/[orderId]` sin `eventId` en URL params Y sin `checkout_pending` en sessionStorage:
   - Mostrar componente `<Alert type="error">` con el mensaje exacto: *"Selección de compra no encontrada. Por favor selecciona un evento e intenta de nuevo."*
   - Redirigir a `/` usando `router.push('/')` inmediatamente después de mostrar el error (el Alert se renderiza durante la navegación)

**Orden de prioridad para restaurar selección en checkout:**
1. Primero leer de URL query params (`eventId`, `locationId`, `quantity`)
2. Si faltan params, leer de `sessionStorage.getItem('checkout_pending')` y parsear JSON
3. Si no hay datos en ninguna fuente, mostrar `<Alert type="error">` con el mensaje "Selección de compra no encontrada. Por favor selecciona un evento e intenta de nuevo." y redirigir a `/` con `router.push('/')`

---

## 6. Archivos Afectados

### 6.1 Modificaciones

| Archivo | Hallazgo | Cambio |
|---------|----------|--------|
| `src/services/api-client.ts` | R-001 | Interceptor condicional: solo redirigir a login para endpoints privados |
| `src/services/api-client.ts` | R-005 | Actualizar `getApiErrorMessage` para soportar ambas estructuras (legacy + nueva) |
| `src/types/api.types.ts` | R-005 | Actualizar `ApiErrorResponse` con campos opcionales para compatibilidad legacy + nueva |
| `src/hooks/useEvents.ts` | R-003 | Mejorar manejo de errores usando `getApiErrorMessage` |
| `src/app/events/[id]/page.tsx` | R-004 | Verificar auth antes de navegar a checkout (corregir returnUrl) |
| `src/components/events/LocationSelector.tsx` | R-004 | Exponer callback para verificar auth antes de comprar + traducir textos a español ("Select Location" → "Seleccionar Ubicación", "Quantity:" → "Cantidad:") |
| _R-002 (profile, my-tickets)_ | _ya-implementado_ | _Protección de rutas implementada en incremento 002_ |

### 6.2 Sin cambios

| Archivo | Razón |
|---------|-------|
| `src/app/page.tsx` | Home page ya funciona correctamente |
| `src/app/login/page.tsx` | Login funciona correctamente |
| `src/app/register/page.tsx` | Registro funciona correctamente |
| `src/app/checkout/[orderId]/page.tsx` | Ya tiene protección con redirect |
| `src/contexts/AuthContext.tsx` | Contexto de auth funciona correctamente |
| `src/components/layout/Header.tsx` | Header ya muestra auth/no-auth correctamente |
| `src/components/layout/AuthNav.tsx` | AuthNav funciona correctamente |
| `src/services/events.service.ts` | Servicio sin cambios |
| `src/services/auth.service.ts` | Servicio sin cambios |
| `src/services/profile.service.ts` | Servicio sin cambios |
| `src/services/purchase.service.ts` | Servicio sin cambios |
| `src/services/tickets.service.ts` | Servicio sin cambios |

---

## 7. Criterios de Aceptación Globales

| ID | Criterio | Verificación |
|----|----------|-------------|
| GA-001 | Usuario sin sesión puede ver el catálogo de eventos | Acceder a `/` sin token |
| GA-002 | Usuario sin sesión puede ver detalle de evento | Acceder a `/events/[id]` sin token |
| GA-003 | Usuario sin sesión ve "Iniciar Sesión" / "Registrarse" en header | Inspección visual |
| GA-004 | Usuario sin sesión NO puede acceder a checkout | Click en "Comprar" redirige a login |
| GA-005 | Usuario sin sesión NO puede acceder a `/profile` | Acceder a `/profile` redirige a login |
| GA-006 | Usuario sin sesión NO puede acceder a `/my-tickets` | Acceder a `/my-tickets` redirige a login |
| GA-007 | Después de login desde "Comprar", el usuario va DIRECTO al checkout | Login desde evento → verifica URL = /checkout/new |
| GA-008 | Selección de ubicación/cantidad se preserva durante redirect a login y se restaura en checkout | sessionStorage verifica + checkout muestra resumen correcto |
| GA-009 | Error 401 en catálogo NO redirige a login | Simular 401 en GET /events |
| GA-010 | Error 401 en `/me` SÍ redirige a login | Simular 401 en GET /me |
| GA-011 | Build compila sin errores | `npm run build` |
| GA-012 | TypeScript typecheck pasa | `npm run typecheck` |

---

## 8. Proposed Task Order (Borrador — sujeto a cambios post-validación)

> **Nota:** Este es un orden de tareas propuesto, no un contrato definitivo. El Task Decomposer generará el desglose final después de la validación.

### 8.1 Canonical Paths

| Path | Description | Auth Required |
|------|-------------|--------------|
| `/` | Home / Catalogo | No |
| `/events/[id]` | Event detail | No |
| `/login` | Login page | No |
| `/register` | Register page | No |
| `/checkout/[orderId]` | Checkout review + payment | Sí |
| ↳ `/checkout/new?...` | Crear nueva orden (orderId='new' como valor especial para compra desde catálogo) | Sí |
| `/checkout/success` | Purchase confirmation | Sí |
| `/profile` | User profile | Sí |
| `/my-tickets` | User tickets list | Sí |
| `/my-tickets/[orderId]` | Ticket detail + QR | Sí |

### 8.2 DTO/Schema Names (sin cambios)

- Sin cambios en DTOs o schemas
- Nueva constante: `AUTH_REQUIRED_PATHS` en `api-client.ts`
- Nueva función: `isAuthRequired(url: string): boolean` en `api-client.ts`

### 8.3 Allowed Task Order

1. Actualizar tipos de error (`api.types.ts`) y `getApiErrorMessage` (R-005) — **debe ir primero**
2. Modificar `api-client.ts` — interceptor condicional (R-001)
3. Mejorar manejo de errores en useEvents (R-003)
4. Verificar auth antes de navegar a checkout — corregir returnUrl + sessionStorage (R-004)
5. Verificación global y testing manual
   _Nota: R-002 (protección de rutas privadas) ya implementado en incremento 002 — no requiere acción_

### 8.4 Forbidden Stale Terms

| Termino prohibido | Termino correcto | Nota |
|-------------------|-----------------|------|
| "Liferay" | "Keycloak" o "JWT de Keycloak" | Liferay se elimino del proyecto |
| "seat_id" | "location_id" | El portal usa locations, no seats individuales |
| "Bootstrap" | "Tailwind CSS" | Se reimplementa UI con Tailwind |
| "jQuery" | "React hooks" | Sin jQuery en el portal |
| "siempre redirigir a login" | "redirigir solo para endpoints privados" | Nuevo comportamiento |
| `code` como `number` | `code` como `string \| number` | ms-ticket-management usa string, ms-ticket-user usa number (legacy) |
| `details` como `string` | `details` como `ApiErrorDetail[] \| string` | ms-ticket-management usa array, ms-ticket-user usa string (legacy) |

### 8.5 Authoritative Files

| Artefacto | Ruta |
|-----------|------|
| Spec 001 | `docs/specs/increments/001-public-portal-phase1.md` |
| Spec 002 | `docs/specs/increments/002-public-portal-phase1-remediation.md` |
| Spec 003 (este) | `docs/specs/increments/003-guest-access.md` |
| API Client | `src/services/api-client.ts` |
| Shared Context | `docs/specs/.working/guest-access-sdd-context.md` |

---

## 9. Estrategia de Test

| Tipo | Herramienta | Cobertura minima |
|------|-------------|-----------------|
| Unit tests | Vitest + React Testing Library | 80% services, hooks, utils |
| Manual testing | Browser | Flujos: explorar sin login, comprar con login, rutas protegidas |

**Casos de prueba manuales obligatorios:**
1. Acceder a `/` sin token → debe mostrar catálogo
2. Acceder a `/events/[id]` sin token → debe mostrar detalle
3. Click en "Comprar Boletas" sin token → debe redirigir a login con returnUrl al checkout
4. Login exitoso desde "Comprar" → debe ir DIRECTO al checkout con selección preservada (NO volver al evento)
5. Checkout muestra resumen correcto con evento, ubicación y cantidad seleccionados
6. Acceder a `/profile` sin token → debe redirigir a login
7. Acceder a `/my-tickets` sin token → debe redirigir a login
8. Token expirado durante navegación a `/profile` → debe redirigir a login
9. Token expirado durante checkout → debe redirigir a login

---

## 10. Observabilidad

| Signal | Implementacion |
|--------|---------------|
| Logs | `console.log` en desarrollo para debugging de auth flow |
| Error tracking | Diferenciar errores 401 públicos vs privados en logs |
| Loading states | Spinner en todas las operaciones async |
| Network errors | Interceptor captura errores y muestra mensajes apropiados |

---

## 11. Notas de Implementacion

1. **No modificar** los archivos HTML originales; se usan solo como referencia visual
2. **No modificar** los tipos TypeScript en `src/types/` (excepto `src/types/api.types.ts` para R-005)
3. **No modificar** los servicios en `src/services/` (excepto `api-client.ts`)
4. **No modificar** los textos de la interfaz — el portal debe permanecer en **español**
5. **La constante `AUTH_REQUIRED_PATHS`** debe mantenerse sincronizada con los endpoints que requieren JWT según la spec 001 sección 4.2
6. **sessionStorage para selección de checkout:** usar clave `checkout_pending` con formato JSON: `{ eventId, locationId, quantity, eventName, locationName, price }`
7. **El returnUrl** cuando se intenta comprar sin sesión debe ser `/checkout/new?eventId=X&locationId=Y&quantity=Z` (NO `/events/[id]`). Después de login, el usuario va directo al checkout.
8. **El returnUrl** para otras rutas protegidas (`/profile`, `/my-tickets`) sigue siendo la ruta original.
